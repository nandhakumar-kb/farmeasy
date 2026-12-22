import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
for(const width of [1366,360]){
const page=await browser.newPage({viewport:{width,height:880},deviceScaleFactor:width===360?1:.68})
await page.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
await page.waitForTimeout(1200)
console.log('UI'+width+' '+(await page.screenshot({type:'jpeg',quality:55})).toString('base64'))
const [popup]=await Promise.all([page.waitForEvent('popup'),page.locator('.scan').click()])
await popup.waitForLoadState('domcontentloaded')
await popup.waitForTimeout(2200)
console.log('DEST',width,popup.url(),(await popup.locator('body').innerText()).slice(0,320).replaceAll('\n',' '))
await popup.close()
await page.close()
}
}finally{await browser.close()}