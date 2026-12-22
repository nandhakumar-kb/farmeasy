import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
for(const width of [1366,360]){
const page=await browser.newPage({viewport:{width,height:880}})
await page.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
for(let i=0;i<2;i++){
await page.waitForTimeout(800)
console.log('BAR'+width+' '+(await page.locator('.rolebar').screenshot({type:'jpeg',quality:82})).toString('base64'))
if(!i){await page.locator('#language').click();await page.locator('#role').click()}
}
await page.close()
}
}finally{await browser.close()}