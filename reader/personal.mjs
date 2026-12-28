import {readFileSync, writeFileSync, renameSync, lstatSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {resolve} from 'node:path'
import Papa from 'papaparse'

const schema = {
  ID: /^P\d{4,}$/,
  PersonalReadStatus: /^(Unread|Skimmed|Read|Deep Read)$/,
  Favorite: /^(Yes|No)$/,
  PersonalPriority: /^(Unset|High|Medium|Low)$/,
  ToRead: /^(Yes|No)$/,
  ToReproduce: /^(Yes|No)$/
}
const columns=Object.keys(schema)
const valid = row => columns.every(k=>typeof row[k]==='string' && schema[k].test(row[k]))
function csv(file){
  const parsed=Papa.parse(readFileSync(file,'utf8').replace(/\r\n?/g,'\n'),{header:true,skipEmptyLines:'greedy'})
  if(parsed.errors.length) throw Error('Invalid CSV')
  return parsed
}
function load(file){
  if(!lstatSync(file,{throwIfNoEntry:false})) return []
  if(!lstatSync(file).isFile()) throw Error('Expected a regular file')
  const {data,meta}=csv(file)
  if(meta.fields.join(',')!==columns.join(',') || !data.every(valid) || new Set(data.map(r=>r.ID)).size!==data.length)
    throw Error('Invalid personal records')
  return data
}

// Accept a single validated change. Re-read before each atomic replacement
// so edits from separate tabs to different fields cannot clobber one another.
export async function personal(req,res,root,home){
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  const send=(status,value)=>{res.statusCode=status;res.end(JSON.stringify(value))}
  const file=resolve(root,'personal-reading.csv')
  try{
    if(req.method==='GET')return send(200,load(file))
    if(req.method!=='POST'||req.headers.origin!==home||req.headers['content-type']!=='application/json')return send(403,'Local reader only')
    let body=''
    for await(const chunk of req){
      body+=chunk
      if(body.length>512)return send(413,'Too large')
    }
    let change
    try{change=JSON.parse(body)}catch{return send(400,'Invalid JSON')}
    const {ID,key,value}=change||{}
    if(typeof ID!=='string'||!schema.ID.test(ID)||!columns.slice(1).includes(key)||
      typeof value!=='string'||!schema[key].test(value)) return send(400,'Invalid selection')
    if(!csv(resolve(root,'index.csv')).data.some(row=>row.ID===ID)) return send(404,'Unknown paper')
    const rows=load(file)
    let row=rows.find(r=>r.ID===ID)
    if(!row){
      row={ID,PersonalReadStatus:'Unread',Favorite:'No',PersonalPriority:'Unset',ToRead:'No',ToReproduce:'No'}
      rows.push(row)
    }
    row[key]=value
    const temp=file+'.'+randomUUID()+'.tmp'
    writeFileSync(temp,'\uFEFF'+Papa.unparse(rows,{columns})+'\r\n',{flag:'wx'})
    renameSync(temp,file)
    send(200,rows)
  }catch{send(500,'Check personal-reading.csv format, permissions and Excel locks.')}
}
