import {chromium} from 'playwright'
const browser=await chromium.launch()
const base='https://nutriguardai.vercel.app'
const page=await browser.newPage({viewport:{width:1366,height:900},deviceScaleFactor:.4})
const routes=['/products']
for(const route of routes){
 try{
 await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:15000})
 await page.locator('h1,h2').first().waitFor({timeout:5000}).catch(()=>{})
 await page.waitForTimeout(1400)
 if(route==='/products'){const href=await page.locator('a[href^="/product/"]').first().getAttribute('href',{timeout:30000});if(href)routes.push(href)}
 console.log('PAGE',route,await page.title(),await page.locator('h1,h2,h3').allTextContents())
 const buffer=await page.screenshot({type:'jpeg',quality:52,fullPage:route!=="/products"})
 console.log('REF'+routes.indexOf(route)+' '+buffer.toString('base64'))
 }catch(e){console.log('PAGE',route,e.message)}
}
await page.setViewportSize({width:390,height:844})
for(const route of ['/','/products','/scan','/about','/how-it-works','/faqs',routes[1]].filter(Boolean)){
 await page.goto(base+route,{waitUntil:'domcontentloaded'})
 await page.waitForTimeout(1800)
 console.log('MOB'+route+' '+(await page.screenshot({type:'jpeg',quality:60})).toString('base64'))
}
await browser.close()