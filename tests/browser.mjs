import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
mkdirSync('screens',{recursive:true})
const browser=await chromium.launch()
try{
for(const width of [360,1366]){
 const page=await browser.newPage({viewport:{width,height:900}})
 page.setDefaultTimeout(5000)
 const errors=[],answers=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('dialog',async d=>{if(d.type()!=='prompt'||!answers.length){errors.push(d.message());await d.dismiss()}else await d.accept(answers.shift())})
 await page.goto('http://127.0.0.1:4173/')
 const menu=async()=>{if(!await page.locator('nav').isVisible())await page.locator('#toggle').click()}
 const click=async name=>{const target=page.getByRole('button',{name,exact:true}).first();if(!await target.isVisible())await menu();await target.click()}
 const see=async t=>assert.ok((await page.locator('body').innerText()).includes(t),'Missing '+t)
 const role=async r=>{
 const sw=page.locator('#role'),want=String(r==='Farmer')
 if(await sw.getAttribute('aria-checked')!==want)await sw.click()
 assert.equal(await sw.getAttribute('aria-checked'),want)
 }
 const shot=async s=>page.screenshot({path:'screens/'+width+'-'+s+'.png',fullPage:true})
 await shot('home')
 assert.equal(await page.getByText('Booking board').count(),0)
 const counts=page.locator('.count strong')
 assert.deepEqual(await counts.allTextContents(),['5','5','6'])
 assert.equal(await page.locator('.pairBars').count(),6)
 await see('100 kg surplus')
 await page.locator('.pairBars').nth(5).click()
 await see('65 kg shortage')
 const vegetables=['Tomato','Onion','Carrot','Cabbage','Brinjal','Green chilli']
 assert.deepEqual(await page.locator('.veg b').allTextContents(),vegetables)
 for(const [i,name] of ['Marudham Farm','Campus kitchen'].entries()){
 await page.locator('.count').nth(i).click()
 assert.ok((await page.locator('dialog').innerText()).includes(name))
 assert.equal(await page.locator('dialog .portrait').count(),5)
 await click('Close')
 }
 await page.locator('.veg').nth(5).click()
 assert.equal(await page.locator('[name=crop]').inputValue(),'Green chilli')
 assert.deepEqual(await page.locator('[name=crop] option').allTextContents(),vegetables)
 await page.locator('header .brand').click()
 assert.equal(await page.getByRole('switch').count(),2)
 await page.locator('#language').press('Space')
 await page.locator('#role').click()
 await see('விளைச்சல் பதிவு')
 await shot('tamil')
 await page.locator('.veg').nth(4).click()
 assert.equal(await page.locator('[name=crop]').inputValue(),'Brinjal')
 assert.equal(await page.locator('[name=crop] option:checked').innerText(),'கத்தரிக்காய்')
 await page.reload()
 assert.equal(await page.locator('#language').getAttribute('aria-checked'),'true')
 assert.equal(await page.locator('#role').getAttribute('aria-checked'),'true')
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await click('English');await click('Manager')
 for(let i=0;i<8;i++){
 await menu();await page.locator('nav button').nth(i).click()
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow on '+i)
 }
 await click('Post demand')
 const input=page.locator('[name=name]')
 await input.fill('Sample kitchen')
 await click('தமிழ்');await click('English')
 assert.equal(await input.inputValue(),'Sample kitchen')
 const link=page.getByRole('link',{name:'Scan a Product'})
 const url='https://nutriguardai.vercel.app/scan'
 assert.equal(await link.getAttribute('href'),url)
 assert.equal(await link.getAttribute('target'),'_blank')
 await page.context().route(url,r=>r.fulfill({body:'Scan'}))
 const [popup]=await Promise.all([page.waitForEvent('popup'),link.click()])
 await popup.waitForURL(url);assert.equal(await popup.evaluate(()=>window.opener===null),true)
 await popup.close();assert.equal(await input.inputValue(),'Sample kitchen')
 await click('Price lab');await click('Compare terms');await see('₹14000.00')
 await page.locator('[name=cap]').fill('25');await click('Compare terms');await see('No deal')
 await click('Meal planner');await click('Calculate');await see('500 kg needed');await click('Fit model');await see('Estimated raw demand')
 await role('Farmer');await click('Matches');await shot('matches')
 answers.push('500','26');await click('Make offer')
 await page.reload();await role('Manager')
 assert.ok((await page.locator('#ticker').innerText()).includes('Supply 200 kg · Demand 100 kg'))
 await click('Orders');await click('Accept')
 await role('Farmer');await click('Orders');await click('Plan crop');await click('Start growing')
 await click('Request cancellation');await page.reload();await role('Manager');await click('Orders');await click('Keep order')
 await role('Farmer');await click('Orders');answers.push('300');await click('Enter harvest');await click('Dispatch')
 await role('Manager');await click('Orders');answers.push('290','Damaged');await click('Receive')
 await see('10 kg rejected');answers.push('270','5');await click('Log usage');await see('stored 15 kg')
 await click('Ledger');await shot('ledger');await click('Research');await see('50 / 50')
 await click('தமிழ்');await see('முகப்பு')
 assert.deepEqual(errors,[]);assert.deepEqual(answers,[])
 console.log('Browser flow passed at '+width+'px');await page.close()
}
}finally{await browser.close()}