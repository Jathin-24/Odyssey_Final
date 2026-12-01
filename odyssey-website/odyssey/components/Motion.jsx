'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export default function Motion(){useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let lenis,tick
 if(!rm){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)}
 const go=e=>{const id=e.currentTarget.getAttribute('href');const el=document.querySelector(id);if(!el)return;e.preventDefault();lenis?lenis.scrollTo(el,{offset:-10}):el.scrollIntoView({behavior:'smooth'})}
 const links=[...document.querySelectorAll('a[href^="#"]')];links.forEach(a=>a.addEventListener('click',go))
 const ctx=gsap.context(()=>{
  if(rm)return
  gsap.from('.hero-in',{y:34,opacity:0,duration:1.3,stagger:.18,ease:'power3.out',delay:.2})
  gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:36,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}))
  gsap.fromTo('.route',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.voyage',start:'top 55%',end:'bottom 75%',scrub:true}})})
 return()=>{ctx.revert();links.forEach(a=>a.removeEventListener('click',go));if(lenis){gsap.ticker.remove(tick);lenis.destroy()}}
},[]);return null}
