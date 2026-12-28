const {chromium}=require('playwright-core')
const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
;(async()=>{
  fs.mkdirSync('output/pdf',{recursive:true})
  const browser=await chromium.launch({channel:'chrome'})
  try {
    for (const lang of ['ru','en']){
      const page=await browser.newPage({locale:lang==='ru'?'ru-RU':'en-US',reducedMotion:'reduce'})
      await page.goto(pathToFileURL('index.html').href)
      await page.click('[data-lang='+lang+']')
      await page.evaluate(()=>{
        const get=s=>document.querySelector(s)
        get('header').after(get('.links'))
        get('.intro').append(get('.work-info'))
        get('header').replaceWith(get('.brand span:lang('+document.documentElement.lang+')'))
        get('h1').textContent='AI Developer / AI Product Manager'
        for(const article of document.querySelectorAll('article')){
          const role=article.querySelector('h4')
          const company=article.querySelector('h3')
          const link=article.querySelector('.violet')
          if(link){
            link.replaceChildren(company)
            role.prepend(link,'  /  ')
          }else role.prepend(company,'  /  ')
        }
      })
      await page.addStyleTag({content:`
        @page{size:A4;margin:14mm 16mm}
        body{width:auto;font-size:14px}
        body>span{display:block;font-size:32px;letter-spacing:-.05em;font-weight:680}
        .hero,.intro{display:block;position:static;min-height:0;padding:0}
        .portrait{top:0;right:0;width:100px;border-radius:16px}
        body{position:relative}
        .links{position:absolute;top:82px;margin:0;gap:22px;font-size:15px;color:#444}
        .links svg,.actions,canvas,.external,.cover:not(a),#contact,ul,.row small{display:none}
        h1{font-size:21px;letter-spacing:-.04em;margin:6px 0 78px;color:#bf4319}
        p,.hero p,article p,#skills p{font-size:15px;line-height:1.42;max-width:none;color:#303030;margin:8px 0 0}
        .work-info{margin-top:6px}
        .hero .work-info p{margin:2px 0 0}
        .projects p+p{margin-top:5px}
        section+section{padding:16px 0 0;margin-top:20px}
        h2{font-size:24px;margin-bottom:12px}
        .grid,.litegra{display:block;margin:0}
        article+article,article.litegra{margin-top:18px}
        .meta{margin:0 0 6px}
        h3,h4,.blue h3{display:inline;font-size:17px;font-weight:640;letter-spacing:-.025em}
        a.cover{display:inline;background:none;padding:0;color:#bf4319}
        small{font-size:13px;color:#444}
      `})
      await page.evaluate(()=>document.fonts.ready)
      await page.pdf({path:'output/pdf/Novoseltsev-'+lang.toUpperCase()+'.pdf',preferCSSPageSize:true,printBackground:true})
      await page.close()
    }
  }finally{await browser.close()}
})()
