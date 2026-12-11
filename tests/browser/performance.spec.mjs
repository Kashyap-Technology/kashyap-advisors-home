import { test, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
for (const path of ['/','/country/italy/','/country/malta/']) {
 test('cold slow 4G resource budget '+path, async ({page},info)=>{
  test.skip(info.project.name!=='mobile');
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  const requests=[]; const pending=[];
  page.on('response',response=>{
   if(!response.url().startsWith('http://127.0.0.1:4173/')) return;
   pending.push((async()=>{try{const body=await response.body();const type=response.request().resourceType();requests.push({url:response.url(),type,bytes:['image','font'].includes(type)?body.length:gzipSync(body).length});}catch(error){requests.push({url:response.url(),error:String(error)});}})());
  });
  await page.goto(path,{waitUntil:'load'});
  await expect(page.locator('main h1')).toBeVisible();
  await page.waitForTimeout(3000);
  await Promise.all(pending);
  const sum=type=>requests.filter(x=>x.type===type).reduce((n,x)=>n+x.bytes,0);
  const total=requests.reduce((n,x)=>n+(x.bytes||0),0);
  const timing=await page.evaluate(()=>performance.getEntriesByType('navigation')[0].toJSON());
  await info.attach('resource-budget.json',{body:JSON.stringify({requests,total,timing},null,2),contentType:'application/json'});
  expect(requests.filter(x=>x.error)).toEqual([]);
  expect(sum('script')).toBeLessThanOrEqual(150000);
  expect(sum('stylesheet')).toBeLessThanOrEqual(40000);
  expect(sum('image')).toBeLessThanOrEqual(250000);
  expect(total).toBeLessThanOrEqual(500000);
 });
}
