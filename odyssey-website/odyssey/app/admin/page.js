'use client'
import { useState } from 'react'
const TYPES=['text','email','tel','number','textarea']
const toIn=i=>{if(!i)return '';const d=new Date(i);return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)}
export default function Admin(){
 const [pw,setPw]=useState(''),[data,setData]=useState(null),[msg,setMsg]=useState(''),[lab,setLab]=useState('')
 const H=()=>({'Content-Type':'application/json','x-admin-password':pw})
 async function load(e){e?.preventDefault();const r=await fetch('/api/admin',{headers:H()});if(!r.ok)return setMsg('Wrong password, or ADMIN_PASSWORD is not set.');setData(await r.json());setMsg('')}
 async function save(){const r=await fetch('/api/admin',{method:'PUT',headers:H(),body:JSON.stringify(data.config)});setMsg(r.ok?'Saved. The live form is updated.':'Save failed. Check the Supabase settings.')}
 const set=(k,v)=>setData(d=>({...d,config:{...d.config,[k]:v}}))
 const setF=(i,k,v)=>set('fields',data.config.fields.map((f,j)=>j===i?{...f,[k]:v}:f))
 function add(){if(!lab.trim())return;let key=lab.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'field';if(data.config.fields.some(f=>f.key===key))key+='_'+Date.now()%1000
  set('fields',[...data.config.fields,{key,label:lab.trim(),type:'text',required:false}]);setLab('')}
 function csv(){const ks=data.config.fields.map(f=>f.key),q=v=>`"${String(v??'').replace(/"/g,'""')}"`
  const t=[['registered_at',...ks].map(q).join(','),...data.rows.map(r=>[r.created_at,...ks.map(k=>r.answers?.[k])].map(q).join(','))].join('\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='odyssey-registrations.csv';a.click()}
 if(!data)return(<div className="admin"><h1>Odyssey admin</h1><form onSubmit={load}><label>Password<input type="password" value={pw} onChange={e=>setPw(e.target.value)}/></label><button className="btn">Sign in</button>{msg&&<p className="err">{msg}</p>}</form></div>)
 const c=data.config
 return(<div className="admin"><h1>Odyssey admin</h1>
  <section className="card"><h3>Registration</h3>
   <div className="row"><label><span>Open</span><input type="checkbox" checked={!!c.open} onChange={e=>set('open',e.target.checked)}/></label>
    <label>Deadline<input type="datetime-local" value={toIn(c.deadline)} onChange={e=>set('deadline',e.target.value?new Date(e.target.value).toISOString():'')}/></label>
    <label>Seat cap (0 = none)<input type="number" min="0" value={c.cap} onChange={e=>set('cap',+e.target.value)}/></label></div>
   <div className="row"><label>Allowed batches (joining year, comma separated)<input value={(c.batches||[]).join(',')} onChange={e=>set('batches',e.target.value.split(',').map(s=>s.trim()).filter(Boolean))}/></label></div>
   <label>Message when closed<input value={c.message} onChange={e=>set('message',e.target.value)}/></label>
   <label>Note shown above the button (fee or payment details)<input value={c.note} onChange={e=>set('note',e.target.value)}/></label></section>
  <section className="card"><h3>Form fields</h3>
   {c.fields.map((f,i)=><div className="row" key={f.key}><input value={f.label} onChange={e=>setF(i,'label',e.target.value)}/>
    <select value={f.type} disabled={f.locked} onChange={e=>setF(i,'type',e.target.value)}>{TYPES.map(t=><option key={t}>{t}</option>)}</select>
    <label><span>Required</span><input type="checkbox" checked={!!f.required} disabled={f.locked} onChange={e=>setF(i,'required',e.target.checked)}/></label>
    {f.locked?<span>Roll number (always required)</span>:<button className="btn small" onClick={()=>set('fields',c.fields.filter((_,j)=>j!==i))}>Remove</button>}</div>)}
   <div className="row"><input placeholder="New field label" value={lab} onChange={e=>setLab(e.target.value)}/><button className="btn small" onClick={add}>Add field</button></div></section>
  <div className="row"><button className="btn" onClick={save}>Save changes</button><button className="btn" onClick={csv}>Download CSV ({data.rows.length})</button></div>{msg&&<p className="ok">{msg}</p>}</div>)}
