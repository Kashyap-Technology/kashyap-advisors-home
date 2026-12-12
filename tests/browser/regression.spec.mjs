import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes,countries } from './routes.mjs';
async function open(page,path){
 const response=await page.goto(path); expect(response.status()).toBe(200);
 await expect(page.locator('main')).toHaveCount(1);
 await page.evaluate(()=>document.fonts.ready);
}
async function image(img,maxWidth,kind){
 await expect(img).toHaveAttribute('srcset',/\S/);
 await expect(img).toHaveAttribute('sizes',/\S/);
 for(const attr of ['width','height']) await expect(img).toHaveAttribute(attr,/^[1-9]\d*$/);
 await img.evaluate(i=>i.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"}));
 await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
 const data=await img.evaluate(i=>({current:i.currentSrc,set:i.srcset,decoding:i.decoding}));
 const candidates=data.set.split(',').map(x=>x.trim().split(/\s+/));
 const chosen=candidates.find(([url])=>new URL(url,'http://127.0.0.1:4173').href===data.current);
 expect(chosen).toBeTruthy(); expect(parseInt(chosen[1])).toBeLessThanOrEqual(maxWidth);
 expect(data.decoding).toBe('async');
 for(const [url,width] of candidates){
 const response=await img.page().request.get(new URL(url,'http://127.0.0.1:4173').href);
 expect(response.ok()).toBeTruthy();
 expect(response.headers()['content-type']).toContain(kind==='country'?'image/avif':'image/webp');
 const budget=kind==='country'?(parseInt(width)<=960?100000:250000):kind==='logo'?20000:5000;
 expect((await response.body()).length).toBeLessThanOrEqual(budget);
 }
}
for(const path of routes){
 test('accessibility '+path,async({page},info)=>{
  await open(page,path);
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  await info.attach('axe.json',{body:JSON.stringify(result,null,2),contentType:'application/json'});
  expect(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
 });
}
test('homepage responsive cards and logo',async({page})=>{
 await open(page,'/');
 await image(page.locator('header img[alt="Kashyap Advisors Logo"]'),256,'logo');
 const cards=page.locator('#countries img[alt$=" landscape"]'); await expect(cards).toHaveCount(8);
 for(const card of await cards.all()){await expect(card).toHaveAttribute('loading','lazy'); await image(card,960,'country');}
 const flags=page.locator('#countries img[alt$=" flag"]'); await expect(flags).toHaveCount(8);
 for(const flag of await flags.all()) await image(flag,128,'flag');
});
for(const country of countries){
 test('responsive hero '+country,async({page},info)=>{
  await open(page,'/country/'+country+'/');
  const hero=page.locator('main img[fetchpriority="high"]'); await expect(hero).toHaveCount(1);
  await expect(hero).toHaveAttribute('loading','eager'); await image(hero,info.project.name==='mobile'?960:1600,'country');
  await image(page.locator('main img[alt$=" flag"]').first(),128,'flag');
 });
}
test('mobile navigation',async({page},info)=>{
 test.skip(info.project.name!=='mobile'); await open(page,'/');
 await page.getByRole('button',{name:'Toggle mobile menu'}).click();
 await page.locator('header').getByRole('link',{name:'Countries',exact:true}).filter({visible:true}).click();
 await expect(page).toHaveURL(/#countries$/);
});
for(const path of ['/','/country/italy/','/country/malta/','/guides/italy/']){
 test('visual '+path,async({page},info)=>{
  await page.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:4173'?route.continue():route.abort());
  await open(page,path);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  if(path==='/') await expect(page.locator('#home h1')).toBeInViewport();
  await page.screenshot({path:info.outputPath('viewport.png'),animations:'disabled',scale:'css'});
  await expect(page).toHaveScreenshot((path.replace(/\W+/g,'-')||'home')+'.png');
 });
}

test('mobile primary CTA and country overview fit',async({page},info)=>{
 test.skip(info.project.name!=='mobile');
 await open(page,'/');
 await expect(page.getByRole('link',{name:'Start Your Italy Journey'})).toBeInViewport({ratio:1});
 for(const country of countries){
  await open(page,'/country/'+country+'/');
  await expect(page.locator('#animate-stats')).toBeInViewport();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(()=>innerWidth));
 }
});

test('homepage stays at top after hydration',async({page})=>{
 await open(page,'/'); await page.waitForTimeout(3500);
 expect(await page.evaluate(()=>scrollY)).toBeLessThanOrEqual(2);
 await expect(page.locator('#home h1')).toBeInViewport();
});
for(const width of [320,360,390,430,768,1024,1280,1440,1920]){
 test('responsive overflow '+width,async({page},info)=>{
  test.skip(info.project.name!=='desktop'); await page.setViewportSize({width,height:900});
  for(const path of routes){ await open(page,path); expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(width); }
 });
}
