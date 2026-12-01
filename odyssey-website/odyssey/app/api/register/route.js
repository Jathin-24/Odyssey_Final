import { NextResponse } from 'next/server'
import { getConfig, isOpen, insert } from '../../../lib/db'
export const dynamic='force-dynamic'
const ROLL=/^(\d{2})JR(1A|5A)\d{2}[A-Z0-9]{2}$/, MAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
const bad=(e,s=400)=>NextResponse.json({error:e},{status:s})
export async function POST(req){
 const b=await req.json().catch(()=>({}))
 if(b.website)return NextResponse.json({ok:true})
 const c=await getConfig()
 if(!(await isOpen(c)))return bad('Registration is closed.',403)
 const roll=String(b.roll_number||'').trim().toUpperCase().replace(/\s/g,'')
 if(!ROLL.test(roll))return bad('Enter a valid roll number, for example 24JR1A05A4.')
 if(!(c.batches||[]).includes(roll.slice(0,2)))return bad('Registration is open only for the 24JR and 25JR batches.')
 const answers={}
 for(const f of c.fields){let v=String(b[f.key]??'').trim()
  if(f.key==='roll_number')v=roll
  if(f.required&&!v)return bad(`${f.label} is required.`)
  if(v&&f.type==='email'&&!MAIL.test(v))return bad('Enter a valid email address.')
  if(v&&f.type==='tel'&&!/^\d{10}$/.test(v.replace(/[\s-]/g,'')))return bad('Enter a 10-digit phone number.')
  answers[f.key]=v.slice(0,500)}
 try{const r=await insert({roll_number:roll,answers})
  if(r.status===409)return bad('This roll number is already registered.',409)
  if(!r.ok)throw 0}catch{return bad('Could not save your registration. Please try again.',500)}
 return NextResponse.json({ok:true})}
