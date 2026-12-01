import './style.css';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = (s) => document.querySelector(s);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const chapters = [
  {day:'DAY 01',type:'THE DEPARTURE',title:'Leave the<br><em>harbour.</em>',description:'Every venture starts with a question. Find your crew, choose your roles, and set a direction before the coastline disappears.',time:'08:30 — 09:30',coordinate:'OPEN WATER · 01'},
  {day:'DAY 01',type:'CUSTOMER DISCOVERY',title:'Find the<br><em>signal.</em>',description:'Follow the clues, meet the people behind the problem, and learn to tell evidence from assumptions.',time:'09:30 — 11:30',coordinate:'SIGNAL ISLAND · 02'},
  {day:'DAY 01',type:'HURDLE ROUND I',title:'Ride out<br>the <em>storm.</em>',description:'The weather changes. Resources shrink, plans break, and your crew must choose what matters most.',time:'12:00 — 16:30',coordinate:'STORM PASSAGE · 03',storm:true},
  {day:'DAY 02',type:'BUILD & TEST',title:'Make it<br><em>real.</em>',description:'A new morning. Turn the sharpest insight into a prototype, then test whether it holds up outside your crew.',time:'09:00 — 11:30',coordinate:'BUILDER’S BAY · 04'},
  {day:'DAY 02',type:'HURDLE ROUND II',title:'The deep<br>calls <em>back.</em>',description:'Something unexpected moves beneath the surface. A new rival, a changed customer, a hard decision. Adapt your course.',time:'11:30 — 13:00',coordinate:'UNKNOWN DEPTHS · 05',creature:true},
  {day:'DAY 02',type:'FINAL PITCH',title:'Reach your<br><em>horizon.</em>',description:'Bring your evidence, your prototype, and the story behind every decision. The voyage ends; the venture begins.',time:'14:00 — 16:30',coordinate:'HORIZON POINT · 06'}
];

const loaderScreen = $('#loader');
let loadProgress = 0;
const loaderTimer = setInterval(() => {
  loadProgress = Math.min(loadProgress + (loadProgress < 70 ? 1.25 : .4), 100);
  $('#loaderBar').style.width = `${loadProgress}%`;
  if (loadProgress >= 100) clearInterval(loaderTimer);
}, 34);
window.addEventListener('load', () => setTimeout(() => loaderScreen.classList.add('done'), 3600));
setTimeout(() => loaderScreen.classList.add('done'), 6000);

// --- Three.js scene: the supplied GLB is used as the hero vessel. ---
const host = $('#world');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#b9e5ef');
scene.fog = new THREE.FogExp2('#b9e5ef', 0.008);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 8, 17);
const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false, powerPreference:'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe7faff, 0x315a68, 2.0));
const sun = new THREE.DirectionalLight(0xffe5bd, 3.1);
sun.position.set(-10, 18, 7); scene.add(sun);
const fill = new THREE.DirectionalLight(0x91d7ed, 1.5);
fill.position.set(10, 8, -15); scene.add(fill);

const world = new THREE.Group(); scene.add(world);
const seaGeometry = new THREE.PlaneGeometry(260, 360, 110, 150);
seaGeometry.rotateX(-Math.PI/2);
const seaMaterial = new THREE.MeshStandardMaterial({color:0x2386a7, roughness:.31, metalness:.12, transparent:false});
const sea = new THREE.Mesh(seaGeometry, seaMaterial); sea.position.set(0,-.25,-95); world.add(sea);
const seaPositions = seaGeometry.attributes.position;
const seaBase = seaPositions.array.slice();
const seaNormals = seaGeometry.attributes.normal;
const waveMats = [];
for (let i=0;i<6;i++) {
  const wave = new THREE.Mesh(new THREE.TorusGeometry(3.8 + i*1.15, .018, 5, 90), new THREE.MeshBasicMaterial({color:0xd9f8ff,transparent:true,opacity:.24-i*.025}));
  wave.rotation.x = -Math.PI/2; wave.position.set(-2+i*1.2,.01,-6-i*2); wave.scale.set(1.5,.7,1); world.add(wave); waveMats.push(wave);
}
function addCloud(x,y,z,s=1) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({color:0xf8fdff,roughness:1,transparent:true,opacity:.92});
  [[0,0,0,1.2],[1,.25,0,.85],[-.9,.15,.1,.75],[.15,.45,.05,.8]].forEach(([a,b,c,r])=>{
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r,16,12),mat); puff.position.set(a,b,c); puff.scale.y=.56; group.add(puff);
  });
  group.position.set(x,y,z); group.scale.setScalar(s); scene.add(group); return group;
}
const clouds=[addCloud(-9,7,-18,1.4),addCloud(10,9,-33,1.8),addCloud(5,6,-63,1.1),addCloud(-13,8,-88,1.7),addCloud(14,7,-112,1.3)];

