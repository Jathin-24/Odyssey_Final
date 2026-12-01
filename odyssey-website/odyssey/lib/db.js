const U=process.env.SUPABASE_URL, K=process.env.SUPABASE_SERVICE_KEY
const h={apikey:K,Authorization:`Bearer ${K}`,'Content-Type':'application/json'}
export const DEFAULT={open:false,message:'Registration opens soon. Check back here.',deadline:'',cap:0,batches:['24','25'],note:'',
fields:[{key:'name',label:'Full name',type:'text',required:true},{key:'roll_number',label:'Roll number',type:'text',required:true,locked:true},
{key:'email',label:'Email',type:'email',required:true},{key:'phone',label:'Phone (10 digits)',type:'tel',required:true}]}
export async function getConfig(){try{const r=await fetch(`${U}/rest/v1/settings?id=eq.1&select=config`,{headers:h,cache:'no-store'});const j=await r.json();return {...DEFAULT,...(j[0]?.config||{})}}catch{return DEFAULT}}
export async function setConfig(c){const r=await fetch(`${U}/rest/v1/settings`,{method:'POST',headers:{...h,Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id:1,config:c})});if(!r.ok)throw new Error('save')}
export async function count(){const r=await fetch(`${U}/rest/v1/registrations?select=id`,{headers:{...h,Prefer:'count=exact',Range:'0-0'},cache:'no-store'});return +(r.headers.get('content-range')||'0/0').split('/')[1]||0}
export const insert=row=>fetch(`${U}/rest/v1/registrations`,{method:'POST',headers:h,body:JSON.stringify(row)})
export async function list(){const r=await fetch(`${U}/rest/v1/registrations?select=*&order=created_at.desc`,{headers:h,cache:'no-store'});const j=await r.json();return Array.isArray(j)?j:[]}
export async function isOpen(c){if(!c.open)return false;if(c.deadline&&Date.now()>new Date(c.deadline))return false;if(+c.cap&&(await count())>=+c.cap)return false;return true}
export const isAdmin=req=>!!process.env.ADMIN_PASSWORD&&req.headers.get('x-admin-password')===process.env.ADMIN_PASSWORD
