import {execFile} from 'node:child_process'
let secret=''
for await(const chunk of process.stdin) secret+=chunk
secret=secret.trim()
if(!/^sk-[a-zA-Z0-9_-]{12,}$/.test(secret)){console.error('Check the key format and restart.');process.exit(1)}
const {start}=await import('./server.mjs')
const server=start(secret,4174)
secret=''
server.on('error',()=>console.error('Cannot start port 4174. Close any previous AI launcher and retry.'))
server.once('listening',()=>execFile('explorer.exe',['http://127.0.0.1:4174/#compare'],()=>{}))
