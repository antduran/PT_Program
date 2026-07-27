// Smoke test for the Full Body 5x tracker. Run after building:
//   python3 build.py <version> && node test-smoke.mjs
// One-time setup: npm i playwright && npx playwright install chromium
import { chromium } from 'playwright';

const launchOpts = process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {};
const b = await chromium.launch(launchOpts);
const ctx = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true });
const p = await ctx.newPage();
const errors = [];
p.on('console', m => { if(m.type()==='error') errors.push(m.text()); });
p.on('pageerror', e => errors.push('PAGEERROR: '+e.message));
const url = 'file://' + process.cwd() + '/index.html';
await p.goto(url); await p.waitForTimeout(300);

const fail = msg => { console.error('FAIL:', msg); process.exitCode = 1; };

// setup
await p.click('#suStart'); await p.waitForTimeout(300);
if(!await p.locator('#exList .card').count()) fail('no exercise cards after setup');

// ---- per-session reorder (v3.1.0) ----
const exNames = () => p.locator('#exList .card .exname').allTextContents();
const before = await exNames();
await p.click('#reorderBtn'); await p.waitForTimeout(200);
if(await p.locator('.rerow').count() < 2) fail('reorder mode did not show rows');
// swap the first two exercises via the down-arrow, then leave reorder mode
await p.locator('.rerow').first().locator('.rearrow[aria-label="Move down"]').click(); await p.waitForTimeout(150);
await p.click('#reorderBtn'); await p.waitForTimeout(200);
const after = await exNames();
if(!(after[0]===before[1] && after[1]===before[0]))
  fail('reorder did not swap first two: '+JSON.stringify([before.slice(0,2), after.slice(0,2)]));
// order persists across reload
await p.reload(); await p.waitForTimeout(400);
const afterReload = await exNames();
if(afterReload[0]!==after[0] || afterReload[1]!==after[1]) fail('reorder did not persist after reload');
// stored as a per-session token array covering regular ("e#") and moved-in ("x#") slots
const ord = await p.evaluate(()=>{ const S=JSON.parse(localStorage.getItem('hffb5x-v1'));
  const s=S.sessions.find(x=>x.cycle===S.ui.cycle&&x.week===S.ui.week&&x.day===S.ui.day); return s&&s.order; });
if(!Array.isArray(ord) || ord.length<2 || !ord.every(t=>/^[ex]\d+$/.test(t)))
  fail('order tokens malformed: '+JSON.stringify(ord));

// log all sets of first exercise (type a weight so charted data exists regardless of order —
// some exercises have no %1RM default load to auto-fill)
const rows = p.locator('#exList .card').first().locator('table.sets tbody tr');
const nr = await rows.count();
await rows.first().locator('input').first().fill('135'); await p.waitForTimeout(60);
for(let i=0;i<nr;i++){ await rows.nth(i).locator('.setck').click(); await p.waitForTimeout(60); }
await p.waitForTimeout(300);
if(!await p.locator('#resttimer.show').count()) fail('rest timer did not start');

// plate calc
await p.click('.loadtap'); await p.waitForTimeout(250);
if(!await p.locator('.plate').count()) fail('plate calculator empty');
await p.click('#sheetback'); await p.waitForTimeout(200);

// complete whole day, then verify move sheet on day 2 excludes it
const n = await p.locator('.cuebtn:has-text("Mark done")').count();
for(let i=0;i<n;i++){ await p.locator('.cuebtn:has-text("Mark done")').first().click(); await p.waitForTimeout(60); }
await p.locator('#dayChips .chip').nth(1).click(); await p.waitForTimeout(300);
await p.locator('#exList .exmenu').first().click(); await p.waitForTimeout(200);
await p.click('.sheetrow:has-text("Move to another day")'); await p.waitForTimeout(250);
const targets = (await p.locator('#sheet .sheetrow').allTextContents()).join(' ');
if(targets.includes('Lower 1')) fail('move sheet offers a completed workout');
await p.click('#sheetback'); await p.waitForTimeout(200);

// views render
for(const v of ['history','progress','more']){
  await p.click(`nav button[data-v="${v}"]`); await p.waitForTimeout(300);
  await p.screenshot({path:`shot-${v}.png`});
}
if(!await p.locator('.heatcell').count()) fail('heatmap missing');
const ver = await p.locator('#verLbl').textContent();
if(!/v\d+\.\d+\.\d+/.test(ver)) fail('version label missing: '+ver);

// persistence
await p.reload(); await p.waitForTimeout(400);
const persisted = await p.evaluate(()=>JSON.parse(localStorage.getItem('hffb5x-v1')).sessions.length);
if(!persisted) fail('sessions did not persist');

// ---- charts + last-time chips intact after reorder (v3.1.0) ----
// same exercises repeat next week, so a logged Wk1 lift must surface a "Last (Wk 1…)" chip
await p.click('nav button[data-v="workout"]'); await p.waitForTimeout(200);
await p.locator('#weekChips .chip').nth(1).click(); await p.waitForTimeout(200);
await p.locator('#dayChips .chip').nth(0).click(); await p.waitForTimeout(300);
if(!await p.locator('#exList .lastchip').count()) fail('no last-time chip after reorder');
// progress charts still render
await p.click('nav button[data-v="progress"]'); await p.waitForTimeout(400);
if(!await p.locator('#chartWrap svg').count()) fail('progress chart svg missing after reorder');

// dark mode screenshot
await p.emulateMedia({colorScheme:'dark'});
await p.click('nav button[data-v="workout"]'); await p.waitForTimeout(300);
await p.screenshot({path:'shot-dark.png'});

if(errors.length){ fail('console/page errors: '+errors.join(' | ')); }
console.log(process.exitCode? 'SMOKE TEST FAILED':'smoke test passed ✓ ('+ver.trim()+')');
await b.close();