function makeIsland(x,z,index,final=false) {
  const island = new THREE.Group(); island.position.set(x,0,z); world.add(island);
  const sand = new THREE.MeshStandardMaterial({color:final?0xe8d1a2:0xd7c79b,roughness:1});
  const grass = new THREE.MeshStandardMaterial({color:final?0x78a77e:0x57977f,roughness:1});
  const rock = new THREE.MeshStandardMaterial({color:0x657f7d,roughness:1});
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.5,.65,9,1),sand); base.position.y=-.12; base.scale.z=.8; island.add(base);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(2.25,2.8,.4,9),grass); crown.position.y=.34; crown.scale.z=.8; island.add(crown);
  for(let r=0;r<5;r++){
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(.35+Math.random()*.35,0),rock);
    stone.position.set(Math.cos(r*1.5)*(.8+Math.random()*1.1),.25,Math.sin(r*1.5)*(.6+Math.random())*.7);
    stone.rotation.set(Math.random(),Math.random(),Math.random()); island.add(stone);
  }
  // Palm trunks and broad fronds make each island readable in silhouette.
  const palmCount = final ? 4 : 2 + (index%2);
  for(let p=0;p<palmCount;p++){
    const px=(Math.random()-.5)*2.8, pz=(Math.random()-.5)*1.5;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.09,.16,1.5,7),new THREE.MeshStandardMaterial({color:0x806246,roughness:1}));
    trunk.position.set(px,1.1,pz); trunk.rotation.z=(Math.random()-.5)*.22; island.add(trunk);
    const top=new THREE.Vector3(px,1.85,pz);
    for(let f=0;f<6;f++){
      const angle=f*Math.PI/3;
      const leaf=new THREE.Mesh(new THREE.ConeGeometry(.17,1.45,5),new THREE.MeshStandardMaterial({color:f%2?0x2f7867:0x438e70,roughness:1}));
      leaf.position.set(top.x+Math.cos(angle)*.55,top.y+.05,top.z+Math.sin(angle)*.45);
      leaf.rotation.z=-Math.cos(angle)*.9; leaf.rotation.x=Math.sin(angle)*.8; island.add(leaf);
    }
  }
  if(index===2){ // Storm landmark beacon
    const beacon=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,1.5,8),new THREE.MeshStandardMaterial({color:0xe9e2ce}));
    beacon.position.set(.2,1.1,-.2); island.add(beacon);
    const glow=new THREE.PointLight(0xffc777,2,8);glow.position.set(.2,2,-.2);island.add(glow);
  }
  if(final){
    const arch=new THREE.Mesh(new THREE.TorusGeometry(1.1,.13,8,24,Math.PI),new THREE.MeshStandardMaterial({color:0xffd38e,metalness:.25,roughness:.5}));
    arch.position.set(0,1.4,-.1); arch.rotation.z=Math.PI; island.add(arch);
  }
  island.userData.index=index; return island;
}
const islands=[
  makeIsland(-3,-14,0), makeIsland(5,-39,1), makeIsland(-5,-65,2), 
  makeIsland(4,-91,3), makeIsland(-4,-118,4), makeIsland(1,-146,5,true)
];

