// Fictional UI data only. Never write these records into the user's library.
import Papa from 'papaparse'
import {readFile} from 'node:fs/promises'

export const url='http://127.0.0.1:'+(process.env.READER_PORT || 4173)+'/'
export const demo={
  ID:'P9901',Year:'2099',Title:'Interface demonstration · Synthetic task',
  FirstAuthor:'Example team',Venue:'UI test',Priority:'A',Verification:'Unverified',
  Topic:'Demonstration',InnovationType:'Architecture; Training',Technology:'VLA; Computer vision',Organizations:'Demo lab; Example institute',
  EvaluationEnvironment:'Simulation',NotePath:'papers/2099/P9901.md'
}
export const other={...demo,ID:'P9902',Title:'Another example',Technology:'Tracking',
  Organizations:'Another lab',EvaluationEnvironment:'Phantom',NotePath:'papers/2099/P9902.md'}
export async function examples(page){
  const header=Papa.parse(await readFile('../index.csv','utf8'),{header:true}).meta.fields
  const csv=Papa.unparse([demo,other],{columns:header})
  await page.route('**/index.csv',r=>r.fulfill({body:csv}))
  for(const row of [demo,other]){
    const sections=['Summary — Quick Overview','Innovation','Architecture & Data Flow','Data','Lineage','Method','Evaluation','Critical Review','Reproducibility','Evidence','Basic Information','Personal Notes']
    const values=[
      '**Task** · Explore a fictional example.<br>\n**Input** · Example observation.<br>\n**Output** · Sample visualization.<br>\n**Limit** · Interface demo only.',
      'No research findings. This page uses synthetic interface data.',
      '```mermaid\nflowchart LR\n A[Input] --> B[Model] --> C[Output]\n```',
      '$x^2$','','','','','','','| Field | Value |\n|---|---|\n| Type | Demo |',''
    ]
    const body='# '+row.Title+'\n\n'+sections.map((name,i)=>'## '+(i+1)+'. '+name+'\n\n'+values[i]).join('\n\n')
    await page.route('**/'+row.NotePath,r=>r.fulfill({body}))
  }
  return csv
}
