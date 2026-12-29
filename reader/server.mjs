import { catalog } from './catalog.mjs'
import http from 'node:http'
import { createHash } from 'node:crypto'
import { personal } from './personal.mjs'
import { readFile, realpath } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, sep, extname } from 'node:path'
import { spawn } from 'node:child_process'

const here = dirname(fileURLToPath(import.meta.url))
const root = await realpath(resolve(here, '..'))
// Lets a second launch tell this library from another one without exposing its path.
const library = createHash('sha256').update(root).digest('hex')
const first = Number(process.env.READER_PORT || 4173)
// An explicit READER_PORT is never changed. Browsers block 4190, so stop well before it.
const last = process.env.READER_PORT ? first : first+9
let port, address, home
function listen(n) {
  port = n
  address = '127.0.0.1:'+port
  home = 'http://'+address
  server.listen(port,'127.0.0.1')
}
const assets = new Map(Object.entries({
  '/docs/images/home.png':'../docs/images/home.png','/docs/images/reader.png':'../docs/images/reader.png',
  '/guide.html':'guide.html', '/': 'index.html', '/index.html':'index.html', '/reader.js':'reader.js',
  '/portal.js':'portal.js','/reader.css':'reader.css', '/paper.css':'paper.css',
  '/markdown.js':'node_modules/markdown-it/dist/markdown-it.min.js',
  '/diagram.js':'node_modules/mermaid/dist/mermaid.min.js',
  '/csv.js':'node_modules/papaparse/papaparse.min.js',
  '/math.js':'node_modules/katex/dist/katex.min.js',
  '/formula.js':'node_modules/katex/dist/contrib/auto-render.min.js',
  '/math.css':'node_modules/katex/dist/katex.min.css'
}))
const types = {'.png':'image/png','.css':'text/css','.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'}
const server = http.createServer(async (req,res) => {
  const send = (code,body) => {res.statusCode=code; res.end(body)}
  if (req.headers.host !== address) return send(403,'Local only')
  if (req.url==='/personal') return personal(req,res,root,home)
  if (!['GET','HEAD'].includes(req.method)) return send(403,'Read only')
  try {
    const path = new URL(req.url,home).pathname
    if(path==='/library'){
      res.setHeader('Cache-Control','no-store')
      return send(200,library)
    }
    if(path==='/catalog'){
      res.setHeader('Cache-Control','no-store')
      res.setHeader('Content-Type','application/json')
      return send(200,JSON.stringify(await catalog(root)))
    }
    let file = assets.get(path)
    if(/^\/(reports|digests|industry|logs)\//.test(path) && (await catalog(root)).includes(path.slice(1))) file='..'+path
    if (/^\/fonts\/KaTeX_[\w-]+\.woff2$/.test(path)) file='node_modules/katex/dist'+path
    if (/^\/(index\.csv|papers\/\d{4}\/P\d{4,}\.md)$/.test(path)) file='..'+path
    if (!file) return send(404,'Not found')
    const target = await realpath(resolve(here,file))
    if (!target.startsWith(root+sep)) return send(403,'Outside project')
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:")
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Content-Type',(types[extname(file)] || 'text/plain')+'; charset=utf-8')
    // Guide links name the default port. Point them at the port in use.
    if(path==='/guide.html') return send(200,(await readFile(target,'utf8')).replaceAll('http://127.0.0.1:4173',home))
    send(200,await readFile(target))
  } catch { send(404,'File unavailable') }
})
function show() {
  console.log('Paper reader: '+home)
  if(!process.argv.includes('--open')) return
  const opener = {win32:'explorer.exe',darwin:'open'}[process.platform] || 'xdg-open'
  spawn(opener,[home],{windowsHide:true,stdio:'ignore'}).on('error',()=>console.log('Open this address in your browser: '+home)).unref()
}
server.on('listening',show)
server.on('error',async err=>{
  if(['EADDRINUSE','EACCES'].includes(err.code)){
    const existing = await fetch(home+'/library',{signal:AbortSignal.timeout(2000)}).then(r=>r.ok?r.text():null).catch(()=>null)
    if(existing===library) return show()
    if(port<last){
      console.log('Port '+port+' is used by another library or program. Trying '+(port+1)+'.')
      return listen(port+1)
    }
  }
  console.error(err.message)
  process.exitCode=1
})
listen(first)
