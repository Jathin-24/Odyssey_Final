'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
const vert=`uniform float t;varying float h;varying float d;
void main(){vec3 p=position;float w=sin(p.x*.35+t)*.5+sin(p.y*.5+t*1.3)*.35+sin((p.x+p.y)*.2+t*.7)*.6;
p.z+=w;h=w;vec4 mv=modelViewMatrix*vec4(p,1.);d=-mv.z;gl_Position=projectionMatrix*mv;}`
const frag=`uniform vec3 a;uniform vec3 b;uniform vec3 f;varying float h;varying float d;
void main(){vec3 c=mix(a,b,clamp(h*.45+.45,0.,1.));gl_FragColor=vec4(mix(c,f,smoothstep(25.,75.,d)),1.);}`
const wave=(x,y,t)=>Math.sin(x*.35+t)*.5+Math.sin(y*.5+t*1.3)*.35+Math.sin((x+y)*.2+t*.7)*.6
const STOPS=[['#0b3a52','#4fd1c5','#0b2a3d'],['#082433','#2a6f8f','#050d14'],['#0b3a52','#f0b45a','#16384c']]
function Scene(){
 const ship=useRef()
 const rm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[])
 const u=useMemo(()=>({t:{value:0},a:{value:new THREE.Color()},b:{value:new THREE.Color()},f:{value:new THREE.Color()}}),[])
 const cols=useMemo(()=>STOPS.map(s=>s.map(c=>new THREE.Color(c))),[])
 useFrame(({clock,camera,scene})=>{
  const t=rm?0:clock.elapsedTime*.8,max=document.documentElement.scrollHeight-innerHeight
  const p=max>0?Math.min(1,scrollY/max):0,s=p*2,i=Math.min(1,Math.floor(s)),k=s-i
  ;['a','b','f'].forEach((n,j)=>u[n].value.copy(cols[i][j]).lerp(cols[i+1][j],k))
  u.t.value=t;scene.background=u.f.value
  camera.position.set(Math.sin(p*4)*3,3+p*2,9-p*16);camera.lookAt(0,1.2,camera.position.z-14)
  const sx=2.5,sz=camera.position.z-8
  ship.current.position.set(sx,wave(sx,-sz,t)+.25,sz);ship.current.rotation.set(Math.sin(t*1.3)*.08,.5,Math.cos(t)*.1)})
 return(<>
  <mesh rotation={[-Math.PI/2,0,0]}><planeGeometry args={[160,160,180,180]}/><shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={u}/></mesh>
  <group ref={ship}>
   <mesh position={[0,.15,0]}><boxGeometry args={[2.2,.4,.8]}/><meshBasicMaterial color="#f4fbff"/></mesh>
   <mesh position={[0,1.2,0]}><cylinderGeometry args={[.04,.04,2.2]}/><meshBasicMaterial color="#cfe9f2"/></mesh>
   <mesh position={[.55,1.3,0]}><coneGeometry args={[.8,1.8,3]}/><meshBasicMaterial color="#f5b544"/></mesh>
  </group></>)}
export default function Ocean(){return(<Canvas dpr={[1,1.5]} gl={{antialias:false,powerPreference:'high-performance'}} camera={{fov:55,near:.1,far:200,position:[0,3,9]}}><Scene/></Canvas>)}
