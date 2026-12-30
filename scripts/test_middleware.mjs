import paths from '../article-paths.mjs';
import { articleRedirects, ambiguousArticleIds } from '../article-redirects.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const reviewedRules=Object.fromEntries(readFileSync(new URL('../_redirects', import.meta.url),'utf8').split('\n').map(s=>s.trim().split(/\s+/)).filter(x=>x.length===3&&x[0].startsWith('/news/')).map(x=>[x[0],x[1]]));
assert.deepEqual(articleRedirects, reviewedRules);
assert.deepEqual(ambiguousArticleIds, JSON.parse(readFileSync(new URL('../data/ambiguous-article-ids.json', import.meta.url),'utf8')));
const {onRequest} = await import('../functions/_middleware.js');
const spa = '<html><div id="rail"></div></html>';
async function request(path, body, options={}) {
 const request = new Request('https://aievolutionnews.live'+path,options);
 return onRequest({request, next:async()=>new Response(body,{headers:{'content-type':'text/html'}})});
}
for (const headers of [{},{accept:'*/*'},{accept:'text/html'}]) {
 const res=await request('/missing-path',spa,{headers}); assert.equal(res.status,404); assert.equal(res.headers.get('x-robots-tag'),'noindex');
}
for (const path of ['/','/index.html']) assert.equal((await request(path,spa)).status,200);
const article='<html>article</html>'; let res=await request(Object.values(paths)[0],article); assert.equal(res.status,200); assert.equal(await res.text(),article);
res=await onRequest({request:new Request('https://ai-evolution-news.pages.dev/test?a=1'),next:()=>{throw Error('redirect failed')}}); assert.equal(res.status,301); assert.equal(res.headers.get('location'),'https://aievolutionnews.live/test?a=1');
for(const [id,path] of Object.entries(paths)){
 const unknown=await request(`/news/${id}-obsolete/?from=a%20b`,spa);
 assert.equal(unknown.status,404); assert.equal(unknown.headers.get('x-robots-tag'),'noindex');
 const short=await request(`/news/${id}?from=a%20b`,spa);
 if(ambiguousArticleIds.includes(Number(id))) {
   assert.equal(short.status,404);
 } else {
   assert.equal(short.status,301);
   assert.equal(short.headers.get('location'),'https://aievolutionnews.live'+path+'?from=a%20b');
 }
 const slash=await request(path.slice(0,-1),spa);
 assert.equal(slash.status,301);
 assert.equal(slash.headers.get('location'),'https://aievolutionnews.live'+path);
}
for(const [old,path] of Object.entries(articleRedirects)){
 for(const method of ['GET','HEAD']){
   const r=await request(old+'?from=a%20b',spa,{method});
   assert.equal(r.status,301);
   assert.equal(r.headers.get('location'),'https://aievolutionnews.live'+path+'?from=a%20b');
 }
}
for(const old of ['/news/395-gemini-4-w-fazie-post-trainingu-google-zapowiada-premiere-tak-szybko-jak-to-mozliwe/','/news/474-naukowcy-ucza-7-miliardowy-model-ai-czytac-w-myslach-partnera-teoria-umyslu-bez-dodatkowyc/']){
 for(const method of ['GET','HEAD']){
   const r=await request(old,spa,{method});
   assert.equal(r.status,404); assert.equal(r.headers.get('location'),null);
   assert.equal(r.headers.get('x-robots-tag'),'noindex');
   if(method==='HEAD') assert.equal(await r.text(),'');
 }
}
const oldDuplicate=await request('/news/253/',spa);
assert.equal(oldDuplicate.status,301);
assert.equal(oldDuplicate.headers.get('location'),'https://aievolutionnews.live'+paths[279]);
for(const method of ['GET','HEAD']){
 const r=await onRequest({request:new Request('https://www.aievolutionnews.live/news/?x=1&x=2',{method})});
 assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://aievolutionnews.live/news/?x=1&x=2');
}
console.log('Middleware regression: PASS');
