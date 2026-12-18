import review from '../backend/netlify/functions/review.mjs'
import assert from 'node:assert/strict'
const origin='https://gleeful-sundae-56892a.netlify.app',code='dummy-code-for-local-test-only'
const x={text:'One practical example',platform:'LinkedIn',format:'Text post',objective:'Educate',audience:'Students',intent:'Explain a step',language:'English',source:'Draft'}
function call({token=code,input=x,from=origin,method='POST',media,raw,type='application/json',length=1000}={}){
 return review(new Request(origin+'/api/review',{method,headers:{origin:from,'content-type':type,'content-length':length,'x-viralscope-access':'Bearer '+token},body:method==='POST'?raw??JSON.stringify({x:input,image:media}):undefined}))
}
let n=0
function ok(test,label){assert.ok(test,label);console.log('PASS',++n,label)}
let requests=[]
let response
global.fetch=async(url,init)=>{assert.equal(url,'https://api.openai.com/v1/chat/completions');requests.push(JSON.parse(init.body));return response()}
delete process.env.OPENAI_API_KEY
ok((await call()).status===503,'Missing configuration blocks paid reviews')
process.env.OPENAI_API_KEY='dummy-key-no-credentials'
process.env.VIRALSCOPE_ACCESS_CODE='short'
ok((await call()).status===503,'Short access code refused')
process.env.VIRALSCOPE_ACCESS_CODE=code
ok((await call({from:'https://example.invalid'})).status===403,'Other origin denied')
const pre=await call({method:'OPTIONS'})
ok(pre.status===204&&pre.headers.get('access-control-allow-origin')===origin,'Approved preflight')
ok((await call({method:'GET'})).status===405,'GET denied')
ok((await call({token:'wrong'})).status===401,'Wrong access code')
ok((await call({type:'text/plain'})).status===415,'Wrong content type')
ok((await call({length:4200001})).status===413,'Body limit')
ok((await call({raw:'{'})).status===400,'Malformed request')
ok((await call({input:{...x,text:'a'.repeat(15001)}})).status===400,'Text limit')
ok((await call({input:{...x,text:'   '}})).status===400,'No empty input')
ok((await call({input:{...x,text:'!!!'}})).status===400,'No symbols-only input')
ok((await call({input:{...x,audience:'  '}})).status===400,'Empty audience')
ok((await call({media:'data:image/png;base64,ZmFrZQ=='})).status===400,'Incorrect image signature')
ok((await call({media:'https://example.invalid/image'})).status===400,'Remote images not sent')
ok(!requests.length,'Rejected tests made zero provider requests')
const fixture={metrics:Array.from({length:10},(_,i)=>({score:50+i,evidence:'Example '+i,reason:'why',fix:'how'})),hooks:['a','b','c','d','e'],gaps:[],edit:'revision',personas:['a','b','c'].map(role=>({role,reaction:'example'})),recommendations:['one'],limitations:'fixture',transcription:'example'}
const reply=y=>Response.json({model:'fixture',choices:[{message:{content:JSON.stringify(y)}}]})
response=()=>reply(fixture)
let success=await call()
ok(success.status===200&&(await success.json()).metrics.length===10,'Valid ten-score response')
ok(requests[0].store===false&&!JSON.stringify(requests[0]).includes(code),'Provider storage flag and secret separation')
response=()=>new Response('upstream-debug-content',{status:429})
let blocked=await call()
ok(blocked.status===502&&!(await blocked.text()).includes('upstream-debug-content'),'Raw provider errors excluded')
response=()=>reply({...fixture,metrics:fixture.metrics.slice(1)})
ok((await call()).status===502,'Incomplete scorecard')
response=()=>reply({...fixture,metrics:fixture.metrics.map(m=>({...m,score:102}))})
ok((await call()).status===502,'Out-of-range score')
response=()=>reply({...fixture,hooks:Array(5).fill('repeat')})
ok((await call()).status===502,'Repeated hooks')
response=()=>reply({...fixture,edit:'   '})
ok((await call()).status===502,'Empty revision')
response=()=>reply({...fixture,angles:['a','b','c'].map(name=>({name,hook:'Demo',body:'Example'}))})
ok((await (await call({input:{...x,source:'Prompt'}})).json()).angles.length===3,'Three model-provided angles')
response=()=>reply(fixture)
ok((await call()).status===200,'Eighth request allowed')
ok((await call()).status===429&&requests.length===8,'Burst limiter blocks ninth call')
console.log('Backend passed:',n)

