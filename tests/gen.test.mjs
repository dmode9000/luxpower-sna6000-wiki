import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  checkPair, clockState, dModes, deltaState, pairs, powerValues, socFor,
  euPath, euPercent, euPresets, weeklyStart, ceiBatteryLimit, voltWattKw,
} from '../docs/.vitepress/theme/components/gen/calculations.mjs';

const read = (path) => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');
const { fields, cases } = JSON.parse(read('.vitepress/theme/components/gen/relations.json'));

test('GEN: every field, related setting and scenario resolves to an existing section', () => {
  const ids = new Set(fields.map(f => f.id));
  assert.equal(ids.size, fields.length);
  const targets = new Set();
  const pages = new Map();
  for (const { id, path, rules } of fields) {
    const [url, anchor] = path.split('#');
    assert.equal(anchor, 'gen-' + id);
    assert.match(url, /^\/settings\/[a-z0-9_]+\.html$/);
    if (!pages.has(url)) pages.set(url, read('.vitepress/dist' + url));
    assert.equal(pages.get(url).split('id="' + anchor + '"').length, 2, path);
    for (const [, , related] of rules) {
      for (const other of related) {
        assert.ok(ids.has(other), other);
        targets.add(id);
        targets.add(other);
      }
    }
  }
  for (const [a, b] of cases) {
    assert.ok(ids.has(a) && ids.has(b), a + ' + ' + b);
    targets.add(a);
    targets.add(b);
  }
  assert.deepEqual(targets, ids);
});

test('GEN: threshold pairs include valid examples and enforce the minimum difference', () => {
  for (const pair of pairs) {
    const [, , , , , , , gap, a, b] = pair;
    assert.ok(checkPair(pair, a, b)[0], pair[0]);
    if (gap > 0) assert.equal(checkPair(pair, a, a)[0], false, pair[0]);
    assert.equal(checkPair(pair, '', b)[0], false);
  }
});

test('GEN: schedule boundaries and disabled AC charge', () => {
  assert.match(clockState('03:59', 'weekly', true, true)[0], /65%/);
  assert.match(clockState('04:00', 'weekly', true, true)[0], /не дозволено/);
  assert.match(clockState('05:00', 'weekly', true, true)[0], /пів години/);
  assert.match(clockState('05:30', 'weekly', true, true)[0], /не дозволено/);
  assert.match(clockState('05:00', 'weekly', true, false)[0], /вимкнений/);
  assert.match(clockState('06:59', 'daily', false, true)[0], /80%/);
  assert.match(clockState('07:00', 'daily', false, true)[0], /не дозволено/);
});

test('GEN: reserve hysteresis and the separate power examples', () => {
  assert.match(socFor(43, false, 5)[0], /Peak/);
  assert.match(socFor(43, true, 5)[0], /AC Charge/);
  assert.match(socFor(45, false, 5)[0], /AC Charge/);
  assert.deepEqual(powerValues(2, 4, 4, 5), [1.6, 2.6, 0]);
  assert.deepEqual(powerValues(7, 4, 4, 5), [0, 0, 2]);
  for (const [n, mode] of dModes.entries()) {
    const x = deltaState(n, mode[4], n >= 5 ? 2 : 5, mode[5]);
    assert.ok(Number.isFinite(x.back), mode[0]);
  }
  assert.equal(deltaState(0, 100, 5, 100).state, 'hit');
  assert.equal(deltaState(0, 98, 5, 100).state, 'free');
});

test('GEN: EU Volt-Watt gates and separate CEI battery branch', () => {
  for (const profile of Object.keys(euPresets)) {
    for (const status of ['pv', 'exportCharge', 'battery', 'hybrid']) {
      assert.equal(euPath(profile, status, true, true),
        profile === 'CEI 0-21' && status === 'battery' ? 'fixed' : 'curve');
      assert.equal(euPath(profile, status, false, true), 'off');
      assert.equal(euPath(profile, status, true, false), 'off');
      assert.equal(euPath(profile, status, true, true, 'other'), 'off');
    }
    for (const state of ['charge', 'eps', 'ac']) assert.equal(euPath(profile, state, true, true), 'off');
  }
  for (const profile of ['EN50549', 'General']) assert.equal(euPath(profile, 'pv', true, true), 'off');
});

