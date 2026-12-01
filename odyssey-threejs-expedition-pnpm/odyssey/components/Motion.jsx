'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export default function Motion(){useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const ctx=gsap.context(()=>{
  if(reduced)return
  gsap.from('.hero-copy > *',{y:30,opacity:0,duration:1.05,stagger:.12,ease:'power3.out',delay:.12})
  gsap.from('.hero-scene',{y:36,scale:.94,opacity:0,duration:1.5,ease:'power3.out',delay:.35})
  gsap.utils.toArray('.reveal').forEach((el)=>gsap.fromTo(el,{y:32,opacity:0},{y:0,opacity:1,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}))
  gsap.to('.hero-ship-wrap',{y:-20,rotate:1.3,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}})
  gsap.to('.scene-sun',{scale:1.18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}})
  gsap.to('.aurora-one',{xPercent:14,yPercent:18,ease:'none',scrollTrigger:{trigger:'main',start:'top top',end:'bottom bottom',scrub:2}})
  gsap.to('.whale',{x:70,y:-15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.4}})
  gsap.to('.finale-sun',{y:0,scale:1,ease:'none',scrollTrigger:{trigger:'.finale-section',start:'top bottom',end:'center center',scrub:1}})
 },document.body)
 const onHash=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});document.querySelector('.nav nav')?.classList.remove('nav-open')}}
 document.addEventListener('click',onHash)
 return()=>{document.removeEventListener('click',onHash);ctx.revert()}
},[]);return null}
