'use client'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
const Ocean=dynamic(()=>import('./Ocean'),{ssr:false})
export default function Background(){
 const [ok,setOk]=useState(false)
 useEffect(()=>{try{const c=document.createElement('canvas');setOk(!!(c.getContext('webgl2')||c.getContext('webgl')))}catch{}},[])
 return <div className="bg" aria-hidden="true">{ok&&<Ocean/>}</div>}
