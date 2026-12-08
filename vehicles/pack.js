// Pack « Lunar Vehicles Mobile » : code d'origine du zip, passé en script classique (sans import/export).
// Modèles GLB dans ce dossier. Tests : vehicles/tests.html (les 12 tests du pack, lancés dans le navigateur).
window.VP = (() => {
'use strict';
// ---- catalog.js (pack d'origine) ----
// Same keys, prices and units as Lunar_Game_Systems. +Z is forward; y=0 ground.
const VEHICLES = Object.freeze({
 push:{name:'Balayeuse poussée',price:300,width:1.35,capacity:100,rate:2,speed:3,acceleration:3,brake:5,turn:1.9,brushOffset:.53,eye:[0,1.65,-1.05]},
 ride:{name:'Autoportée',price:1000,width:1.98,capacity:500,rate:5,speed:7,acceleration:3.7,brake:6,turn:1.35,brushOffset:1.2,eye:[0,1.66,.15]},
 crew:{name:'Transport équipage',price:2000,width:0,capacity:0,rate:0,speed:12,acceleration:3.2,brake:6,turn:.92,brushOffset:0,eye:[0,1.92,1.35]},
 lunar:{name:'Balayeuse lunaire',price:2500,width:2.8,capacity:1200,rate:12,speed:9,acceleration:2.6,brake:5,turn:1.0,brushOffset:1.82,eye:[0,2.01,.85]},
 mega:{name:'Méga aspirateur',price:6000,width:3.7,capacity:3000,rate:25,speed:8,acceleration:1.9,brake:4.5,turn:.78,brushOffset:2.5,eye:[0,2.48,1.42]}
});
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
// ---- model-index.js (pack d'origine) ----
const MODELS = {
 push: [
  {url:'vehicles/push_lod0.glb',...{"triangles":8044,"meshes":8,"bytes":107560,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.19,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.13,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.19,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.13,"steer":false}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
  {url:'vehicles/push_lod1.glb',...{"triangles":1980,"meshes":8,"bytes":39912,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.19,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.13,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.19,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.13,"steer":false}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
 ],
 ride: [
  {url:'vehicles/ride_lod0.glb',...{"triangles":9128,"meshes":8,"bytes":118916,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.34,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.34,"steer":true},{"node":"wheel_2","pivot":"steer_2","radius":0.34,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.34,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
  {url:'vehicles/ride_lod1.glb',...{"triangles":2736,"meshes":8,"bytes":56904,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.34,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.34,"steer":true},{"node":"wheel_2","pivot":"steer_2","radius":0.34,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.34,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
 ],
 crew: [
  {url:'vehicles/crew_lod0.glb',...{"triangles":9900,"meshes":9,"bytes":92812,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.49,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.49,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.49,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.49,"steer":false},{"node":"wheel_4","pivot":"steer_4","radius":0.49,"steer":true},{"node":"wheel_5","pivot":"steer_5","radius":0.49,"steer":true}],"brushes":[]}},
  {url:'vehicles/crew_lod1.glb',...{"triangles":3228,"meshes":9,"bytes":61388,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.49,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.49,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.49,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.49,"steer":false},{"node":"wheel_4","pivot":"steer_4","radius":0.49,"steer":true},{"node":"wheel_5","pivot":"steer_5","radius":0.49,"steer":true}],"brushes":[]}},
 ],
 lunar: [
  {url:'vehicles/lunar_lod0.glb',...{"triangles":9572,"meshes":9,"bytes":130600,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.47,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.47,"steer":true},{"node":"wheel_2","pivot":"steer_2","radius":0.47,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.47,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
  {url:'vehicles/lunar_lod1.glb',...{"triangles":3196,"meshes":9,"bytes":68996,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.47,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.47,"steer":true},{"node":"wheel_2","pivot":"steer_2","radius":0.47,"steer":false},{"node":"wheel_3","pivot":"steer_3","radius":0.47,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
 ],
 mega: [
  {url:'vehicles/mega_lod0.glb',...{"triangles":12632,"meshes":11,"bytes":141228,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.62,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.62,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.62,"steer":true},{"node":"wheel_3","pivot":"steer_3","radius":0.62,"steer":false},{"node":"wheel_4","pivot":"steer_4","radius":0.62,"steer":false},{"node":"wheel_5","pivot":"steer_5","radius":0.62,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
  {url:'vehicles/mega_lod1.glb',...{"triangles":3952,"meshes":11,"bytes":77144,"wheels":[{"node":"wheel_0","pivot":"steer_0","radius":0.62,"steer":false},{"node":"wheel_1","pivot":"steer_1","radius":0.62,"steer":false},{"node":"wheel_2","pivot":"steer_2","radius":0.62,"steer":true},{"node":"wheel_3","pivot":"steer_3","radius":0.62,"steer":false},{"node":"wheel_4","pivot":"steer_4","radius":0.62,"steer":false},{"node":"wheel_5","pivot":"steer_5","radius":0.62,"steer":true}],"brushes":[{"node":"brush_0","direction":1},{"node":"brush_1","direction":-1}]}},
 ],
};
// ---- drive.js (pack d'origine) ----
const approach=(a,b,d)=>a+clamp(b-a,-d,d);
const finite=(n,d=0)=>Number.isFinite(n)?n:d;
// Mutates ONLY authoritative vehicle v. No wallet, spawn, input or second terrain.
// terrain.clean(x,z,width,limit) must return mass removed from shared terrain.
// canMove({x,z,yaw}, v) may reject movement (optional footprint collision adapter).
function stepVehicle(v, input={}, dt, terrain, canMove=()=>true) {
 const d=Object.hasOwn(VEHICLES,v.type)?VEHICLES[v.type]:null;
 if(!d||!Number.isFinite(dt)||dt<=0||!terrain||!(terrain.size>0))return false;
 let remaining=Math.min(dt,.25); const throttle=clamp(finite(input.throttle),-1,1),steer=clamp(finite(input.steer),-1,1);
 v.speed=clamp(finite(v.speed),-d.speed*.4,d.speed);v.steer=clamp(finite(v.steer),-1,1);v.dust=clamp(finite(v.dust),0,d.capacity);v.budget=Math.max(0,finite(v.budget));v.yaw=finite(v.yaw);
 v.cleaning=Boolean(input.clean)&&d.rate>0&&v.dust<d.capacity-1e-8;
 if(!v.cleaning)v.budget=0;
 while(remaining>1e-9){
  const h=Math.min(remaining,1/60);remaining-=h;
  const target=input.brake?0:throttle*d.speed*(throttle<0?.4:1);
  v.speed=approach(v.speed,target,(input.brake||Math.abs(target)<Math.abs(v.speed)||target*v.speed<0?d.brake:d.acceleration)*h);
  v.steer=approach(v.steer,steer,h*4);
  const oldYaw=v.yaw,oldX=v.x,oldZ=v.z;
  const yaw=oldYaw+v.steer*d.turn*clamp(v.speed/(d.speed*.35),-1,1)*h;
  const edge=Math.max(0,terrain.size/2-.2);
  const x=clamp(oldX+Math.sin(yaw)*v.speed*h,-edge,edge),z=clamp(oldZ+Math.cos(yaw)*v.speed*h,-edge,edge);
  if(canMove({x,z,yaw},v)){v.x=x;v.z=z;v.yaw=yaw;}else v.speed=0;
  if(v.cleaning&&v.dust<d.capacity-1e-8){
    v.budget=Math.min(Math.max(d.rate,finite(terrain.pixelMass)),v.budget+d.rate*h);
    // Sweep ahead of chassis, sampling the actual path (also supports reversing).
    const ax=oldX+Math.sin(oldYaw)*d.brushOffset,az=oldZ+Math.cos(oldYaw)*d.brushOffset;
    const bx=v.x+Math.sin(v.yaw)*d.brushOffset,bz=v.z+Math.cos(v.yaw)*d.brushOffset;
    const samples=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/Math.max(.05,d.width*.2)));
    for(let i=1;i<=samples;i++){
      const limit=Math.min(v.budget,d.capacity-v.dust);if(limit<=0||limit+1e-10<finite(terrain.pixelMass))break;
      const t=i/samples,kg=terrain.clean(ax+(bx-ax)*t,az+(bz-az)*t,d.width,limit);
      if(!Number.isFinite(kg)||kg<0||kg>limit+1e-8)throw Error('Contrat terrain.clean invalide');
      v.dust=Math.min(d.capacity,v.dust+kg);v.budget=Math.max(0,v.budget-kg);
    }
  }
 }
 if(v.dust>=d.capacity-1e-8){v.cleaning=false;v.budget=0;}
 return true;
}
// Drop-in alternative to Fleet.drive from the previous pack; keeps authorization.
function driveFleetVehicle(fleet,id,playerId,input,dt,canMove){
 const v=fleet.vehicles.get(id);if(!v||typeof playerId!=='string'||!playerId||v.driver!==playerId)return false;
 return stepVehicle(v,input,dt,fleet.terrain,canMove);
}
// ---- touch.js (pack d'origine) ----
// Optional DOM touch controller. No dependencies; works with pointer events and keyboard.
function attachVehicleControls(root,onChange=()=>{}){
 const state={throttle:0,steer:0,clean:false,brake:false};const active=new Map();const keys=new Set();let clean=false;
 const read=()=>{const actions=new Set([...active.values(),...keys]);state.throttle=Number(actions.has('forward'))-Number(actions.has('reverse'));state.steer=Number(actions.has('right'))-Number(actions.has('left'));state.brake=actions.has('brake');state.clean=clean;onChange({...state});};
 const keyMap={KeyW:'forward',KeyZ:'forward',ArrowUp:'forward',KeyS:'reverse',ArrowDown:'reverse',KeyA:'left',KeyQ:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'brake'};
 const down=e=>{if(e.target instanceof HTMLElement&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.code==='KeyC'&&!e.repeat){clean=!clean;read();return;}const a=keyMap[e.code];if(a){e.preventDefault();keys.add(a);read();}};
 const up=e=>{const a=keyMap[e.code];if(a){keys.delete(a);read();}};
 const release=e=>{active.delete(e.pointerId);read();};
 const pointer=e=>{const b=e.target.closest('[data-vehicle-action]');if(!b||!root.contains(b))return;e.preventDefault();const a=b.dataset.vehicleAction;if(a==='clean'){clean=!clean;b.setAttribute('aria-pressed',String(clean));}else{active.set(e.pointerId,a);try{b.setPointerCapture(e.pointerId);}catch{}}read();};
 const reset=()=>{active.clear();keys.clear();read();};
 root.addEventListener('pointerdown',pointer);for(const n of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(n,release);window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',reset);
 return {state,dispose(){root.removeEventListener('pointerdown',pointer);for(const n of ['pointerup','pointercancel','lostpointercapture'])root.removeEventListener(n,release);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',reset);reset();}};
}
// ---- visuals.js (pack d'origine) ----
// Dependency injection: use the project's installed Three and GLTFLoader.
// Cache GLB templates; clones share geometry/materials but keep independent transforms.
class VehicleAssets {
 constructor(THREE,loader){this.THREE=THREE;this.loader=loader;this.cache=new Map();this.instances=new Set();this.disposed=false;}
 load(type,lod=1){
  if(this.disposed)return Promise.reject(Error('VehicleAssets disposed'));
  const spec=Object.hasOwn(MODELS,type)?MODELS[type][lod]:null;if(!spec)return Promise.reject(Error('Unknown vehicle / LOD'));
  const key=`${type}:${lod}`;
  if(!this.cache.has(key))this.cache.set(key,this.loader.loadAsync(spec.url).then(g=>{if(this.disposed){disposeTree(g.scene);throw Error('VehicleAssets disposed');}return g.scene;}).catch(e=>{this.cache.delete(key);throw e;}));
  return this.cache.get(key);
 }
 async create(type,{quality='mobile'}={}){
  const mobile=quality==='mobile';const levels=mobile?[1]:[0,1];
  const models=await Promise.all(levels.map(async lod=>({lod,root:(await this.load(type,lod)).clone(true),spec:MODELS[type][lod]})));
  if(this.disposed)throw Error('VehicleAssets disposed');
  const instance=new VehicleVisual(this.THREE,type,models);this.instances.add(instance);return instance;
 }
 remove(instance){instance.root.removeFromParent();this.instances.delete(instance);}
 async dispose(){this.disposed=true;for(const x of this.instances)x.root.removeFromParent();this.instances.clear();const pending=[...this.cache.values()];this.cache.clear();for(const result of await Promise.allSettled(pending))if(result.status==='fulfilled')disposeTree(result.value);}
}
function disposeTree(root){const geo=new Set(),mats=new Set();root.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m);}});for(const g of geo)g.dispose();for(const m of mats)m?.dispose();}
class VehicleVisual {
 constructor(T,type,models){this.type=type;this.root=new T.Group();this.root.name=`vehicle:${type}`;this.models=models;this.wheelAngle=0;this.brushAngle=0;this.currentLOD=models.at(-1).lod;
  for(const m of models){this.root.add(m.root);m.root.visible=m.lod===this.currentLOD;
   m.wheels=m.spec.wheels.map(w=>({...w,mesh:m.root.getObjectByName(w.node),pivotMesh:m.root.getObjectByName(w.pivot)}));m.brushes=m.spec.brushes.map(b=>({...b,mesh:m.root.getObjectByName(b.node)}));
   if(m.wheels.some(w=>!w.mesh||!w.pivotMesh)||m.brushes.some(b=>!b.mesh))throw Error('GLB animation nodes missing');
   m.root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});
  }
 }
 update(v,dt,{distance=0,groundY=0}={}){
  dt=clamp(Number.isFinite(dt)?dt:0,0,.1);const speed=Number.isFinite(v.speed)?v.speed:0;
  this.root.position.set(v.x,groundY,v.z);this.root.rotation.y=v.yaw||0;
  // Hysteresis prevents LOD flicker near threshold. Mobile only loads compact mesh.
  if(this.models.length>1){if(distance<18)this.currentLOD=0;else if(distance>24)this.currentLOD=1;}
  this.wheelAngle+=speed*dt; if(v.cleaning)this.brushAngle=(this.brushAngle+dt*13)%(Math.PI*2);
  for(const m of this.models){m.root.visible=m.lod===this.currentLOD;if(!m.root.visible)continue;
   for(const w of m.wheels){w.mesh.rotation.x=(this.wheelAngle/w.radius)%(Math.PI*2);w.pivotMesh.rotation.y=w.steer?clamp(v.steer||0,-1,1)*.52:0;}
   for(const b of m.brushes)b.mesh.rotation.y=this.brushAngle*b.direction;
  }
 }
 get eye(){return VEHICLES[this.type].eye;}
}
// ---- lecteur GLB minimal : remplace GLTFLoader (absent du build sans modules de Three 0.160) ----
class MiniGLB {
 constructor(T){this.T=T;}
 async loadAsync(url){const r=await fetch(url);if(!r.ok)throw Error('GLB '+r.status+' '+url);return {scene:this.parse(await r.arrayBuffer())};}
 parse(buf){
  const T=this.T,dv=new DataView(buf);if(dv.getUint32(0,true)!==0x46546C67)throw Error('pas un GLB');
  let o=12,json=null,bin=null;while(o<buf.byteLength){const len=dv.getUint32(o,true),type=dv.getUint32(o+4,true);if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,len)));else if(type===0x004E4942)bin=buf.slice(o+8,o+8+len);o+=8+len;}
  const TA={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},NC={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
  const acc=i=>{const a=json.accessors[i],bv=json.bufferViews[a.bufferView],C=TA[a.componentType],n=NC[a.type];if(bv.byteStride&&bv.byteStride!==n*C.BYTES_PER_ELEMENT)throw Error('stride non géré');return new T.BufferAttribute(new C(bin,(bv.byteOffset||0)+(a.byteOffset||0),a.count*n).slice(),n,!!a.normalized);};
  const mats=(json.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1],mm=new T.MeshStandardMaterial({vertexColors:true,color:new T.Color(c[0],c[1],c[2]),roughness:p.roughnessFactor??1,metalness:p.metallicFactor??1,transparent:c[3]<1,opacity:c[3]});if(m.emissiveFactor)mm.emissive=new T.Color(...m.emissiveFactor);mm.name=m.name||'';return mm;});
  const A={POSITION:'position',NORMAL:'normal',COLOR_0:'color',TEXCOORD_0:'uv'};
  const meshes=(json.meshes||[]).map(m=>m.primitives.map(p=>{const g=new T.BufferGeometry();for(const[k,v]of Object.entries(p.attributes))if(A[k])g.setAttribute(A[k],acc(v));if(p.indices!==undefined)g.setIndex(acc(p.indices));if(!p.attributes.NORMAL)g.computeVertexNormals();g.computeBoundingSphere();return {g,m:mats[p.material]||new T.MeshStandardMaterial({vertexColors:true})};}));
  const node=i=>{const n=json.nodes[i],pr=n.mesh!==undefined?meshes[n.mesh]:null;let obj;
   if(pr&&pr.length===1)obj=new T.Mesh(pr[0].g,pr[0].m);else{obj=new T.Group();if(pr)for(const p of pr)obj.add(new T.Mesh(p.g,p.m));}
   obj.name=n.name||'';if(n.matrix)new T.Matrix4().fromArray(n.matrix).decompose(obj.position,obj.quaternion,obj.scale);else{if(n.translation)obj.position.fromArray(n.translation);if(n.rotation)obj.quaternion.fromArray(n.rotation);if(n.scale)obj.scale.fromArray(n.scale);}
   for(const c of n.children||[])obj.add(node(c));return obj;};
  const root=new T.Group();for(const i of json.scenes[json.scene||0].nodes)root.add(node(i));return root;
 }
}
return {VEHICLES, clamp, MODELS, stepVehicle, driveFleetVehicle, attachVehicleControls, VehicleAssets, VehicleVisual, MiniGLB};
})();
