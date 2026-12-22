import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
const p=await browser.newPage({viewport:{width:1366,height:900}})
p.on('pageerror',e=>console.log('SOURCE',e.message))
await p.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
await p.getByRole('button',{name:'Tools',exact:true}).click()
await p.getByRole('button',{name:'Price lab',exact:true}).click()
await p.waitForFunction(()=>!document.querySelector('#rates')?.innerText.includes('Checking'),null,{timeout:18000})
for(let i=0;i<6;i++){
 await p.locator('#commodity').selectOption(String(i))
 console.log('SOURCE',i,await p.locator('#rates tbody tr').count(),(await p.locator('#rates').innerText()).slice(0,190).replaceAll('\n',' '))
}
if(await p.locator('#rates button').count()){await p.locator('#rates button').first().click();console.log('SOURCE',(await p.locator('#estimate').innerText()).replaceAll('\n',' '))}
}finally{await browser.close()}