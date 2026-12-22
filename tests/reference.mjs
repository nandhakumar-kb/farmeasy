import {chromium} from 'playwright'
const browser=await chromium.launch()
try {
const p=await browser.newPage({deviceScaleFactor:.58})
await p.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
await p.locator('header #role').waitFor({timeout:8000})
await p.evaluate(()=>document.fonts.ready)
for(const width of [1366,360,1291,851,768,390,320,1500]){
await p.setViewportSize({width,height:880})
for(let i=0;i<4;i++){
const check=await p.evaluate(()=>{
 const bar=document.querySelector('.bar'),r=bar.getBoundingClientRect()
 const items=Array.from(bar.children).filter(x=>x.offsetWidth)
 return [document.documentElement.scrollWidth,Math.round(Math.max(...items.map(x=>x.getBoundingClientRect().right))),Math.round(r.height),getComputedStyle(document.documentElement).getPropertyValue('--accent')]
})
console.log('LAYOUT',width,i,...check)
if((width===1366||width===360)&&(i===0||i===2)){
await p.waitForTimeout(620)
console.log('UI'+width+' '+(await p.screenshot({type:'jpeg',quality:64})).toString('base64'))
}
await p.locator(i%2?'#role':'#language').click()
}
}
}finally{await browser.close()}