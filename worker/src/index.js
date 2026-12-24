const corsHeaders = origin => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin"
});
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {status, headers: {...corsHeaders(origin), "Content-Type":"application/json", "Cache-Control":"no-store"}});
}
function constantTimeEqual(a,b) {
  const left=new TextEncoder().encode(a), right=new TextEncoder().encode(b);
  let diff=left.length^right.length;
  for(let i=0;i<Math.max(left.length,right.length);i++)diff|=(left[i]||0)^(right[i]||0);
  return diff===0;
}
function validCatalog(data) {
  if(!data||typeof data!=="object"||!Array.isArray(data.products)||data.products.length>40)return false;
  if(typeof data.brand!=="string"||data.brand.length>80)return false;
  if(typeof data.headline!=="string"||data.headline.length>160)return false;
  if(typeof data.description!=="string"||data.description.length>500)return false;
  if(typeof data.whatsapp!=="string"||!/^[0-9]{0,20}$/.test(data.whatsapp))return false;
  return data.products.every(p=>p&&typeof p.name==="string"&&p.name.length<=100&&typeof p.price==="string"&&p.price.length<=40&&typeof p.description==="string"&&p.description.length<=500&&typeof p.image==="string"&&p.image.length<=450000&&(/^(data:image\/(jpeg|png|webp);base64,|https:\/\/)/i.test(p.image)));
}
export default {
 async fetch(request, env) {
  const origin=request.headers.get("Origin")||"";
  const allowed=env.ALLOWED_ORIGIN||"https://jk5300794-arch.github.io";
  if(origin!==allowed)return new Response("Origin not allowed",{status:403});
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers:corsHeaders(allowed)});
  const url=new URL(request.url);
  if(url.pathname!=="/publish"||request.method!=="POST")return json({error:"Not found"},404,allowed);
  const auth=request.headers.get("Authorization")||"";
  const supplied=auth.startsWith("Bearer ")?auth.slice(7):"";
  if(!env.PUBLISH_PASSWORD||!constantTimeEqual(supplied,env.PUBLISH_PASSWORD))return json({error:"Authentication failed"},401,allowed);
  const raw=await request.text();
  if(raw.length>850000)return json({error:"Catalog is too large. Reduce image sizes or publish fewer products at once."},413,allowed);
  let catalog;
  try{catalog=JSON.parse(raw)}catch{return json({error:"Invalid catalog JSON"},400,allowed)}
  if(!validCatalog(catalog))return json({error:"Catalog format is invalid or contains unsupported product data."},400,allowed);
  if(!env.GITHUB_TOKEN)return json({error:"Publishing service is not configured yet."},503,allowed);
  const owner=env.GITHUB_OWNER||"jk5300794-arch";
  const repo=env.GITHUB_REPO||"ai-website-builder";
  const path="products.json";
  const api="https://api.github.com/repos/"+owner+"/"+repo+"/contents/"+path;
  const headers={"Authorization":"Bearer "+env.GITHUB_TOKEN,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Dubai-Fashion-Publisher"};
  let sha;
  const current=await fetch(api,{headers});
  if(current.ok){const old=await current.json();sha=old.sha}
  else if(current.status!==404){return json({error:"Could not read the current product catalog from GitHub."},502,allowed)}
  const bytes=new TextEncoder().encode(JSON.stringify(catalog,null,2)+"\n");
  let binary="";for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
  const payload={message:"Publish Dubai Fashion product catalog",content:btoa(binary)};
  if(sha)payload.sha=sha;
  const saved=await fetch(api,{method:"PUT",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify(payload)});
  if(!saved.ok){const detail=await saved.json().catch(()=>({}));return json({error:detail.message||"GitHub rejected the catalog update. Check the repository token permissions and file size."},502,allowed)}
  const result=await saved.json();
  return json({ok:true,commit:result.commit?.sha||null,message:"Catalog committed to GitHub. GitHub Pages will deploy the update."},200,allowed);
 }
};
