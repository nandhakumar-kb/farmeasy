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
 const click=name=>page.getByRole('button',{name,exact:true}).first().click()
 const see=async t=>assert.ok((await page.locator('body').innerText()).includes(t),'Missing '+t)
 const role=async r=>page.locator('#role').selectOption({label:r})
 const shot=async s=>page.screenshot({path:'screens/'+width+'-'+s+'.png',fullPage:true})
 await shot('home')
 for(let i=0;i<8;i++){
 await page.locator('nav button').nth(i).click()
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow on '+i)
 }
 await click('Price lab');await click('Compare terms');await see('₹14000.00')
 await page.locator('[name=cap]').fill('25');await click('Compare terms');await see('No deal')
 await click('Meal planner');await click('Calculate');await see('500 kg needed');await click('Fit model');await see('Estimated raw demand')
 await role('Farmer');await click('Matches');await shot('matches')
 answers.push('500','26');await click('Make offer')
 await page.reload();await role('Manager');await click('Orders');await click('Accept')
 await role('Farmer');await click('Orders');await click('Plan crop');await click('Start growing')
 await click('Request cancellation');await page.reload();await click('Orders');await click('Keep order')
 await role('Farmer');await click('Orders');answers.push('300');await click('Enter harvest');await click('Dispatch')
 await role('Manager');await click('Orders');answers.push('290','Damaged');await click('Receive')
 await see('10 kg rejected');answers.push('270','5');await click('Log usage');await see('stored 15 kg')
 await click('Ledger');await shot('ledger');await click('Research');await see('50 / 50')
 await click('தமிழ் / EN');await see('முகப்பு')
 assert.deepEqual(errors,[]);assert.deepEqual(answers,[])
 console.log('Browser flow passed at '+width+'px');await page.close()
}
}finally{await browser.close()}