test('GEN: EU Volt-Watt falls past V4 and rejects malformed point pairs', () => {
  for (const [u, expected] of [[237,100],[242,100],[247.5,60],[253,20],[255.75,0],[260,0]]) {
    assert.equal(euPercent(242,253,u),expected);
  }
  assert.equal(euPercent(250,250,250),null);
  assert.equal(euPercent(255,250,250),null);
  assert.equal(euPercent('',250,250),null);
});

test('GEN: first weekly requests with 5 percentage points and 2 V gaps', () => {
  const masks = [[-1,-20],[ -1,-20],[5,20],[0,0]];
  for (let i=0; i<4; i++) for (const v of [0,1]) {
    for (const t of (v ? [517,524,531] : [61,68,75])) {
      for(let shift=-24;shift<=24;shift++) {
        const boundary = masks[i][v];
        assert.equal(weeklyStart(i,v?'voltage':'soc',t,t+shift),
          i===2 ? shift>=boundary : shift<=boundary);
      }
    }
  }
});

test('GEN: setting links carry valid pairs and correct totals in article text', () => {
  const neighbours = new Map(fields.map(f => [f.id,new Set()]));
  function pair(a,b) {
    if (a === b) return;
    neighbours.get(a).add(b);
    neighbours.get(b).add(a);
  }
  for(const [a,b] of cases) pair(a,b);
  for(const f of fields) for(const [, , others] of f.rules) for(const b of others) pair(f.id,b);
  const pages = new Set(fields.map(f => f.path.split('.html')[0]+'.md'));
  const checked = new Set();
  for (const page of pages) {
    const markdown=read(page.slice(1));
    for(const [,count,a,b] of markdown.matchAll(/Зв’язки з іншими налаштуваннями \((\d+)\)\]\(\/settings\/gen_working_modes\?pair=([\w-]+),([\w-]+)#gen-pairs\)/g)) {
      assert.ok(neighbours.get(a)?.has(b),a+' + '+b);
      assert.equal(neighbours.get(a).size,Number(count),a);
      checked.add(a);
    }
  }
  assert.equal(checked.size,fields.length);
});

test('GEN: separate cloud ranges and controller constraints', () => {
  assert.match(pairs[9][0], /LuxCloud.*SOC/);
  assert.equal(checkPair(pairs[9], 90, 95)[0], false);
  assert.equal(checkPair(pairs[20], 90, 95)[0], true);
  assert.equal(checkPair(pairs[20], 100, 101)[0], true);
  assert.equal(checkPair(pairs[20], 100, 256)[0], false);
  assert.equal(checkPair(pairs[21], 51.9, 53.9)[0], true);
  assert.equal(checkPair(pairs[21], 51.9, 53.8)[0], false);
  assert.equal(checkPair(pairs[21], 52.05, 55)[0], false);
  for (const [i, n] of [[22,95], [23,54], [24,56]]) {
    assert.equal(checkPair(pairs[i], n, n)[0], true);
    assert.equal(checkPair(pairs[i], n, n - 1)[0], false);
  }
  assert.equal(checkPair(pairs[25], 230, 230)[0], false);
  assert.equal(checkPair(pairs[25], 235, 235)[0], false);
  assert.equal(checkPair(pairs[25], 235, 235.1)[0], true);
});

test('GEN: exceptional delta values and reserve release at full SOC', () => {
  assert.equal(deltaState(2, 20, 20, 1).state, 'held');
  assert.equal(deltaState(2, 20, 21, 15).state, 'free');
  assert.equal(deltaState(2, 20, 21, 16).state, 'held');
  assert.equal(dModes[2][3], 255);
  for (const n of [101, 120, 255]) assert.match(deltaState(2, n, 5, 100).info, /не досягає/);
  assert.equal(deltaState(0, 96, 5, 100).state, 'free');
  assert.equal(deltaState(0, 100, 5, 100).state, 'hit');
  assert.doesNotMatch(socFor(100, false, 80)[0], /Peak/);
  assert.equal(deltaState(1, 95, 10, 100).state, 'held');
});

test('GEN: scenarios and rules do not duplicate pairs or leave dangling references', () => {
  const unique = cases.map(([a, b]) => [a,b].sort().join('|'));
  assert.equal(unique.length, new Set(unique).size);
  for (const {id, rules} of fields) {
    assert.ok(rules.length, id);
    for (const [title, explanation, others] of rules) {
      assert.ok(title && explanation, id);
      assert.ok(!others.includes(id), id);
    }
  }
});

test('GEN: an unreachable charge limit does not clear an old block unconditionally', () => {
  assert.equal(deltaState(2, 101, 5, 100).state, 'held');
  assert.equal(deltaState(2, 101, 5, 96).state, 'free');
  assert.equal(deltaState(2, 255, 5, 100).state, 'free');
});

test('GEN: Volt-Watt example in volts, percent and kW uses the unrounded limit', () => {
  const table = [100,92.7,85.5,78.2,70.9,63.6,56.4,49.1,41.8,34.5,27.3,20,12.7,5.5,0];
  for (const [i, expected] of table.entries()) {
    const u = i === 14 ? 255.8 : 242 + i;
    const p = euPercent(242,253,u);
    assert.equal(Number(p.toFixed(1)),expected);
    for (const base of [7,8,10]) assert.ok(voltWattKw(p,base) <= base);
  }
  assert.equal(voltWattKw(euPercent(242,253,250),8).toFixed(2),'3.35');
  assert.equal(voltWattKw(euPercent(242,253,247.5),10),6);
  assert.equal(voltWattKw(null,8),null);
  assert.equal(voltWattKw(100,0),null);
});

test('GEN: CEI battery-only path uses fixed thresholds and remembers an earlier limit', () => {
  assert.equal(ceiBatteryLimit(253,true).pct,100);
  assert.equal(ceiBatteryLimit(254,false).pct.toFixed(1),'60.9');
  assert.equal(ceiBatteryLimit(255.6,false).pct,0);
  assert.equal(ceiBatteryLimit(250,false).pct,100);
  assert.deepEqual(ceiBatteryLimit(250,true),{ phase:'hold', pct:null });
  assert.equal(ceiBatteryLimit(248.5,true).phase,'hold');
  assert.deepEqual(ceiBatteryLimit(248.4,true),{ phase:'recover', pct:null });
  assert.equal(ceiBatteryLimit('',true),null);
  for (const mode of ['idle','charge','ac','bothCharge','eps'])
    assert.equal(euPath('CEI 0-21',mode,true,true),'off');
  assert.equal(euPath('CEI 0-21','hybrid',true,true),'curve');
});

test('GEN: the index lists each setting once, with its own destination', () => {
  const index = read('settings/gen_lb_eu.md').split('{#gen-index}')[1].split('\n## ')[0];
  const links = Array.from(index.matchAll(/\x60\]\((\/settings\/\w+)#(gen-[\w-]+)\)/g),
    ([, page, anchor]) => page + '.html#' + anchor);
  assert.deepEqual(links.sort(), fields.map(f => f.path).sort());
});

test('GEN: shared pages have one conditional supplement and valid section links', () => {
  const pages = new Set(fields.map(f => f.path.split('.html')[0]));
  pages.add('/settings/gen_lb_eu');
  pages.add('/settings/gen_working_modes');
  const html = new Map();
  for (const page of pages) {
    const md = read(page.slice(1) + '.md');
    if (!md.includes('only: [GEN]')) {
      assert.equal(md.split('<GenNotes>').length, 2, page);
      assert.match(md, /<GenNotes>[\s\S]*\{#gen-lb-eu\}[\s\S]*<\/GenNotes>/, page);
    }
    for (const [, dest, id] of md.matchAll(/\]\((\/settings\/\w+)?(?:\?[^)#]+)?#((?:guide|gen|group)-[\w-]+)\)/g)) {
      const target = dest || page;
      if (!html.has(target)) html.set(target, read('.vitepress/dist' + target + '.html'));
      assert.equal(html.get(target).split('id="' + id + '"').length, 2, page + ' -> ' + target + '#' + id);
    }
  }
});
