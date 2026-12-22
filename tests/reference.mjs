import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
const p=await browser.newPage({viewport:{width:1366,height:900}})
p.on('pageerror',e=>console.log('SOURCE',e.message))
await p.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
await p.getByRole('button',{name:'Tools',exact:true}).click()
const click=name=>p.getByRole('button',{name,exact:true}).first().click({timeout:6000})
await click('Crop planner');await click('Compare crops')
console.log('SOURCE', (await p.locator('#advice').innerText()).replaceAll('\n',' ').slice(0,470))
await click('Check weather');await p.waitForFunction(()=>!document.getElementById('weather').textContent.includes('Checking'))
console.log('SOURCE',await p.locator('#weather').innerText())
await click('Tools');await click('Research')
for(let [field,n] of Object.entries({kg:100,farm0:1500,farm1:1800,cost0:1100,cost1:1150,paid0:2200,paid1:2050,waste0:10,waste1:5})){await p.locator('[name='+field+']').fill(String(n))}
await click('Compare observations');console.log('SOURCE',await p.locator('#measured').innerText())
}finally{await browser.close()}