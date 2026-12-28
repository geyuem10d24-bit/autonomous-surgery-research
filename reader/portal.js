// Read-only research views. Paper routes and personal controls remain in reader.js.
let catalog=[], changes=new Map()
const views={home:'Research home',library:'Paper library',verified:'Verified notes',briefs:'Brief archive',domains:'Research domains',industry:'Industry intelligence',tracking:'Discovery queue',mine:'Personal reading'}
const register={
 'companies':['CompanyName','Country','ResearchFocus','WatchStatus'],
 'products':['ProductName','CompanyID','Technology','CurrentVersion'],
 'events':['EventDate','Milestone','Change','Corroboration'],
 'candidates':['Title','Status','Priority','NextAction'],
 'watchlist':['TargetID','WaitingFor','NextCheck','Status'],
 'report-changes':['ReportPath','ChangeType','Status','Revision']
}
const titleOf=path=>path.split('/').pop().split('.')[0].replace(/-/g,' ').replace(/^./,c=>c.toUpperCase())
function jump(label,id,caption){
  const a=el('a','')
  a.href='#'+id
  a.className='jump'
  if(caption)a.append(el('small',caption))
  a.append(el('span',label))
  return a
}
function group(label,items,empty='No records yet.'){
  article.append(el('h2',label))
  const list=el('div','')
  list.className='jumpList'
  list.append(...(items.length?items:[el('small',empty)]))
  article.append(list)
}
const reportLink=path=>jump(titleOf(path),path,changes.get(path)==='Stale'?'Review pending':path.split('/').at(-2))
const paperLink=p=>jump(p.Title,p.ID,[p.ID,p.Year,p.Verification].join(' · '))
function rowsOf(raw){
  const data=Papa.parse(raw,{header:true,skipEmptyLines:'greedy'})
  if(data.errors.length)throw Error('Invalid register. Check CSV headers and row lengths.')
  return data.data
}
async function loadCatalog(){
  const next=JSON.parse(await read('/catalog'))
  const history=rowsOf(await read('/logs/report-changes.csv'))
  changes=new Map(history.map(r=>[r.ReportPath,r.Status]))
  catalog=next
}
function showRegister(path,raw){
  const rows=rowsOf(raw)
  const fields=register[path.split('/').pop().split('.')[0]]
  article.append(el('h1',titleOf(path)))
  const query=el('input','')
  query.type='search'
  query.placeholder='Filter by name, ID or status…'
  query.setAttribute('aria-label','Filter register')
  const count=el('small',''),list=el('div',''),more=el('button','Show more')
  let limit=40
  function draw(){
    const matches=rows.filter(row=>Object.values(row).join(' ').toLowerCase().includes(query.value.trim().toLowerCase()))
    count.textContent=matches.length+' / '+rows.length+' records'
    list.replaceChildren()
    if(!matches.length)list.append(el('p',rows.length?'No matching records.':'No entries recorded yet.'))
    for(const row of matches.slice(0,limit)){
      const detail=el('details','')
      detail.append(el('summary',[Object.values(row)[0],...fields.map(f=>row[f])].join(' · ')))
      for(const [key,value] of Object.entries(row)){
        const line=el('div','')
        line.append(el('strong',key+'  '))
        if(/^https?:\/\//i.test(value)){
          const link=el('a',value)
          link.href=value
          link.target='_blank'
          link.rel='noopener noreferrer'
          line.append(link)
        }else if(catalog.includes(value))line.append(jump(value,value))
        else for(const part of value.split(/(P\d{4,})/)){
          const p=papers.find(item=>item.ID===part)
          line.append(p?jump(part,part):part)
        }
        detail.append(line)
      }
      list.append(detail)
    }
    more.hidden=matches.length<=limit
  }
  query.oninput=()=>{limit=40;draw()}
  more.onclick=()=>{limit+=40;draw()}
  article.append(query,count,list,more)
  draw()
}
function showDirectory(id){
  article.append(el('h1',views[id]||'Page unavailable'))
  const files=prefix=>catalog.filter(p=>p.startsWith(prefix))
  const latest=['daily','weekly','monthly'].map(period=>files('digests/'+period+'/')[0]).filter(Boolean)
  if(id==='verified')group('Papers with checked notes',papers.filter(p=>p.Verification==='Verified').map(paperLink))
  else if(id==='home'){
    const stats=el('div','')
    stats.className='stats'
    for(const [value,label,route] of [[papers.length,'Papers','library'],[papers.filter(p=>p.Verification==='Verified').length,'Verified notes','verified'],[files('digests/').length,'Briefs','briefs']]){
      const link=jump(label,route)
      link.prepend(el('b',value))
      stats.append(link)
    }
    article.append(stats)
    group('Latest highlights',latest.map(reportLink),'No briefs yet. Run a daily or weekly update to publish the first edition.')
    group('Explore',[jump('Domains & evolution','domains'),jump('Compare methods','reports/comparison.md'),jump('Research opportunities','reports/research-gaps.md'),jump('Industry intelligence','industry'),jump('Discovery queue','tracking'),jump('Personal reading','mine')])
    group('Recent papers',[...papers].sort((a,b)=>b.Added.localeCompare(a.Added)||b.ID.localeCompare(a.ID)).slice(0,5).map(paperLink))
  }else if(id==='library')group('All papers',papers.map(paperLink))
  else if(id==='mine'){
    if(!available){article.append(el('p','Personal records unavailable.'));return}
    for(const [key,label] of [['Favorite','Favorites'],['ToRead','To read'],['ToReproduce','To reproduce']])group(label,papers.filter(p=>mine(p)[key]==='Yes').map(paperLink))
    group('Reading history',papers.filter(p=>mine(p).PersonalReadStatus!=='Unread').map(p=>jump(p.Title,p.ID,mine(p).PersonalReadStatus)))
  }else if(id==='briefs'){
    for(const period of ['Daily','Weekly','Monthly'])group(period,files('digests/'+period.toLowerCase()+'/').map(reportLink))
  }else if(id==='domains'){
    group('Synthesis',files('reports/').filter(p=>p.split('/').length===2).map(reportLink))
    for(const [dir,label] of [['domains','Domains & technology evolution'],['comparisons','Topic comparisons'],['research-gaps','Research opportunities']])group(label,files('reports/'+dir+'/').map(reportLink),'No topic reports yet. Run a local analysis for a selected topic.')
  }else if(id==='industry'){
    group('Registers',files('industry/').filter(p=>p.endsWith('.csv')).map(reportLink))
    group('Company profiles',files('industry/profiles/').map(reportLink))
  }else if(id==='tracking')group('Registers',files('logs/').map(reportLink))
  else article.append(jump('Research home','home'))
}
