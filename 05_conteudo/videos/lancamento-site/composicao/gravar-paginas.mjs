import { chromium, devices } from 'playwright';
import fs from 'fs';
const [name, path, hold, to, n, tail] = process.argv.slice(2);
const dir = `frames/${name}`; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 14'], deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto('https://suaagentedeviagens.com.br/' + path, { waitUntil: 'networkidle', timeout: 90000 });
await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
// pré-carrega imagens preguiçosas
const H = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y=0;y<Math.min(H,+to+3000);y+=500){ await page.evaluate(v=>window.scrollTo(0,v),y); await page.waitForTimeout(200);}
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(1500);
const ease = t => -(Math.cos(Math.PI*t)-1)/2;
const ys = [...Array(+hold).fill(0), ...Array.from({length:+n},(_,i)=>Math.round(ease((i+1)/ +n)* +to)), ...Array(+tail).fill(+to)];
let k=0;
for (const y of ys){ await page.evaluate(v=>window.scrollTo(0,v),y); await page.screenshot({path:`${dir}/${String(k++).padStart(4,'0')}.jpg`, type:'jpeg', quality:92}); }
console.log(name, k, 'quadros');
await browser.close();
