import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
for(const width of [1366,360]){
const page=await browser.newPage({viewport:{width,height:880}})
await page.goto('https://farmeasynow.vercel.app/',{waitUntil:'domcontentloaded'})
for(let i=0;i<4;i++){
await page.waitForTimeout(800)
console.log('BAR'+width+' '+(await page.locator('.rolebar .tools').screenshot({type:'jpeg',quality:82})).toString('base64'))
const colors=await page.locator('.slider').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n,'::before').backgroundImage))
if(colors.length!==2||colors[0]!==colors[1]||!colors[0].includes(i<2?'250, 99, 103':'36, 199, 121'))throw Error(colors.join(' '))
if(i<3)await page.locator(i===1?'#role':'#language').click()
}
await page.close()
}
}finally{await browser.close()}