// Birds: small dark silhouettes crossing the horizon.
const birds=[];
for(let i=0;i<9;i++){
  const bird=new THREE.Group();
  const mat=new THREE.MeshStandardMaterial({color:0x234c5d,roughness:1});
  for(const side of [-1,1]){
    const wing=new THREE.Mesh(new THREE.ConeGeometry(.07,.65,4),mat);
    wing.rotation.z=side*.8; wing.rotation.x=Math.PI/2; wing.position.x=side*.22; bird.add(wing);
  }
  bird.position.set((Math.random()-.5)*28,5+Math.random()*5,-15-Math.random()*125);
  bird.userData={phase:Math.random()*6,speed:.2+Math.random()*.3}; scene.add(bird); birds.push(bird);
}

// Dolphins / fish glimpsed just under the surface.
const fish=[];
for(let i=0;i<12;i++){
  const g=new THREE.Group();
  const mat=new THREE.MeshStandardMaterial({color:i%3===0?0xe8c78e:0x9dd9e5,roughness:.4,metalness:.1});
  const body=new THREE.Mesh(new THREE.SphereGeometry(.23,12,8),mat);body.scale.set(1.7,.55,.6);g.add(body);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.14,.45,5),mat);tail.position.x=-.42;tail.rotation.z=Math.PI/2;g.add(tail);
  g.position.set((Math.random()-.5)*22,.0,-8-Math.random()*125);g.userData={phase:Math.random()*10,baseY:-.08-Math.random()*.1};scene.add(g);fish.push(g);
}

// Sea monster for the second hurdle: an original stylised deep-sea leviathan, not a downloaded asset.
const leviathan=new THREE.Group();
const monsterMat=new THREE.MeshStandardMaterial({color:0x174e61,roughness:.5,metalness:.15});
const bellyMat=new THREE.MeshStandardMaterial({color:0x5c9a9d,roughness:.65});
const body=new THREE.Mesh(new THREE.SphereGeometry(1.8,24,16),monsterMat);body.scale.set(1.35,.8,1.9);leviathan.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.9,20,14),monsterMat);head.position.set(0,.12,2.1);head.scale.set(1,.8,1.1);leviathan.add(head);
const belly=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,12),bellyMat);belly.position.set(0,-.5,.25);belly.scale.set(1,.38,1.5);leviathan.add(belly);
for(const side of [-1,1]){
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),new THREE.MeshBasicMaterial({color:0xffc56e}));
  eye.position.set(side*.72,.38,2.65);leviathan.add(eye);
  const pupil=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:0x142b37}));
  pupil.position.set(side*.75,.39,2.77);leviathan.add(pupil);
  const fin=new THREE.Mesh(new THREE.ConeGeometry(.55,1.35,5),monsterMat);
  fin.position.set(side*1.65,.25,-.35);fin.rotation.z=side*-1.05;fin.rotation.x=.3;leviathan.add(fin);
  for(let s=0;s<3;s++){
    const tooth=new THREE.Mesh(new THREE.ConeGeometry(.1,.28,5),new THREE.MeshStandardMaterial({color:0xf2e5c6}));
    tooth.position.set(side*(.25+s*.22),-.18,2.88);tooth.rotation.x=Math.PI;leviathan.add(tooth);
  }
}
leviathan.position.set(-4,-1.1,-120);leviathan.scale.setScalar(.1);world.add(leviathan);

