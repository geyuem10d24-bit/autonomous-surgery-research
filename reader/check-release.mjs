// Additional checks for the empty public distribution. Never run as a cleanup command.
import {readFile, readdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {tables} from './catalog.mjs'
const base=fileURLToPath(new URL('../',import.meta.url))
const read=p=>readFile(join(base,p),'utf8')
const problems=[]
for(const file of [...tables,'index.csv']){
  if((await read(file)).trim().split(/\r?\n/).length!==1)problems.push(file)
}
for(const folder of ['papers','local-pdfs','digests','industry/profiles','reports/domains','reports/comparisons','reports/research-gaps']){
  for(const item of await readdir(join(base,folder),{recursive:true,withFileTypes:true}))
    if(!item.isDirectory() && item.name!=='.gitkeep')problems.push(folder+'/'+item.name)
}
const allowed=['overview.md','comparison.md','research-gaps.md','research-landscape.md','cross-domain-transfer.md']
for(const item of await readdir(join(base,'reports'),{withFileTypes:true}))
  if(!item.isDirectory()&&!allowed.includes(item.name))problems.push('reports/'+item.name)
for(const name of allowed){
  const body=await read('reports/'+name)
  const rows=body.split(/\r?\n/).filter(line=>line.startsWith('|'))
  if(rows.some((line,i)=>i%2===1&&!/^\|[-:| ]+\|$/.test(line)) || rows.length%2 || /\b[PKGCREW]\d{4,}\b|https?:\/\//.test(body))problems.push(name)
}
if((await read('logs/search-history.md')).split('-->').at(-1).trim())problems.push('search sessions')
if((await readdir(base)).includes('personal-reading.csv'))problems.push('personal-reading.csv')
if(problems.length)throw Error('Review private records before release: '+problems.join(', '))
console.log('Blank library checks passed. Inspect documentation, screenshots and the Git file list separately.')
