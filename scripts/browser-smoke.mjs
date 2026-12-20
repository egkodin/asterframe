import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { Browser } from '../tools/taste/scripts/lib/cdp.mjs';
import { probe } from '../tools/taste/scripts/lib/probe.mjs';
import { INTEGRITY_RULE_IDS, judge } from '../tools/taste/scripts/lib/rules.mjs';

const pages = new Map([
  ['/landing', ['landing/after.html', 'text/html']],
  ['/dashboard/after.html', ['dashboard/after.html', 'text/html']],
  ['/dashboard/dashboard.js', ['dashboard/dashboard.js', 'text/javascript']],
]);
const fixtures = new Map(await Promise.all(
  [...pages].map(async ([route, [file, type]]) => [
    route, [await readFile(new URL(`../examples/${file}`, import.meta.url)), type],
  ]),
));
fixtures.set('/known-defects', [
  '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  + '<style>body{background:white;color:#161616}p{color:#ddd;font-size:18px}.wide{width:850px}</style>'
  + '<main><h1>Delivery summary</h1><p>Four orders are waiting for pickup.</p>'
  + '<div class="wide">This block extends beyond the test viewport.</div>'
  + '<img src="/missing-image.png" alt="Order photo"></main>',
  'text/html',
]);

const server = createServer((req, res) => {
  const fixture = fixtures.get(req.url);
  if (!fixture) return res.writeHead(404).end();
  res.writeHead(200, {
    'content-type': `${fixture[1]}; charset=utf-8`,
    'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'",
  }).end(fixture[0]);
});

async function key(page, keyName, code, keyCode) {
  const event = { key: keyName, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode };
  await page.send('Input.dispatchKeyEvent', { ...event, type: 'rawKeyDown' });
  await page.send('Input.dispatchKeyEvent', { ...event, type: 'keyUp' });
}

const tab = (page) => key(page, 'Tab', 'Tab', 9);
const checkFocus = (page) => page.eval(() => getComputedStyle(document.activeElement).outlineStyle !== 'none');
const workingWidths = [390, 768, 1440];
let browser;
try {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}`;
  browser = await Browser.launch();

  for (const [route, heading] of [['/landing', 'Back in the saddle.'], ['/dashboard/after.html', 'Dispatch queue']]) {
    const page = await browser.newPage({ width: 390, height: 900, mobile: true, reducedMotion: true });
    assert.equal(await page.goto(url + route, { timeoutMs: 5000, settleMs: 0 }), 'load', route);
    assert.equal(await page.eval(() => document.querySelector('h1').textContent.trim()), heading);
    assert.equal(await page.eval(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
    for (const width of workingWidths) {
      await page.setViewport({ width, height: 900, mobile: width < 600 });
      const metrics = await page.eval(probe);
      assert.equal(metrics.viewport.w, width, `${route} layout viewport`);
      const issues = judge(metrics).filter(finding => finding.level === 'FAIL' && INTEGRITY_RULE_IDS.includes(finding.id));
      assert.deepEqual(issues, [], `${route} at ${width}px`);
    }

    if (route === '/landing') {
      assert.equal(await page.eval(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
      await tab(page);
      assert.equal(await page.eval(() => document.activeElement.textContent), 'Skip to content');
      assert.equal(await checkFocus(page), true);
      await tab(page);
      assert.equal(await page.eval(() => document.activeElement.getAttribute('href')), '#hours');
      await key(page, 'Enter', 'Enter', 13);
      assert.equal(await page.eval(() => location.hash), '#hours');
    } else {
      await page.setViewport({ width: 390, height: 900, mobile: true });
      assert.equal(await page.eval(() => document.querySelectorAll('#orders-body tr').length), 4);
      assert.equal(await page.eval(() => {
        const region = document.querySelector('.scroll');
        return region.scrollWidth > region.clientWidth;
      }), true, 'the narrow dashboard keeps table scrolling within its own region');
      await tab(page);
      assert.equal(await page.eval(() => document.activeElement.id), 'status-filter');
      assert.equal(await checkFocus(page), true);
      await key(page, 'ArrowDown', 'ArrowDown', 40);
      assert.equal(await page.eval(() => document.querySelector('#status-filter').value), 'Needs review');
      assert.equal(await page.eval(() => document.querySelector('#result-count').textContent), '1 of 4 orders');
      assert.equal(await page.eval(() => document.querySelector('#orders-body th').textContent), 'S-1042');
      await tab(page);
      assert.equal(await page.eval(() => document.activeElement.className), 'scroll');
    }
    assert.deepEqual(page.consoleErrors, [], route);
    await page.close();
  }

  // Desktop resize keeps the test viewport fixed even when a page overflows.
  const page = await browser.newPage({ width: 390, height: 900 });
  assert.equal(await page.goto(url + '/known-defects', { timeoutMs: 5000, settleMs: 0 }), 'load');
  const failures = judge(await page.eval(probe)).filter(finding => finding.level === 'FAIL').map(finding => finding.id);
  for (const id of ['overflow', 'contrast', 'broken-image']) assert.ok(failures.includes(id), `known defect not detected: ${id}`);
  await page.close();
  console.log('Browser smoke passed: 2 examples × 3 widths, keyboard actions, reduced motion and 3 measured defects.');
} finally {
  if (browser) await browser.close();
  server.close();
}