// Storm clouds and lightning are staged around Day 1 hurdle.
const stormGroup=new THREE.Group();
for(let i=0;i<10;i++){
  const cloud=new THREE.Mesh(new THREE.SphereGeometry(1.5+Math.random(),12,10),new THREE.MeshStandardMaterial({color:0x38576a,roughness:1}));
  cloud.position.set((Math.random()-.5)*15,6+Math.random()*2,(Math.random()-.5)*12);cloud.scale.y=.55;stormGroup.add(cloud);
}
const lightningPoints=[new THREE.Vector3(0,5,0),new THREE.Vector3(.5,4,0),new THREE.Vector3(-.2,3,0),new THREE.Vector3(.5,2,0)];
const lightningGeo=new THREE.BufferGeometry().setFromPoints(lightningPoints);
const lightning=new THREE.Line(lightningGeo,new THREE.LineBasicMaterial({color:0xf1fbff,transparent:true,opacity:0}));
stormGroup.add(lightning);
// Branching bolts give the storm a readable silhouette during lightning flashes.
const boltBranches=[];
for(let b=0;b<3;b++){
  const pts=[new THREE.Vector3(.5,4.2,-.2),new THREE.Vector3(.8+b*.45,3.3,-.15),new THREE.Vector3(.35+b*.65,2.6,.05),new THREE.Vector3(.8+b*.5,1.8,.1)];
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xe8f8ff,transparent:true,opacity:0}));
  stormGroup.add(line);boltBranches.push(line);
}
stormGroup.position.set(-5,0,-59);world.add(stormGroup);
// Rain is a light GPU-friendly point field that only becomes visible in the storm chapter.
const rainCount=520;const rainPositions=new Float32Array(rainCount*3);
for(let i=0;i<rainCount;i++){rainPositions[i*3]=(Math.random()-.5)*32;rainPositions[i*3+1]=Math.random()*15;rainPositions[i*3+2]=(Math.random()-.5)*28;}
const rainGeometry=new THREE.BufferGeometry();rainGeometry.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));
const rain=new THREE.Points(rainGeometry,new THREE.PointsMaterial({color:0xc8e9f5,size:.075,transparent:true,opacity:0,depthWrite:false}));
rain.position.set(-5,0,-59);world.add(rain);
const stormFlash=new THREE.PointLight(0xb8e5ff,0,48);stormFlash.position.set(-5,5,-58);world.add(stormFlash);
const deepGlow=new THREE.PointLight(0x3fd4df,0,24);deepGlow.position.set(-4,0,-117);world.add(deepGlow);
// Surface rings and bubbles announce the creature before its full reveal.
const monsterWake=new THREE.Group();world.add(monsterWake);
for(let i=0;i<4;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5+i*.7,.035,5,64),new THREE.MeshBasicMaterial({color:0x8ce5e6,transparent:true,opacity:.0}));ring.rotation.x=-Math.PI/2;ring.position.y=-.02+i*.012;monsterWake.add(ring);}
monsterWake.position.set(-4,0,-118);

const shipRoot=new THREE.Group(); world.add(shipRoot);
let shipModel=null;
const gltfLoader=new GLTFLoader();
gltfLoader.load('/models/ship.glb', gltf=>{
  shipModel=gltf.scene;
  shipModel.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;if(o.material){o.material.side=THREE.DoubleSide;}}});
  const box=new THREE.Box3().setFromObject(shipModel);
  const size=box.getSize(new THREE.Vector3());
  const maxDim=Math.max(size.x,size.y,size.z)||1;
  shipModel.scale.setScalar(3.8/maxDim);
  const scaledBox=new THREE.Box3().setFromObject(shipModel);
  shipModel.position.y -= (scaledBox.min.y+scaledBox.max.y)/2;
  shipRoot.add(shipModel);
}, undefined, error=>console.error('Could not load supplied ship.glb',error));

// Underwater plants visible near the first and last island.
const kelpMat=new THREE.MeshStandardMaterial({color:0x367d74,roughness:.8});
for(let i=0;i<30;i++){
  const kelp=new THREE.Group();
  for(let j=0;j<3;j++){
    const blade=new THREE.Mesh(new THREE.ConeGeometry(.12,1.5+Math.random(),5),kelpMat);
    blade.position.set((j-1)*.18,.6+Math.random()*.3,0);blade.rotation.z=(j-1)*.24;kelp.add(blade);
  }
  kelp.position.set((Math.random()-.5)*25,-.8,-Math.random()*145);world.add(kelp);
}

