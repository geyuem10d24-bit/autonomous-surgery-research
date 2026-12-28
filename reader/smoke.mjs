// Run against a running local server. Tests only mock additional papers in this browser.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {writeFile, mkdtemp, mkdir, unlink, rmdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Readable} from 'node:stream'
import {personal} from './personal.mjs'
import {examples,demo,other,url} from './fixtures.mjs'
await mkdir('../tmp',{recursive:true})
const browser=await chromium.launch({channel:'msedge',headless:true})
const sandbox=await mkdtemp(join(tmpdir(),'reader-'))
try{
  const page=await browser.newPage({viewport:{width:1500,height:1020}})
  // Exercise the real CSV handler without touching the user's reading state.
  await writeFile(join(sandbox,'index.csv'),await examples(page))
  await page.route('**/personal',async route=>{
    const r=route.request()
    const input=Object.assign(Readable.from([r.postData()||'']),{headers:r.headers(),method:r.method()})
    const output={setHeader(){},end(body){this.body=body}}
    await personal(input,output,sandbox,new URL(r.url()).origin)
    await route.fulfill({status:output.statusCode,contentType:'application/json',body:output.body})
  })
  page.setDefaultTimeout(6000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error') console.log(m.text().slice(0,220))})
  const rows=[demo,other]
  const check=async p=>{
    await page.goto(url+'#'+p.ID)
    await page.getByRole('heading',{level:1,name:p.Title,exact:true}).waitFor()
    await page.locator('.mermaid svg').first().waitFor()
    assert.equal(await page.locator('.overview strong').count(),4)
    assert.equal(await page.locator('#toc a').count(),12)
    await page.screenshot({path:'../tmp/'+p.ID+'.png'})
    console.log(p.ID,'OK')
  }
  for (const row of rows.slice(0,3))await check(row)
  await page.locator('#search').fill('Synthetic task')
  assert.equal(await page.locator('#papers a').count(),1)
  await page.locator('#papers a').first().click()
  await page.locator('h1').filter({hasText:'Synthetic task'}).waitFor()
  await page.locator('#clear').click()
  await page.locator('#advanced summary').click()
  await page.selectOption('#filterOrganizations','Example institute')
  await page.selectOption('#filterTechnology','VLA')
  await page.selectOption('#filterInnovationType','Training')
  assert.equal(await page.locator('#papers a').count(),1)
  await page.selectOption('#filterEvaluationEnvironment','Phantom')
  assert.equal(await page.locator('#papers a').count(),0)
  await page.locator('#clear').click()
  await page.locator('#advanced summary').click()
  await page.route('**/personal',route=>route.fulfill({status:500,body:'Simulated lock'}),{times:1})
  await page.click('#Favorite')
  await page.getByText(/Could not save/).waitFor()
  assert.equal(await page.locator('#Favorite').getAttribute('aria-pressed'),'false')
  console.log('Simulated save failure leaves previous state intact')
  for(const [id,value] of [['PersonalReadStatus','Deep Read'],['PersonalPriority','High'],['Favorite'],['ToRead'],['ToReproduce']]){
    const done=page.waitForResponse(r=>r.url().endsWith('/personal')&&r.request().method()==='POST')
    if(value)await page.selectOption('#'+id,value)
    else await page.click('#'+id)
    assert.equal((await done).status(),200)
  }
  await page.reload()
  await page.waitForSelector('#personal:visible')
  assert.equal(await page.inputValue('#PersonalReadStatus'),'Deep Read')
  assert.equal(await page.inputValue('#PersonalPriority'),'High')
  for(const key of ['Favorite','ToRead','ToReproduce','Deep Read']){
    await page.selectOption('#shelf',key)
    assert.equal(await page.locator('#papers a').count(),1)
  }
  await page.selectOption('#shelf','Favorite')
  await page.click('#Favorite')
  await page.waitForSelector('#papers a',{state:'detached'})
  await page.click('#clear')
  console.log('Personal CSV persistence, undo and multi-value filters OK')
  await page.locator('#theme').click()
  await page.locator('.mermaid svg').first().waitFor()
  await page.locator('#toc a').nth(2).click()
  await page.screenshot({path:'../tmp/diagram.png'})
  await page.locator('#toc a').nth(10).click()
  assert(await page.locator('article details').evaluate(d=>d.open))
  await page.setViewportSize({width:390,height:844})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.reload()
  await check(other)
  assert(await page.locator('.katex').count())
  assert.deepEqual(errors,[])
  console.log('Filters, navigation, dark theme, metadata, mobile width, new paper and math OK')
} finally {
  await browser.close()
  for(const file of ['index.csv','personal-reading.csv'])await unlink(join(sandbox,file)).catch(()=>{})
  await rmdir(sandbox)
}



