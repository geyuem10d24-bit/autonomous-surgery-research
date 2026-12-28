import {readFile,access} from 'node:fs/promises'
import {resolve,dirname,relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import Papa from 'papaparse'
import {catalog,tables} from './catalog.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFile(resolve(root,path),'utf8')
const documents=await catalog(root)
const errors=[], ids=new Map(), records=[]
function check(ok,message){if(!ok)errors.push(message)}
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
  const parsed=Papa.parse(raw,{header:true,skipEmptyLines:'greedy'})
  for(const error of parsed.errors)errors.push(path+' '+error.message)
  const keys=parsed.meta.fields
  check(i===6?keys.length===37:keys.join(',')===schemas[i],path+' header mismatch')
  for(const row of parsed.data){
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
for(const path of links){
  const raw=await read(path)
  for(const [,url] of raw.matchAll(/\]\(([^)\s]+)\)/g)){
    if(/^(?:https?:|#|mailto:)/i.test(url))continue
    const target=resolve(root,dirname(path),decodeURIComponent(url.split('#')[0]))
    if(relative(root,target).startsWith('..'))errors.push(path+' outside project '+url)
    else await access(target).catch(()=>errors.push(path+' missing '+url))
  }
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
else console.log('Checked 7 CSV files, '+ids.size+' IDs and local links in '+links.length+' documents.')
