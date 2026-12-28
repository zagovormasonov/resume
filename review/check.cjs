const {chromium}=require('playwright-core')
;(async()=>{
const server=require('node:http').createServer((req,res)=>{
 if(!/^\/output\/pdf\/Novoseltsev-(RU|EN)\.pdf$/.test(req.url))return res.writeHead(404).end()
 res.setHeader('Content-Type','application/pdf')
 res.end(require('node:fs').readFileSync('.'+req.url))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const url='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch({channel:'chrome',headless:true,downloadsPath:require('node:path').resolve('review/downloads')})
try {
for(const [width,country] of [[1366,'RU'],[390,'US'],[320,'RU'],[768,'RU']]){
 const page=await browser.newPage({acceptDownloads:true,viewport:{width,height:980},locale:country==='RU'?'en-US':'ru-RU'})
 await page.route(url+'/**',route=>{
 const path=new URL(route.request().url()).pathname
 if(path.endsWith('.pdf'))return route.continue()
 return path==='/api/region'?route.fulfill({json:{country}}):route.fulfill({path:path==='/'?'index.html':path.slice(1)})
 })
 await page.goto(url+'/')
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForTimeout(200)
 console.log(width,await page.evaluate(()=>[document.documentElement.lang,document.body.scrollWidth,document.querySelector('h1').offsetHeight]))
 const skills=await page.locator('#skills').innerText()
 if(await page.locator('h1').innerText()!=='AI Developer.'||!(await page.title()).endsWith(' — AI Developer'))throw Error('Role')
 const order=await page.locator('.grid article h3').allInnerTexts()
 if(order.join('|')!==(country==='RU'?'СБИС|idenself|Литегра':'SBIS|idenself|Litegra'))throw Error(order.join(', '))
 const idenself=await page.locator('article:has(.violet)').innerText()
 if(!idenself.includes('2024 — 2026')||!idenself.includes(country==='RU'?'Параллельно с основной работой':'side project alongside my main job'))throw Error(idenself)
 const design=await page.locator('.litegra').innerText()
 if(!['2021 — 2023','UI/UX',country==='RU'?'Литегра':'Litegra',country==='RU'?'По запросу':'On request'].every(term=>design.includes(term)))throw Error(design)
 if(!['System Design',...(country==='RU'?['безопасности','масштабировать']:['security','scale'])].every(term=>skills.includes(term)))throw Error('System Design text')
 if(!skills.includes(country==='RU'?'лично проверял код':'personally reviewed AI-generated code'))throw Error('QA text')
 const dates=await page.locator('.blue + .meta small').innerText()
 const projects=await page.locator('.projects:visible').innerText()
 const work=await page.locator('.work-info').innerText()
 if(!['UTC+4','B1',...(country==='RU'?['удалённую','международным','Ижевск']:['remote','international','Izhevsk'])].every(t=>work.includes(t)))throw Error(work)
 if(!projects.includes(country==='RU'?'2 000 счетов за 10 минут':'2,000 invoices in 10 minutes'))throw Error(projects)
 if(!['FTP','API','Yandex DataLens',country==='RU'?'По запросу':'On request'].every(term=>projects.includes(term)))throw Error(projects)
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('overflow')
 if(dates!==(country==='RU'?'2025 — сентябрь 2026':'2025 — September 2026')) throw Error(dates)
 if(!await page.locator('.portrait').evaluate(img=>img.naturalWidth>0)) throw Error('portrait')
 if(!['Node.js','Svelte','Python','Codex','Claude Code'].every(item=>skills.includes(item)))throw Error('skills')
 await page.screenshot({path:'review/test'+width+'.png',fullPage:true,animations:'disabled'})
 if(width===320)await page.emulateMedia({reducedMotion:'reduce'})
 for(const id of ['experience','skills','contact','top']){
   const ok=await page.evaluate(id=>{
     document.getElementById(id).scrollIntoView({behavior:'instant'})
     const header=document.querySelector('header').getBoundingClientRect()
     if(id==='top')return scrollY===0
     return scrollY>0 && header.top===0 && document.querySelector('#'+id+' h2').getBoundingClientRect().top>=header.bottom
   },id)
   if(!ok)throw Error('sticky header: '+id)
   if(id==='skills'){
     await page.locator('#skills ul').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
     await page.waitForTimeout(100)
     const active=await page.locator('#skills li svg').evaluateAll(icons=>icons.filter(svg=>svg.getAnimations({subtree:true}).length).length)
     if(active!==(width===320?0:5))throw Error('Animated skill icons: '+active)
     await page.locator('#skills').screenshot({path:'review/skills'+width+'.png',animations:'disabled'})
   }
 }
 for(const lang of ['ru','en']){
   await page.click('[data-lang='+lang+']')
   const [file]=await Promise.all([page.waitForEvent('download',{timeout:5000}),page.locator('.resume:visible').click()])
   const name='Novoseltsev-'+lang.toUpperCase()+'.pdf'
   const fs=require('node:fs')
   if(file.suggestedFilename()!==name||!fs.readFileSync(await file.path()).equals(fs.readFileSync('output/pdf/'+name)))throw Error(name)
 }
 await page.reload()
 if(await page.locator('html').getAttribute('lang')!=='en')throw Error('locale')
}
}finally{await browser.close();server.close()}
})()


