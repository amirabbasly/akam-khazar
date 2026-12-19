const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');
const streams = require('node:stream/web');
const util = require('node:util');

const base = process.env.SEO_BASE_URL || 'http://localhost:3000';
const full = 'برایساختنآینده،ازآکامشروعکنید';
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

function browserOptions(reduceMotion, errors) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => errors.push(error.message));
  virtualConsole.on('error', error => errors.push(String(error)));
  return {
    runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole,
    beforeParse(window) {
      Object.assign(window, {ReadableStream: streams.ReadableStream, WritableStream: streams.WritableStream,
        TransformStream: streams.TransformStream, TextEncoder: util.TextEncoder, TextDecoder: util.TextDecoder});
      window.matchMedia = () => ({matches: reduceMotion, addEventListener(){}, removeEventListener(){}, addListener(){}, removeListener(){}});
      window.scrollTo = () => {};
      window.IntersectionObserver = class {observe(){} disconnect(){} unobserve(){}};
    },
  };
}

async function waitFor(predicate, timeout = 8000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) { const value = predicate(); if (value) return value; await pause(100); }
  throw new Error('Timed out waiting for title');
}

function visualText(dom) { return dom.window.document.querySelector('.hero-typing-live')?.textContent.replace(/[\s|]/g, '') || ''; }

test('built home page progressively types and keeps a single cursor', {timeout: 15000}, async () => {
  const errors = [];
  const dom = await JSDOM.fromURL(base + '/', browserOptions(false, errors));
  try {
    const partial = await waitFor(() => {const text = visualText(dom); return text.length > 0 && text.length < full.length && text;});
    assert.ok(full.startsWith(partial));
    await waitFor(() => visualText(dom) === full);
    assert.equal(dom.window.document.querySelectorAll('.hero-typing-cursor').length, 1);
    assert.equal(dom.window.document.querySelector('.market-hero-copy h1').getAttribute('aria-label'), 'برای ساختن آینده، از آکام شروع کنید');
    assert.deepEqual(errors, []);
  } finally { dom.window.close(); }
});

test('reduced motion shows the full title without typing', {timeout: 10000}, async () => {
  const errors = [];
  const dom = await JSDOM.fromURL(base + '/', browserOptions(true, errors));
  try { await waitFor(() => visualText(dom) === full); assert.deepEqual(errors, []); }
  finally { dom.window.close(); }
});

test('server includes a full title fallback for visitors without JavaScript', async () => {
  const response = await fetch(base + '/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /aria-label="برای ساختن آینده، از آکام شروع کنید"/);
  assert.match(html, /<noscript><style>\.hero-typing-live\{display:none\}<\/style>/);
  assert.match(html, /<noscript>[\s\S]*?برای ساختن آینده،[\s\S]*?از آکام شروع کنید[\s\S]*?<\/noscript>/);
});
