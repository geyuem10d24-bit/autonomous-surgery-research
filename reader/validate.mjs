// Uses Node built-ins only, so it also runs before the reader dependencies are installed.
import {readFile,access,readdir} from 'node:fs/promises'
import {resolve,dirname,relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import {catalog,tables} from './catalog.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFile(resolve(root,path),'utf8')
const documents=await catalog(root)
const errors=[], ids=new Map(), records=[]
function check(ok,message){if(!ok)errors.push(message)}
function parse(raw,path){
  const rows=[[]]
  let cell='',quoted=false
  const text=raw.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
  for(let i=0;i<text.length;i++){
    const c=text[i]
    if(quoted){
      if(c!=='"')cell+=c
      else if(text[i+1]==='"'){cell+='"';i++}
      else quoted=false
    }
    else if(c==='"'&&!cell)quoted=true
    else if(c===','||c==='\n'){rows.at(-1).push(cell);cell='';if(c==='\n')rows.push([])}
    else cell+=c
  }
  check(!quoted,path+' has an unclosed quote')
  if(cell||rows.at(-1).length)rows.at(-1).push(cell)
  const [keys,...data]=rows.filter(row=>row.some(value=>value.trim()))
  return {keys,data:data.map(row=>{
    check(row.length===keys.length,path+' '+row[0]+' has '+row.length+' fields instead of '+keys.length)
    return Object.fromEntries(keys.map((key,n)=>[key,row[n]??'']))
  })}
}
const schemas=[
 'CompanyID,CompanyName,Aliases,Country,CompanyType,ResearchFocus,Website,WatchStatus,FirstDiscovered,LastChecked,SourceURL,RelatedPaperIDs',
 'ProductID,CompanyID,ProductName,ProductType,Technology,Application,CurrentVersion,EvidenceStage,LastChecked,SourceURL,RelatedPaperIDs',
 'EventID,EventDate,FirstPublic,Discovered,CompanyID,ProductID,EventType,Milestone,Version,Change,EvidenceType,Corroboration,Basis,SourceURL,IndependentURL,RelatedPaperIDs,CandidateIDs,InnovationLabel,SessionID',
 'CandidateID,Title,DOI,ArxivID,FirstPublished,Discovered,LastChecked,Topic,Innovation,EvidenceLevel,SourceURL,Priority,Status,Reason,PaperID,SessionID,NextAction,DuplicateOf',
 'WatchID,TargetID,WaitingFor,SourceURL,LastChecked,NextCheck,Status,Finding,SessionID',
 'SessionID,Date,ReportPath,TriggerIDs,ChangeType,Status,PreviousConclusion,Revision,Coverage,NextAction'
]
for(const [i,path] of [...tables,'index.csv'].entries()){
  const raw=await read(path)
  check(raw.charCodeAt(0)===65279,path+' missing BOM')
  const {keys,data}=parse(raw,path)
  check(i===6?keys.length===37:keys.join(',')===schemas[i],path+' header mismatch')
  for(const row of data){
    const id=row[keys[0]]
    if(i!==5){
      check(new RegExp('^'+'CREKW_P'[i]+'[0-9]{4,}$').test(id)&&!ids.has(id),path+' invalid or duplicate '+id)
      ids.set(id,path)
    }
    if(i===6)check(new RegExp('^papers/[0-9]{4}/'+id+'[.]md$').test(row.NotePath),id+' path mismatch')
    if(i===5)check(documents.includes(row.ReportPath)&&['Current','Stale'].includes(row.Status),id+' invalid report or status')
    if(i===3&&row.Status==='Indexed')check(/^P\d{4,}$/.test(row.PaperID),id+' missing paper')
    records.push({id,row})
  }
}
for(const path of documents){
  const gap=path.match(/^reports\/research-gaps\/(G\d{4,})\.md$/)
  if(gap)ids.set(gap[1],path)
}
const links=['AGENTS.md','README.md','logs/search-history.md',...documents.filter(p=>p.endsWith('.md'))]
for(const name of ['analysis','industry','tracking','reading','review','search'])links.push('workflows/'+name+'.md')
for(const {id,row} of records){
  if(row.NotePath)links.push(row.NotePath)
  for(const key of ['CompanyID','ProductID','PaperID','RelatedPaperIDs','CandidateIDs','TargetID','DuplicateOf','TriggerIDs']){
    const value=row[key]
    if(!value||['Not Applicable','Unavailable','Not Reported'].includes(value))continue
    for(const ref of value.split('; '))check(ids.has(ref),id+' unknown '+key+' '+ref)
  }
}

// Notes must follow the template, agree with their index row and be named in a checkpoint.
const lines=raw=>raw.replace(/<!--[\s\S]*?-->/g,'').split(/\r?\n/)
const headings=raw=>lines(raw).filter(line=>line.startsWith('## ')).join('\n')
const template=await read('templates/paper.md')
const placeholders=template.match(/\{[^{}\n]+\}/g)||[]
const history=await read('logs/search-history.md')
const index=records.filter(({row})=>row.NotePath)
const fields={
  ID:'Paper ID',Year:'Publication year',Venue:'Venue',VenueType:'Venue type',PaperType:'Publication type',
  PublicationStatus:'Publication status',DOI:'DOI',ArxivID:'arXiv ID',PaperURL:'Paper URL',Organizations:'Author affiliations',
  ScopeTier:'Scope tier',Topic:'Research topic',Priority:'Priority',Access:'Access level',Verification:'Verification status',
  Reproducibility:'Reproducibility',Added:'Added',LastReviewed:'Last reviewed',Updated:'Last updated'
}
const labels={
  Access:['Full Text','Partial Text','Abstract Only'],Verification:['Verified','Partially Verified','Unverified'],Priority:['S','A','B','C'],
  PaperType:['Method','System','Survey','Systematic Review','Dataset','Benchmark','Experimental Study','Position Paper','Technical Report']
}
for(const item of await readdir(resolve(root,'papers'),{recursive:true})){
  const path='papers/'+item.replaceAll('\\','/')
  if(path.endsWith('.md'))check(index.some(({row})=>row.NotePath===path),path+' has no index row')
}
for(const key of ['DOI','ArxivID']){
  const seen=new Map()
  for(const {id,row} of index){
    const value=row[key]?.toLowerCase().replace(/v\d+$/,'')
    if(!value||['not applicable','unavailable','not reported'].includes(value))continue
    check(!seen.has(value),id+' repeats '+key+' of '+seen.get(value))
    seen.set(value,id)
  }
}
for(const {id,row} of index){
  for(const [key,allowed] of Object.entries(labels))check(allowed.includes(row[key]),id+' invalid '+key+' '+row[key])
  for(const key of ['Added','LastReviewed','Updated'])check(/^\d{4}-\d\d-\d\d$|^Unavailable$|^Not Applicable$/.test(row[key]),id+' invalid date '+key)
  check(row.Verification==='Unverified'||/^\d{4}-/.test(row.LastReviewed),id+' is '+row.Verification+' without a review date')
  check(new RegExp('\\b'+id+'\\b').test(history),id+' is not named in a checkpoint in logs/search-history.md')
  const raw=await read(row.NotePath).catch(()=>null)
  if(raw===null)continue
  check(headings(raw)===headings(template),id+' headings differ from templates/paper.md')
  for(const mark of ['<!-- BEGIN PERSONAL NOTES -->','<!-- END PERSONAL NOTES -->'])check(raw.split(mark).length===2,id+' personal note markers damaged')
  for(const text of placeholders)check(!raw.includes(text),id+' still contains the placeholder '+text)
  const cells=lines(raw).filter(line=>line.startsWith('|')).map(line=>line.split(/(?<!\\)\|/).slice(1,-1).map(value=>value.trim()))
  const meta=new Map(cells.filter(row=>row.length===2))
  for(const [key,label] of Object.entries(fields)){
    // Reproducibility may add its reason after the rating.
    const value=key==='Reproducibility'?meta.get(label)?.split(' · ')[0]:meta.get(label)
    check(value&&value===row[key],id+' '+label+' in the note is "'+(value||'')+'" but the index has "'+row[key]+'"')
  }
  check(/^\|(?!\s*Anchor\s*\|)(?![-:| ]+$).+\|/m.test(raw.split('## 10. ')[1]?.split('## 11. ')[0]||''),id+' has no evidence rows')
}
for(const path of links.filter(p=>/^(papers|reports|digests|industry)\//.test(p))){
  const text=lines((await read(path).catch(()=>'')).replace(/^```[\s\S]*?^```/gm,''))
  text.forEach((line,n)=>{
    if(line.startsWith('|')&&!text[n-1]?.startsWith('|'))check(/^\|[-:| ]+\|\s*$/.test(text[n+1]||''),path+' table without a header row: '+line.slice(0,60))
  })
}

for(const path of links){
  const raw=await read(path).catch(()=>null)
  if(raw===null){errors.push(path+' is missing');continue}
  for(const [,url] of raw.matchAll(/\]\(([^)\s]+)\)/g)){
    if(/^(?:https?:|#|mailto:)/i.test(url))continue
    const target=resolve(root,dirname(path),decodeURIComponent(url.split('#')[0]))
    if(relative(root,target).startsWith('..'))errors.push(path+' outside project '+url)
    else await access(target).catch(()=>errors.push(path+' missing '+url))
  }
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
else console.log('Checked 7 CSV files, '+ids.size+' IDs and local links in '+links.length+' documents, including '+index.length+' notes checked against the template and index.')
