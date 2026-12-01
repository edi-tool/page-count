const { test } = require('node:test');
const assert = require('node:assert/strict');
const { runInNewContext } = require('node:vm');
const { read } = require('./helpers');

// インラインスクリプトを実行し、初期表示と入力時のURL更新を確認する
function openPage(path = '/') {
  const source = read('index.html');
  const options = [...source.matchAll(/<option value="([^"]+)"( selected)?>/g)];
  const els = {
    pageInput: { value: '' },
    thicknessInput: {
      value: options.find(option => option[2])[1],
      options: options.map(option => ({ value: option[1] })),
    },
    results: { innerHTML: '' },
  };
  let url = new URL(path, 'https://example.com');
  const api = {
    document: { getElementById: id => els[id] },
    get location() { return url; },
    history: { replaceState: (_state, _unused, next) => { url = next; } },
    URL,
    URLSearchParams,
  };
  runInNewContext(source.match(/<script>([\s\S]*?)<\/script>/)[1], api);
  return { ...els, api };
}

function page(pages, thickness = '0.11') {
  const { pageInput, thicknessInput, results, api } = openPage();
  pageInput.value = pages;
  thicknessInput.value = thickness;
  api.calculate();
  return { ...api, html: results.innerHTML, text: results.innerHTML.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') };
}

test('背幅 = ページ数 ÷ 2 × 紙厚 + 0.8mm（README の計算式）', () => {
  const { spineWidth } = page('');
  assert.equal(spineWidth(160, 0.11).toFixed(2), '9.60');
  assert.equal(spineWidth(200, 0.09).toFixed(2), '9.80');
  assert.equal(spineWidth(16, 0.15).toFixed(2), '2.00');
});

test('全角数字を半角に正規化する', () => {
  const { normalizeNumber } = page('');
  assert.equal(normalizeNumber('１６０'), '160');
});

test('16・8 ページ刻みで前後の案と「近い」を示す', () => {
  const { text } = page('150');
  assert.match(text, /16ページ単位.*案A: 144ページ \(9台\) 近い 6ページ減らす.*案B: 160ページ \(10台\) 10ページ増やす/);
  assert.match(text, /8ページ単位.*案A: 144ページ \(18台\) 6ページ減らす.*案B: 152ページ \(19台\) 近い 2ページ増やす/);
});

test('ちょうど割り切れるときはそのまま示す', () => {
  const { text } = page('160');
  assert.match(text, /ちょうど 160ページ \(10台\)/);
  assert.match(text, /約 9\.60 mm/);
});

test('全角入力でも計算する', () => {
  assert.match(page('１６０').text, /ちょうど 160ページ/);
});

test('0 ページ案は出さない（8 ページ未満の入力）', () => {
  const { text } = page('5');
  assert.doesNotMatch(text, /案A: 0ページ/);
  assert.match(text, /案B: 16ページ/);
});

test('不正な入力はエラー、空欄は何も表示しない', () => {
  for (const bad of ['abc', '0', '-16', '1.5']) {
    assert.match(page(bad).text, /正の整数を入力してください/, bad);
  }
  assert.equal(page('').html, '');
});

test('入力と紙厚の変更を再読み込みなしで共有URLに反映する', () => {
  const { pageInput, thicknessInput, api } = openPage('/?ref=tools#result');
  pageInput.value = '１６０';
  api.calculate();
  assert.equal(api.location.href, 'https://example.com/?ref=tools&pages=160&thickness=0.11#result');
  thicknessInput.value = '0.10';
  api.calculate();
  assert.equal(api.location.href, 'https://example.com/?ref=tools&pages=160&thickness=0.10#result');
  pageInput.value = '';
  api.calculate();
  assert.equal(api.location.href, 'https://example.com/?ref=tools#result');
});

test('共有URLを開くとページ数と紙厚を復元して計算する', () => {
  const { pageInput, thicknessInput, results } = openPage('/?pages=160&thickness=0.09');
  assert.equal(pageInput.value, '160');
  assert.equal(thicknessInput.value, '0.09');
  assert.match(results.innerHTML, /8\.00 mm/);
});

test('紙厚の省略や不正な紙厚は標準値を使い、不正なページ数は計算しない', () => {
  for (const path of ['/?pages=160', '/?pages=160&thickness=0.99']) {
    assert.match(openPage(path).results.innerHTML, /9\.60 mm/);
  }
  const { results, api } = openPage('/?pages=-160&thickness=0.09');
  assert.match(results.innerHTML, /正の整数を入力してください/);
  assert.equal(api.location.search, '');
});

test('入力を自動送信するコードがない', () => {
  assert.doesNotMatch(read('index.html'), /\bfetch\(|sendBeacon|XMLHttpRequest|WebSocket/);
});
