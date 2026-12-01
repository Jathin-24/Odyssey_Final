'use client'
import { useEffect, useState } from 'react'
export default function Register(){
 const [cfg,setCfg]=useState(null),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false)
 useEffect(()=>{fetch('/api/config').then(r=>r.json()).then(setCfg).catch(()=>setCfg({open:false,message:'Registration opens soon.',fields:[]}))},[])
 async function submit(e){e.preventDefault();setBusy(true);setMsg('')
  const r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))})
  const j=await r.json().catch(()=>({}));setBusy(false);r.ok?setDone(true):setMsg(j.error||'Something went wrong. Please try again.')}
 if(!cfg)return <p className="intro">Loading registration…</p>
 if(done)return <div className="card ok" role="status"><h3>You are on board</h3><p>Your registration is saved. Watch this page for dates and venue.</p></div>
 if(!cfg.open)return <div className="card"><h3>Registration</h3><p>{cfg.message}</p></div>
 return(<form onSubmit={submit}>
  {cfg.fields.map(f=><label key={f.key}>{f.label}{f.required&&' *'}
   {f.type==='textarea'?<textarea name={f.key} required={f.required} rows={3}/>:
   <input name={f.key} type={f.type} required={f.required} autoCapitalize={f.key==='roll_number'?'characters':undefined} inputMode={f.type==='tel'?'numeric':undefined}/>}</label>)}
  <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
  {cfg.note&&<p className="intro">{cfg.note}</p>}
  {msg&&<p className="err" role="alert">{msg}</p>}
  <button className="btn" disabled={busy}>{busy?'Saving…':'Register for Odyssey'}</button></form>)}
