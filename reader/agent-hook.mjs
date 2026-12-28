// Runs the library rules for coding agents. Called by .claude/settings.json and .codex/hooks.json.
// start: remind the agent of the required reading. step: one paper at a time. stop: no finish with a broken library.
import {readFile,readdir} from 'node:fs/promises'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'

const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFile(join(root,path),'utf8').catch(()=>'')
const block=text=>{console.error(text);process.exitCode=2}
let raw=''
if(!process.stdin.isTTY)for await(const chunk of process.stdin)raw+=chunk
let input={}
try{input=JSON.parse(raw)}catch{}

const event=process.argv[2]
if(event==='start'){
  const last=(await read('logs/search-history.md')).split('-->').at(-1).match(/^### .+/gm)?.at(-1)
  if(['compact','resume'].includes(input.source))console.log('This session was resumed or its context was compacted. Earlier file contents are no longer reliable. Read the files below again before continuing.')
  console.log(`This folder is a research library with a mandatory workflow. Before searching, reading papers or changing files:
1. Read AGENTS.md and config.yaml in full.
2. Choose the mode in the AGENTS.md routing table and read every workflow file it names in full.
3. Read the last session in logs/search-history.md${last?' ('+last.slice(4).trim()+')':''}.
Finish one paper completely (note, index row, checkpoint) before opening the next. Check every number against the original source. The library is validated when you finish.`)
}
if(event==='step'){
  const index=await read('index.csv'), history=await read('logs/search-history.md')
  const files=await readdir(join(root,'papers'),{recursive:true}).catch(()=>[])
  const open=files.map(file=>file.match(/(P\d{4,})\.md$/)?.[1]).filter(id=>id&&!(new RegExp('^"?'+id+'"?,','m').test(index)&&new RegExp('\\b'+id+'\\b').test(history)))
  if(open.length>1)block('Unfinished papers: '+open.join(', ')+'. AGENTS.md requires one paper at a time. Before reading or writing another paper, add the index row and name the paper ID in the logs/search-history.md checkpoint for each of these.')
}
if(event==='stop'){
  const run=spawnSync(process.execPath,[join(root,'reader/validate.mjs')],{encoding:'utf8'})
  if(run.status!==0){
    const errors=(run.stderr||String(run.error||'Validator did not run')).trim().split('\n')
    const list=errors.slice(0,30).join('\n')+(errors.length>30?'\n… and '+(errors.length-30)+' more':'')
    // One automatic retry, then hand the problem to the user instead of looping.
    if(input.stop_hook_active)console.log(JSON.stringify({systemMessage:'The library check still fails. Do not treat this run as complete.\n'+list}))
    else block('node reader/validate.mjs found problems:\n'+list+'\nFix what this session changed by going back to the workflow and the original source. Never invent a value to pass. If the task is read-only, or the problem was there before, change nothing and report it to the user.')
  }
}
