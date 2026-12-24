import paths from '../article-paths.mjs';
import assert from 'node:assert/strict';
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
 const r=await request(`/news/${id}-obsolete/?from=a%20b`,spa);
 assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://aievolutionnews.live'+path+'?from=a%20b');
}
for(const method of ['GET','HEAD']){
 const r=await onRequest({request:new Request('https://www.aievolutionnews.live/news/?x=1&x=2',{method})});
 assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://aievolutionnews.live/news/?x=1&x=2');
}
console.log('Middleware regression: PASS');
