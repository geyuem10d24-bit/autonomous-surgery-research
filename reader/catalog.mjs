import {readdir} from 'node:fs/promises'
import {join} from 'node:path'

export const tables = ['industry/companies.csv','industry/products.csv','industry/events.csv','logs/candidates.csv','logs/watchlist.csv','logs/report-changes.csv']
const folders = ['reports','reports/domains','reports/comparisons','reports/research-gaps','industry/profiles']
export async function catalog(root){
  const paths=[]
  async function add(dir){
    for(const item of await readdir(join(root,dir),{withFileTypes:true})){
      if(item.isFile() && /^[a-z0-9_-]+\.md$/i.test(item.name))paths.push(dir+'/'+item.name)
    }
  }
  for(const folder of folders)await add(folder)
  for(const period of ['daily','weekly','monthly']){
    const folder='digests/'+period
    for(const year of await readdir(join(root,folder),{withFileTypes:true})){
      if(year.isDirectory() && /^\d{4}$/.test(year.name))await add(folder+'/'+year.name)
    }
  }
  return [...paths.sort().reverse(),...tables]
}