let scrollProgress=0, targetProgress=0, lastChapter=-1, cameraLook=new THREE.Vector3();
let cameraVelocity = new THREE.Vector3();
let transitionPulse = 0;
let previousChapter = 0;
const atmosphere = { fog: new THREE.Color('#b9e5ef'), background: new THREE.Color('#b9e5ef'), sea: new THREE.Color(0x2386a7), sun: new THREE.Color(0xffe5bd) };
const stageLooks = [
  {sky:'#b9e5ef',sea:0x2386a7,fog:0.008,light:0xffe5bd},
  {sky:'#a9dce8',sea:0x1d7e9d,fog:0.009,light:0xffe3b8},
  {sky:'#526f80',sea:0x174e68,fog:0.015,light:0x9bb9cf},
  {sky:'#f0d8b1',sea:0x328ca3,fog:0.007,light:0xffd19a},
  {sky:'#16445c',sea:0x103c55,fog:0.018,light:0x7cbdd2},
  {sky:'#f2c995',sea:0x2d8194,fog:0.006,light:0xffc36f}
];
const baseSeaColor=new THREE.Color(0x2386a7), stormSeaColor=new THREE.Color(0x203e59), deepSeaColor=new THREE.Color(0x123b55);
const baseHemi=2.0, baseSun=3.1, baseFill=1.5;
const journeySection=$('.voyage');
function updateScroll(){
  const rect=journeySection.getBoundingClientRect();
  const scrollable=journeySection.offsetHeight-innerHeight;
  targetProgress=THREE.MathUtils.clamp(-rect.top/Math.max(scrollable,1),0,1);
}
window.addEventListener('scroll',updateScroll,{passive:true}); updateScroll();

