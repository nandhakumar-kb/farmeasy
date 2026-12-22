import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
for(const width of [1366,360]){
 const p=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:width>400?.65:1})
 await p.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
 await p.waitForTimeout(1200)
 for(const sel of ['.network','.market','.produce','dialog']){
 if(sel==='dialog')await p.locator('.count').first().click()
 await p.waitForTimeout(420)
 console.log('UI'+width+' '+(await p.locator(sel).screenshot({type:'jpeg',quality:68,timeout:5000})).toString('base64'))
 }
}
}finally{await browser.close()}