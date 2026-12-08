import fs from 'node:fs/promises';
import path from 'node:path';
const origin='http://127.0.0.1:3000';
const routes=['/','/about','/vision','/architecture','/hospitality','/experiences','/exhibitions','/campus','/heritage','/gallery','/development','/contact','/site-information'];
const results=[];
for(const route of routes){
 const response=await fetch(origin+route);
 const html=await response.text();
 const links=[...html.matchAll(/href="([^"#]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
 const invalidLocalLinks=links.filter(h=>h.startsWith('/')&&!h.startsWith('/_next/')&&!routes.includes(h.split('#')[0]));
 const imageSources=[...html.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&')).map(s=>s.startsWith('/_next/image')?new URL(s,origin).searchParams.get('url'):s);
 const missingImages=[];
 for(const source of new Set(imageSources)){if(source?.startsWith('/images/')){try{await fs.access(path.join('public',source));}catch{missingImages.push(source);}}}
 const record={route,status:response.status,title:html.match(/<title>(.*?)<\/title>/)?.[1],h1Count:[...html.matchAll(/<h1\b/g)].length,invalidLocalLinks,missingImages};
 results.push(record);
}
const legacy=await fetch(origin+'/culture-and-education',{redirect:'manual'});results.push({route:'/culture-and-education',status:legacy.status,redirect:legacy.headers.get('location')});
const missing=await fetch(origin+'/this-route-does-not-exist');results.push({route:'/this-route-does-not-exist',status:missing.status});
await fs.writeFile('../design/route-qa.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.route==='/culture-and-education'?r.redirect!=='/exhibitions':r.route==='/this-route-does-not-exist'?r.status!==404:r.status!==200||r.h1Count!==1||r.invalidLocalLinks.length||r.missingImages.length))process.exitCode=1;
