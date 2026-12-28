const $ = selector => document.querySelector(selector)
const article = $('article')
const root = document.documentElement
const md = markdownit({html:false})
// Permit the template's line breaks without enabling embedded HTML from notes.
md.inline.ruler.before('text','linebreak',(state,silent)=>{
  const tag = state.src.slice(state.pos,state.pos+6).match(/^<br\s*\/?>/i)
  if(!tag) return false
  if(!silent) state.push('hardbreak','br',0)
  state.pos+=tag[0].length
  return true
})
md.renderer.rules.image = (tokens,index) => md.utils.escapeHtml(tokens[index].content)
let papers=[], selected, generation=0, headings=[]
root.dataset.theme=localStorage.theme || 'light'
function textSize(){
  root.style.setProperty('--reading-size',localStorage.large==='1'?'20px':'17px')
}
textSize()
function el(tag,text){
  const node=document.createElement(tag)
  node.textContent=text
  return node
}
async function read(path){
  const r=await fetch(path)
  if(!r.ok) throw Error('Cannot open '+path+'. Check the index and file path.')
  return r.text()
}
const facets={
  PersonalPriority:'My priority',Organizations:'Organization',OrganizationTypes:'Organization type',
  PaperType:'Paper type',Venue:'Venue',VenueType:'Venue type',ScopeTier:'Scope',
  Application:'Application',Technology:'Technology',Problem:'Problem',ResourceType:'Resource',
  InnovationType:'Innovation',EvaluationEnvironment:'Environment'
}
const defaults={PersonalReadStatus:'Unread',PersonalPriority:'Unset'}
let records=new Map(), available=false, saving=false
const mine=p=>records.get(p.ID)||defaults
const terms=(p,key)=>key==='PersonalPriority'?[mine(p).PersonalPriority]:(p[key]||'').split(';').map(s=>s.trim()).filter(Boolean)
function setupFilters(){
  for(const [key,label] of Object.entries(facets)){
    let select=$('#filter'+key)
    if(!select){
      const field=el('label',label)
      select=el('select','')
      select.id='filter'+key
      select.onchange=filter
      field.append(select)
      $('#facets').append(field)
    }
    const previous=select.value
    const values=key==='PersonalPriority'?['High','Medium','Low','Unset']:[...new Set(papers.flatMap(p=>terms(p,key)))].sort()
    select.replaceChildren(new Option('All',''),...values.map(v=>new Option(v,v)))
    if(values.includes(previous))select.value=previous
  }
}
function displayReading(){
  $('#personal').hidden=!available||!selected
  $('#shelf').disabled=$('#filterPersonalPriority').disabled=!available
  if(!available||!selected)return
  const state=mine(selected)
  for(const control of $('#personal').children){
    control.disabled=saving
    if(control.tagName==='SELECT')control.value=state[control.id]
    else control.setAttribute('aria-pressed',state[control.id]==='Yes')
  }
  $('#Favorite').textContent=state.Favorite==='Yes'?'★ Favorite':'☆ Favorite'
}
async function save(key,value){
  if(!selected||saving||!available)return
  const ID=selected.ID
  saving=true
  $('#saveStatus').textContent='Saving…'
  for(const control of $('#personal').children)control.disabled=true
  try{
    const r=await fetch('/personal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ID,key,value})})
    if(!r.ok)throw Error()
    records=new Map((await r.json()).map(row=>[row.ID,row]))
    $('#saveStatus').textContent='Saved locally · '+ID
  }catch{
    $('#saveStatus').textContent='Could not save '+ID+'. Check the server and close personal-reading.csv in Excel.'
  }finally{saving=false;displayReading();filter()}
}
for(const control of $('#personal').children){
  if(control.tagName==='SELECT')control.onchange=()=>save(control.id,control.value)
  else control.onclick=()=>save(control.id,mine(selected)[control.id]==='Yes'?'No':'Yes')
}
$('#shelf').onchange=filter
$('#clear').onclick=()=>{
  for(const input of document.querySelectorAll('#library select,#search'))input.value=''
  filter()
}
function filter(){
  const shelf=$('#shelf').value
  const active=Object.keys(facets).map(key=>[key,$('#filter'+key).value]).filter(([,value])=>value)
  $('#clear').hidden=![...document.querySelectorAll('#library select,#search')].some(n=>n.value)
  $('#advanced summary').textContent=active.length?'More filters ('+active.length+')':'More filters'
  const hits=papers.filter(p=>(!$('#year').value||p.Year===$('#year').value)
    && (!$('#topic').value||p.Topic===$('#topic').value)
    && (!shelf||mine(p).PersonalReadStatus===shelf||mine(p)[shelf]==='Yes')
    && active.every(([key,value])=>terms(p,key).includes(value))
    && Object.values(p).join(' ').toLowerCase().includes($('#search').value.trim().toLowerCase()))
  $('#count').textContent=hits.length+' / '+papers.length
  $('#papers').replaceChildren()
  for(const p of hits){
    const a=el('a',p.Title)
    a.href='#'+p.ID
    const state=mine(p)
    a.prepend(el('small',[p.ID,p.Year,p.Priority,available&&state.PersonalReadStatus,state.Favorite==='Yes'&&'★'].filter(Boolean).join(' · ')))
    a.classList.toggle('active',selected===p)
    if(selected===p) a.setAttribute('aria-current','page')
    a.onclick=()=>{document.body.classList.remove('open'); if(p===selected) window.scrollTo(0,0)}
    $('#papers').append(a)
  }
  if(!hits.length) $('#papers').textContent='No matching papers.'
}
function track(){
  $('#progress').style.width=100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%'
  const current=headings.filter(h=>h.getBoundingClientRect().top<=120).pop()||headings[0]
  for(const [i,a] of [...$('#toc').children].entries()) a.classList.toggle('active',headings[i]===current)
}
function format(p){
  const overview=selected && article.querySelector('h2 + p + p:has(strong), h2 + p:has(strong)')
  if(overview && overview.querySelectorAll('strong').length>=3){
    const rows=[...overview.children].filter(n=>n.tagName==='STRONG')
    const grid=[]
    for(const row of rows){
      const cell=el('span','')
      while(row.nextSibling && !['BR','STRONG'].includes(row.nextSibling.nodeName)) cell.append(row.nextSibling)
      if(cell.firstChild?.nodeType===3) cell.firstChild.data=cell.firstChild.data.replace(/^\s*·\s*/,'')
      grid.push(row,cell)
    }
    overview.replaceChildren(...grid)
    overview.className='overview'
  }
  for(const a of article.querySelectorAll('a[href]')){
    if(a.classList.contains('jump'))continue
    const u=new URL(a.getAttribute('href'),new URL(p.NotePath,location.href))
    const other=papers.find(item=>'/'+item.NotePath===u.pathname)
    if(u.origin===location.origin && other) a.href='#'+other.ID
    else if(u.origin===location.origin && catalog.includes(u.pathname.slice(1))) a.href='#'+u.pathname.slice(1)
    else if(['http:','https:'].includes(u.protocol)){a.href=u;a.target='_blank';a.rel='noopener noreferrer'}
    else a.removeAttribute('href')
  }
  headings=[...article.querySelectorAll('h2')]
  $('#toc').replaceChildren()
  headings.forEach((h,i)=>{
    h.id=(i+1)+'-section'
    const link=el('a',h.textContent.replace(/^\d+\.\s*/,'').replace(' — Quick Overview',''))
    link.href='#'+p.ID
    link.onclick=e=>{e.preventDefault();h.scrollIntoView()}
    $('#toc').append(link)
    if(/Basic Information/.test(h.textContent)&&h.nextElementSibling?.tagName==='TABLE'){
      const details=document.createElement('details')
      const table=h.nextElementSibling
      details.append(el('summary','Publication, resources and record status'),table)
      h.after(details)
      link.onclick=e=>{e.preventDefault();details.open=true;h.scrollIntoView()}
    }
    if(/Personal Notes/.test(h.textContent)&&!h.nextElementSibling){
      const empty=el('p','No annotations yet.')
      empty.className='empty'
      h.after(empty)
    }
  })
}
async function show(){
  if(!$('#filterPersonalPriority'))return
  const run=++generation
  const id=location.hash.slice(1)||'home'
  selected=papers.find(p=>p.ID===id)
  article.classList.toggle('portal',!selected)
  document.body.classList.remove('open')
  const menu=$('#workspace')
  menu.querySelector('[data-current]')?.remove()
  if(!Object.hasOwn(views,id)){
    const current=new Option(selected?'Paper · '+id:catalog.includes(id)?titleOf(id):'Unavailable',id)
    current.dataset.current='true'
    current.disabled=true
    menu.add(current)
  }
  menu.value=id
  const p=selected
  if(available&&!saving)$('#saveStatus').textContent=''
  displayReading()
  filter()
  $('#info').replaceChildren()
  $('#toc').replaceChildren()
  headings=[]
  if(!p){
    try{
      const known=catalog.includes(id)
      const raw=known?await read('/'+id):''
      if(run!==generation)return
      document.title=(known?titleOf(id):views[id]||'Unavailable')+' · Surgical Intelligence'
      article.replaceChildren()
      if(!known)showDirectory(Object.hasOwn(views,id)?id:'unavailable')
      else if(id.endsWith('.csv'))showRegister(id,raw)
      else {
        article.innerHTML=md.render(raw)
        if(changes.get(id)==='Stale')article.prepend(el('strong','Review pending · This report may be out of date.'))
      }
      format({ID:id,NotePath:known?id:'index.html'})
      await decorate(run)
    }catch(err){if(run===generation)article.textContent=err.message}
    return
  }
  try {
    const raw=await read('/'+p.NotePath)
    if(run!==generation)return
    document.title=p.Title+' · Paper Reader'
    $('#info').append(el('b',p.ID),el('span',p.Year+'  ·  '+p.Venue),el('span',p.FirstAuthor))
    article.innerHTML=md.render(raw.replace(/<!-- (BEGIN|END) PERSONAL NOTES -->/g,''))
    format(p)
    await decorate(run)
  }catch(err){if(run===generation) article.textContent=err.message}
}
async function decorate(run){
    renderMathInElement(article,{throwOnError:false,delimiters:[
      {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}
    ]})
    window.scrollTo(0,0)
    track()
    const dark=root.dataset.theme==='dark'
    mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:'base',fontFamily:'Segoe UI, sans-serif',
      flowchart:{htmlLabels:false,curve:'basis',nodeSpacing:24,rankSpacing:32},
      themeVariables:{primaryColor:dark?'#203754':'#edf5ff',primaryTextColor:dark?'#eef5ff':'#173761',
        primaryBorderColor:'#6394d7',lineColor:dark?'#93aed5':'#6381a8',edgeLabelBackground:dark?'#141c29':'#fff'}})
    let i=0
    for(const block of article.querySelectorAll('pre code.language-mermaid')){
      try{
        const result=await mermaid.render('diagram'+run+'x'+i++,block.textContent)
        if(run!==generation)return
        const chart=el('div','')
        chart.className='mermaid'
        chart.innerHTML=result.svg
        block.parentElement.replaceWith(chart)
      }catch{block.before(el('p','Diagram unavailable. Showing source.'))}
    }
}
for(const [id,name] of Object.entries(views))$('#workspace').add(new Option(name,id))
$('#workspace').onchange=e=>{location.hash=e.target.value}
async function reload(){
  try{
    await loadCatalog()
    const parsed=Papa.parse((await read('/index.csv')).replace(/\r\n?/g,'\n'),{header:true,skipEmptyLines:'greedy'})
    if(parsed.errors.length)throw Error('Check index.csv: '+parsed.errors[0].message)
    papers=parsed.data.filter(p=>/^papers\/\d{4}\/P\d{4,}\.md$/.test(p.NotePath))
    try{
      records=new Map(JSON.parse(await read('/personal')).map(row=>[row.ID,row]))
      available=true
    }catch{
      available=false
      $('#saveStatus').textContent='Reading controls unavailable. Restart the local reader and check personal-reading.csv.'
    }
    setupFilters()
    if(!available)$('#shelf').value=$('#filterPersonalPriority').value=''
    for(const key of ['Year','Topic']){
      const select=$('#'+key.toLowerCase()),previous=select.value
      const values=[...new Set(papers.map(p=>p[key]))].sort()
      if(key==='Year')values.reverse()
      select.replaceChildren(new Option('All '+key.toLowerCase()+'s',''),...values.map(v=>new Option(v,v)))
      if(values.includes(previous))select.value=previous
    }
    await show()
  }catch(err){article.textContent=err.message}
}
for(const id of ['#search','#year','#topic']) $(id).oninput=filter
$('#refresh').onclick=reload
$('#menu').onclick=()=>document.body.classList.toggle('open')
$('#size').onclick=()=>{localStorage.large=localStorage.large==='1'?'0':'1';textSize()}
$('#theme').onclick=async()=>{
  localStorage.theme=root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
  const y=scrollY
  await show()
  scrollTo(0,y)
}
window.onhashchange=show
window.onscroll=track
reload()


