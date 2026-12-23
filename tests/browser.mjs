import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
mkdirSync('screens',{recursive:true})
if(process.env.GITHUB_REF_NAME==='qa/vercel-live-4c2c0d0') await liveChecks()
else {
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
 const ask=async q=>{await page.locator('#question').fill(q);await page.locator('#question').press('Enter')}
 await click('Farmeasy AI');await see('Shortfall 135 kg')
 await ask('cancel order');await see('No action taken')
 await ask('tomato 400 diners 125 g');await click('Review net demand');await see('50 kg needed')
 await page.locator('header .brand').click()
 await click('Farmeasy AI');await ask('வெங்காயம் 35 கிலோ');await click('Draft request')
 assert.equal(await page.locator('[name=crop]').inputValue(),'Onion')
 assert.equal(await page.locator('[name=qty]').inputValue(),'35')
 await page.locator('header .brand').click()
 await role('Farmer');await click('Farmeasy AI');await click('Review supply draft')
 assert.equal(await page.locator('[name=crop]').inputValue(),'Green chilli')
 await role('Manager')
 assert.equal(await page.locator('.veg .photo').count(),6)
 assert.ok(await page.locator('.photo').first().evaluate(async e=>{let im=new Image();im.src=getComputedStyle(e).backgroundImage.slice(5,-2);await im.decode();return im.width===900}))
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
 assert.ok((await page.locator('#box').innerText()).includes(name))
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
 for(let i=0;i<6;i++){
 await menu();await page.locator('nav button').nth(i).click()
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow on '+i)
 }
 await click('Map')
 assert.equal(await page.locator('.geo button').count(),10)
 await page.locator('.geo button').last().click()
 await see('Orchard Mess')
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
 await page.route('https://api.dharun.dev/**',r=>r.fulfill({json:{data:[{market:'Test',district:'Coimbatore',state:'Tamil Nadu',commodity:'Tomato',date:'2024-01-01',min_price:2000,max_price:2300,modal_price:2200}]}}))
 await click('Price lab');await page.getByText('Older report').waitFor();await see('₹22.00')
 assert.equal(await page.locator('#rates button').count(),0)
 await click('Compare terms');await see('₹14000.00')
 await page.locator('[name=cap]').fill('25');await click('Compare terms');await see('No deal')
 await click('Tools');await click('Crop planner');await click('Compare crops');await see('Synthetic training data')
 await page.locator('[name=ph]').fill('15');await click('Compare crops');await see('Check the area')
 await click('Tools');await click('Meal planner');await click('Calculate');await see('500 kg needed');await click('Fit model');await see('Estimated raw demand');await click('Calculate from forecast');await see('Forecast after stock')
 await click('Review request');assert.ok(Number(await page.locator('[name=qty]').inputValue())>0)
 await role('Farmer');await click('Matches');await shot('matches')
 await see('1625 / 1760 kg');await see('Shortfall 135 kg')
 await page.locator('.opps summary').click();await click('Review lot')
 assert.equal(await page.locator('[name=crop]').inputValue(),'Onion')
 assert.equal(await page.locator('[name=qty]').inputValue(),'45')
 await click('Matches');await click('Check this price');await see('₹14000.00');await click('Matches')
 answers.push('500','26');await click('Make offer')
 await page.reload();await role('Manager')
 assert.ok((await page.locator('#ticker').innerText()).includes('Supply 200 kg · Demand 100 kg'))
 await click('Orders');await click('Accept')
 await role('Farmer');await click('Orders');await click('Plan crop');await click('Start growing')
 await click('Request cancellation');await page.reload();await role('Manager');await click('Orders');await click('Keep order')
 await role('Farmer');await click('Orders');answers.push('300');await click('Enter harvest');await click('Dispatch')
 await role('Manager');await click('Orders');answers.push('290','Damaged');await click('Receive')
 await see('10 kg rejected');answers.push('270','5');await click('Log usage');await see('stored 15 kg')
 await click('Tools');await click('Meal planner');await click('Review past usage');await see('5 kg discarded');await click('Orders')
 await click('Ledger');await shot('ledger');await click('Tools');await click('Research');await see('50 / 50')
 await click('Tools');await click('Meal planner')
 await page.locator('[name=kitchen]').fill('Trial')
 for(let i=1;i<=4;i++){
 await page.locator('[name=day]').fill('2025-01-0'+i)
 await page.locator('[name=diners]').fill(String(i*100))
 await page.locator('[name=raw]').fill(String(i*10))
 await click('Save meal')
 }
 await click('Forecast this series');await see('4 saved meals');await see('Estimated raw demand')
 await click('Tools');await click('Research');await see('Per diner MAE')
 await click('தமிழ்');await see('முகப்பு')
 assert.deepEqual(errors,[]);assert.deepEqual(answers,[])
 console.log('Browser flow passed at '+width+'px');await page.close()
}
}finally{await browser.close()}
}

