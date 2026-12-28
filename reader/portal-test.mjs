import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {url,examples,demo} from './fixtures.mjs'
await mkdir('../tmp',{recursive:true})
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(6000)
  await page.route('**/personal',r=>r.fulfill({json:[]}))
  const heading=name=>page.getByRole('heading',{name,exact:true}).first().waitFor()
  await page.goto(url)
  await heading('Research home')
  const guide=await browser.newPage()
  await guide.goto(url+'guide.html')
  assert(await guide.evaluate(()=>document.images.length>0 && [...document.images].every(i=>i.naturalWidth>0)))
  await guide.close()
  if(process.env.CHECK_EMPTY==='1'){
    assert.equal(await page.locator('#papers a').count(),0)
    assert.deepEqual(await page.locator('.stats b').allTextContents(),['0','0','0'])
    await page.screenshot({path:'../tmp/home.png'})
  }
  await page.getByText('Domains & evolution',{exact:true}).click()
  await heading('Research domains')
  for(const path of ['overview','comparison','cross-domain-transfer','research-gaps']){
    const file='reports/'+path+'.md'
    const response=await page.request.get(url+file)
    assert(response.ok())
    const title=(await response.text()).match(/^# (.+)$/m)[1].trim()
    await page.locator('article a[href="#'+file+'"]').first().click()
    await heading(title)
    await page.selectOption('#workspace','domains')
    await heading('Research domains')
  }
  for(const [key,name] of Object.entries({industry:'Industry intelligence',tracking:'Discovery queue',mine:'Personal reading',briefs:'Brief archive',library:'Paper library'})){
    await page.selectOption('#workspace',key)
    await heading(name)
  }
  await examples(page)
  const path='digests/weekly/2099/2099-W01.md'
  await page.route('**/catalog',async r=>{const response=await r.fetch();await r.fulfill({json:[path,...await response.json()]})})
  await page.route('**/'+path,r=>r.fulfill({body:'# Preview only\n\n[Open note](../../../'+demo.NotePath+')'}))
  await page.route('**/industry/events.csv',r=>r.fulfill({body:'EventID,Milestone,EventDate,Change,Corroboration\nE9999,Test,2099-01-01,Preview,Unavailable'}))
  await page.reload()
  await page.locator('article a[href="#'+demo.ID+'"]').click()
  await page.locator('.mermaid svg').first().waitFor()
  await page.screenshot({path:'../tmp/demo.png'})
  await page.setViewportSize({width:390,height:844})
  await page.selectOption('#workspace','home')
  await heading('Research home')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.selectOption('#workspace','industry')
  await page.locator('a[href="#industry/events.csv"]').click()
  await heading('Events')
  assert.equal((await page.request.get(url+'logs/search-history.md')).status(),404)
  await page.locator('article summary').filter({hasText:'E9999'}).waitFor()
  await page.locator('article input').fill('missing')
  await page.getByText('No matching records.').waitFor()
  await page.selectOption('#workspace','briefs')
  await page.locator('a[href="#'+path+'"]').click()
  await heading('Preview only')
  assert.equal(await page.getByText('Open note').getAttribute('href'),'#'+demo.ID)
  assert.deepEqual(errors,[])
  console.log('Portal navigation, dynamic titles, registers, filters, mobile, archive and links OK')
}finally{await browser.close()}