function setChapter(i){
  const c=chapters[i];
  $('#progressText').textContent=String(i+1).padStart(2,'0');
  $('#chapterDay').textContent=c.day;$('#chapterType').textContent=c.type;
  $('#chapterTitle').innerHTML=c.title;$('#chapterDescription').textContent=c.description;
  $('#chapterTime').textContent=c.time;$('#chapterIndex').textContent=`LANDMARK ${String(i+1).padStart(2,'0')}`;
  $('#sceneCoordinates').textContent=c.coordinate;
  document.body.classList.toggle('storm-mode',!!c.storm);
  document.body.classList.toggle('deep-mode',!!c.creature);
  document.body.classList.toggle('dawn-mode',i===3);
  document.body.classList.toggle('horizon-mode',i===5);
  const sticky = $('.voyage-sticky');
  sticky.dataset.stage = String(i + 1);
  sticky.classList.remove('stage-arrive');
  // Restart the short cinematic arrival cue whenever a new landmark becomes active.
  void sticky.offsetWidth;
  sticky.classList.add('stage-arrive');
  $('#voyageEnd').classList.toggle('visible',i===5);
}
function smoothstep(a,b,x){const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function dampVector(current, target, lambda, dt){current.x=THREE.MathUtils.damp(current.x,target.x,lambda,dt);current.y=THREE.MathUtils.damp(current.y,target.y,lambda,dt);current.z=THREE.MathUtils.damp(current.z,target.z,lambda,dt);return current;}
function animate(){
  requestAnimationFrame(animate);
  const time=performance.now()*.001;
  const dt=Math.min(clock.getDelta(),.05);
  scrollProgress=THREE.MathUtils.damp(scrollProgress,targetProgress,reducedMotion?20:1.8,dt);
  const journey=scrollProgress*6;
  const chapterIndex=Math.min(5,Math.floor(journey + .00001));
  const segment=journey-chapterIndex;
  if(chapterIndex!==lastChapter){
    previousChapter=lastChapter<0?chapterIndex:lastChapter;
    lastChapter=chapterIndex;setChapter(chapterIndex);transitionPulse=1;
  }
  transitionPulse=THREE.MathUtils.damp(transitionPulse,0,reducedMotion?20:2.6,dt);

  // Keep the vessel travelling along the island chain, with a slight cinematic S-curve.
  const z=-8-scrollProgress*132;
  const routeX=Math.sin(scrollProgress*Math.PI*3)*1.2;
  shipRoot.position.set(routeX,.15+Math.sin(time*1.5)*.13,z);
  shipRoot.rotation.set(Math.sin(time*.7)*.025,Math.sin(scrollProgress*Math.PI*2)*.18,Math.sin(time*1.1)*.035);

  // Camera choreography changes per chapter: wide establishing shots, low storm tracking,
  // a dawn reveal, a deep-water reveal, then a gradual heroic pull-back at the horizon.
  const looks=[
    {x:4.8,y:5.4,z:14,lookY:.25,lookZ:-9,roll:-.015,fov:42},
    {x:6.2,y:5.0,z:13,lookY:.5,lookZ:-10,roll:-.035,fov:40},
    {x:7.8,y:7.2,z:14.5,lookY:1.2,lookZ:-10.5,roll:.065,fov:45},
    {x:5.2,y:4.6,z:12.5,lookY:.2,lookZ:-9.5,roll:-.02,fov:39},
    {x:8.4,y:3.6,z:12,lookY:-.45,lookZ:-10,roll:.045,fov:44},
    {x:2.8,y:6.6,z:17,lookY:.7,lookZ:-12,roll:0,fov:38}
  ];
  const current=looks[chapterIndex], next=looks[Math.min(5,chapterIndex+1)];
  // Blend the next camera rig into view before crossing each chapter boundary.
  const blend=smoothstep(.72,1,segment);
  const mix=(a,b,t)=>THREE.MathUtils.lerp(a,b,t);
  const camX=mix(current.x,next.x,blend), camY=mix(current.y,next.y,blend), camZ=mix(current.z,next.z,blend);
  const desiredCamera=new THREE.Vector3(shipRoot.position.x+camX,camY,z+camZ);
  const targetLook=new THREE.Vector3(
    shipRoot.position.x+mix(-.45,.1,blend),
    mix(current.lookY,next.lookY,blend),
    z+mix(current.lookZ,next.lookZ,blend)
  );
  // Scroll velocity adds a controlled bank and a tiny dolly accent without snapping.
  const scrollDelta=targetProgress-scrollProgress;
  const travelBank=THREE.MathUtils.clamp(scrollDelta*1.7,-.11,.11);
  const transitionDolly=transitionPulse*.9;
  desiredCamera.z+=transitionDolly;
  dampVector(camera.position,desiredCamera,reducedMotion?20:3.1,dt);
  dampVector(cameraLook,targetLook,reducedMotion?20:3.6,dt);
  camera.fov=THREE.MathUtils.damp(camera.fov,current.fov,reducedMotion?20:2.4,dt);
  camera.updateProjectionMatrix();
  camera.lookAt(cameraLook);
  camera.rotation.z += THREE.MathUtils.damp(0,current.roll+travelBank,reducedMotion?20:2.5,dt);

  // Blend colour, fog, water and key light through each stage instead of hard-switching.
  const lookA=stageLooks[chapterIndex], lookB=stageLooks[Math.min(5,chapterIndex+1)];
  const moodT=smoothstep(.48,1,segment);
  const bgA=new THREE.Color(lookA.sky), bgB=new THREE.Color(lookB.sky);
  const seaA=new THREE.Color(lookA.sea), seaB=new THREE.Color(lookB.sea);
  scene.background.copy(bgA).lerp(bgB,moodT);
  scene.fog.color.copy(bgA).lerp(bgB,moodT);
  scene.fog.density=THREE.MathUtils.lerp(lookA.fog,lookB.fog,moodT);
  seaMaterial.color.copy(seaA).lerp(seaB,moodT);
  sun.color.set(lookA.light).lerp(new THREE.Color(lookB.light),moodT);
  sun.intensity=THREE.MathUtils.lerp(chapterIndex===2?1.15:3.1,chapterIndex===4?1.0:2.8,moodT);

  // Storm and deep-sea landmarks now emerge and recede smoothly around their chapters.
  const stormWeight=smoothstep(1.75,2.12,journey)*(1-smoothstep(2.78,3.12,journey));
  stormGroup.visible=stormWeight>.015;
  stormGroup.position.x=-5;
  stormGroup.children.forEach((obj,i)=>{if(obj.material && 'opacity' in obj.material){obj.material.transparent=true;obj.material.opacity=obj===lightning?(Math.sin(time*8)>.88?stormWeight:.02):stormWeight*.9;}});
  lightning.material.opacity=stormWeight>0.05 && Math.sin(time*8)>0.88 ? stormWeight : 0;
  const monsterWeight=smoothstep(3.65,4.1,journey)*(1-smoothstep(4.8,5.05,journey));
  leviathan.visible=monsterWeight>.01;
  const monsterTarget=new THREE.Vector3(-4+Math.sin(time)*.45,-1.0+Math.sin(time*1.6)*.22,-118-scrollProgress*1.5);
  leviathan.position.lerp(monsterTarget,1-Math.exp(-2.5*dt));
  const monsterScale=.1+monsterWeight*.9;
  leviathan.scale.lerp(new THREE.Vector3(monsterScale,monsterScale,monsterScale),1-Math.exp(-3*dt));

  // Waves and wake stay attached to the vessel, reinforcing forward motion.
  const pos=seaGeometry.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=seaBase[i*3], y=seaBase[i*3+1], zz=seaBase[i*3+2];
    pos.array[i*3+1]=y + Math.sin(x*.075+time*1.2)*.22 + Math.cos(zz*.09-time*.8)*.16;
  }
  pos.needsUpdate=true; seaGeometry.computeVertexNormals();
  waveMats.forEach((w,i)=>{w.position.z=z-1.5-i*1.7;w.position.x=shipRoot.position.x+Math.sin(time+i)*1.1;w.material.opacity=(.18+Math.sin(time*1.5+i)*.06)*(1-transitionPulse*.35);});
  clouds.forEach((c,i)=>{c.position.x += Math.sin(time*.1+i)*.0015;c.position.z += Math.cos(time*.09+i)*.001;});
  birds.forEach((b,i)=>{b.position.x+=Math.sin(time*b.userData.speed+b.userData.phase)*.003;b.position.y+=Math.sin(time*1.2+b.userData.phase)*.002;b.rotation.z=Math.sin(time*2+b.userData.phase)*.08;});
  fish.forEach((f,i)=>{f.position.z=-10-((i*11+time*2)%135);f.position.x=Math.sin(time*.6+f.userData.phase)*9;f.position.y=f.userData.baseY+Math.sin(time*2+f.userData.phase)*.09;f.rotation.y=Math.sin(time+f.userData.phase)*.35;});
  renderer.render(scene,camera);
}
const clock=new THREE.Clock();
animate();
window.addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
});

// Small wave wipe for anchor navigation; scrolling remains the primary journey control.
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const target=document.querySelector(a.getAttribute('href'));if(!target)return;
  e.preventDefault();$('#wipe').classList.add('active');
  setTimeout(()=>{target.scrollIntoView({behavior:reducedMotion?'auto':'smooth'});history.replaceState(null,'',a.getAttribute('href'));},380);
  setTimeout(()=>$('#wipe').classList.remove('active'),1250);
}));

const modal=$('#modal');
$('#registerBtn').addEventListener('click',()=>modal.classList.add('open'));
$('#modalClose').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('open')});
$('#registerForm').addEventListener('submit',e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  const entries=JSON.parse(sessionStorage.getItem('bth-demo-registrations')||'[]');
  entries.push({...data,createdAt:new Date().toISOString()});sessionStorage.setItem('bth-demo-registrations',JSON.stringify(entries));
  $('#formMessage').textContent=`Thanks, ${data.name.split(' ')[0]}. Your demo entry is saved in this browser session only.`;
  e.currentTarget.reset();
});