// Read-only production QA. Disposable contexts, no API mocks or publishing.
import {readFileSync} from 'node:fs'
async function liveChecks(){
 const browser=await chromium.launch()
 const failures=[]
 try{
 for(const width of [360,1366]){
 const p=await browser.newPage({viewport:{width,height:900},isMobile:width===360,hasTouch:width===360})
 p.setDefaultTimeout(7000)
 const log=(...v)=>console.log('LIVE',width,...v)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('dialog',async d=>{errors.push(d.message());await d.dismiss()})
 p.on('response',r=>{if(/dharun|randomuser|embed.html/.test(r.url()))log('HTTP',r.status(),r.url().split('?')[0])})
 const check=async(name,fn)=>{
  try{await fn();log('PASS',name)}
  catch(e){failures.push([width,name]);log('FAIL',name,e.message.slice(0,280))}
 }
 const click=async name=>{
  const t=p.getByRole('button',{name,exact:true}).first()
  if(!await t.isVisible()&&!await p.locator('nav').isVisible())await p.locator('#toggle').click()
  await t.click()
 }
 const layout=async name=>{
  await p.screenshot({path:'screens/live-'+width+'-'+name+'.png',fullPage:true,timeout:10000})
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  log(name,'overflow px',overflow);assert.ok(overflow<=1)
 }
 const res=await p.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded',timeout:30000})
 log('URL',p.url(),res.status());assert.equal(res.status(),200)
 const tileResponses=[]
 p.on('response',r=>{if(/tile.*openstreetmap|\/\d+\/\d+\/\d+\.(png|webp|pbf)/.test(r.url()))tileResponses.push([r.status(),r.headers()['content-type']])})
 await check('production HTML',async()=>assert.ok((await res.text()).trim()===readFileSync('index.html','utf8').trim()))
 const initial=await p.evaluate(()=>localStorage.getItem('farmeasyB21v3'))
 await check('home',async()=>{assert.equal(await p.getByText('Recent activity',{exact:true}).count(),0);await layout('home')})
 for(const [i,name] of ['farmers','managers'].entries()){
 await check(name,async()=>{
  await p.locator('.count').nth(i).click()
  const imgs=p.locator('#box img.portrait')
  assert.equal(await imgs.count(),5)
  for(let j=0;j<5;j++)await imgs.nth(j).evaluate(e=>e.scrollIntoView({block:'center'}))
  await p.waitForFunction(()=>[...document.querySelectorAll('#box img.portrait')].every(i=>i.complete),null,{timeout:12000}).catch(()=>{})
  const widths=await imgs.evaluateAll(list=>list.map(i=>i.getBoundingClientRect().width>0?i.naturalWidth:0))
  log(name,'photo widths',widths);await layout(name);assert.ok(widths.every(n=>n>0))
 })
 await p.keyboard.press('Escape')
 }
 await check('map navigation',async()=>{await click('Map');assert.equal(await p.locator('.geo button').count(),10)})
 for(const i of [0,9])await check('map '+i,async()=>{
  tileResponses.length=0;await p.locator('.geo button').nth(i).click()
  const frame=p.locator('#place iframe')
  await frame.scrollIntoViewIfNeeded()
  log('point',await p.locator('#place h2').innerText(),await frame.getAttribute('src'))
  assert.match(await p.locator('#place h2').innerText(),i?/Orchard Mess/:/Marudham Farm/)
  const body=p.frameLocator('#place iframe').locator('body')
  await body.waitFor({state:'attached',timeout:16000})
  await p.waitForTimeout(5000)
  const info=await body.evaluate(b=>[b.innerText.slice(0,110),b.querySelectorAll('canvas').length,[...b.querySelectorAll('img')].filter(e=>e.naturalWidth>=200).length])
  const png=await frame.screenshot()
  const colors=await p.evaluate(async data=>{
    const img=new Image();img.src='data:image/png;base64,'+data;await img.decode()
    const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0)
    const pixels=ctx.getImageData(0,0,img.width,img.height).data
    const patches=[]
    for(let x of [.22,.78])for(let y of [.3,.7]){
      const values=new Set()
      for(let i=-45;i<45;i++)for(let j=-45;j<45;j++){
       const at=4*((Math.floor(img.height*y)+i)*img.width+Math.floor(img.width*x)+j)
       values.add(pixels[at]*65536+pixels[at+1]*256+pixels[at+2])
      }
      patches.push(values.size)
    }
    return patches
  },png.toString('base64'))
  log('map body',JSON.stringify(info),'colors',colors,'tiles',tileResponses.length,JSON.stringify(tileResponses.slice(0,2)))
  await layout('map'+i)
  assert.ok(colors.filter(n=>n>5).length>=2 && (info[2]>0||tileResponses.some(t=>t[0]===200)))
 })
 await check('listing',async()=>{
  await p.locator('#role').click();await click('List crop')
  assert.equal(await p.locator('.crop-tool').count(),2);assert.equal(await p.getByText('Example order',{exact:true}).count(),0)
  assert.equal(await p.getByText('Example order',{exact:true}).count(),0)
  await p.locator('[name=qty]').fill('321')
 })
 await check('inline crop planner',async()=>{
  await p.locator('.crop-tool summary').first().click()
  await click('Compare crops')
  assert.match(await p.locator('#advice').innerText(),/Synthetic training data/)
  await layout('planner')
  await p.locator('#growForm [name=ph]').fill('15');await click('Compare crops')
  assert.match(await p.locator('#advice').innerText(),/Check the area/)
 })
 await check('inline price lab',async()=>{
  await p.locator('.crop-tool summary').last().click()
  await click('Compare terms')
  const out=p.locator('#estimate')
  log('price',await out.innerText());assert.match(await out.innerText(),/14000\.00/)
  await p.locator('#priceForm [name=cap]').fill('25');await click('Compare terms')
  assert.match(await out.innerText(),/No deal/)
  await layout('price')
 })
 await check('market panel',async()=>{
  await p.waitForFunction(()=>document.querySelector('#rates')?.innerText.trim()&&!document.querySelector('#rates').innerText.includes('Checking'),null,{timeout:13000})
  log('market response',(await p.locator('#rates').innerText()).slice(0,200))
 })
 await check('draft and storage',async()=>{
  assert.equal(await p.locator('form[onsubmit="add(event)"] [name=qty]').inputValue(),'321')
  assert.ok(initial===await p.evaluate(()=>localStorage.getItem('farmeasyB21v3')))
  assert.deepEqual(errors,[])
 })
 await p.close()
 }
 }finally{await browser.close()}
 assert.deepEqual(failures,[])
}
