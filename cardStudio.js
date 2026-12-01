import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { studio } from "./ModelStudio.js";

const cards = new Set();
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const lowPower = matchMedia("(max-width: 780px), (pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4;
const frameInterval = 1000 / (lowPower ? 30 : 60);
let context, camera, raf = 0, last = 0;

function createModel(kind) {
  const root = new T.Group();
  const metal = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness });
  const gold=metal(0xdbab4b,.79,.26), steel=metal(0xb0c4c3,.76,.29), dark=metal(0x293d42,.29,.39);
  const teal=metal(0x218d80,.38,.32), ivory=metal(0xe7e0ca,.07,.65), blue=metal(0x4281a2,.48,.28);
  let animate = () => {};
  function mesh(g,m,x=0,y=0,z=0,parent=root) {
    const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj;
  }
  function box(w,h,d,m,x=0,y=0,z=0,r=.045,parent=root) {
    return mesh(new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z,parent);
  }
  function ring(r,t,m,x=0,y=0,z=0,parent=root) {
    return mesh(new T.TorusGeometry(r,t,10,64),m,x,y,z,parent);
  }
  function sphere(r,m,x,y,z) {return mesh(new T.SphereGeometry(r,24,16),m,x,y,z);}
  function tube(points,r,m,parent=root) {
    const vectors=points.map(p=>p?.isVector3?p:new T.Vector3(...p));
    return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(vectors),32,r,8,false),m,0,0,0,parent);
  }
  function star(radius,depth,m,z,parent=root) {
    const shape=new T.Shape();
    for(let n=0;n<10;n++){const a=Math.PI/2+n*Math.PI/5, r=n%2?radius*.47:radius;shape[n?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));}
    shape.closePath();
    return mesh(new T.ExtrudeGeometry(shape,{depth,bevelSegments:3,bevelThickness:.035,bevelSize:.024}),m,0,0,z,parent);
  }
  if(kind==="rating" || kind==="coin") {
    const medal=new T.Group();root.add(medal);medal.scale.setScalar(.68);
    const coin=mesh(new T.CylinderGeometry(.73,.73,.18,64),gold,0,0,0,medal);coin.rotation.x=Math.PI/2;
    ring(.69,.035,gold,0,0,.105,medal);
    star(.48,.13,gold,.09,medal);
    const orbit=new T.Group();orbit.rotation.x=1.05;medal.add(orbit);
    orbit.add(new T.Mesh(new T.TorusGeometry(1.38,.026,12,112),new T.MeshPhysicalMaterial({color:0x44b67d,metalness:.42,roughness:.23,transparent:true,opacity:.76,clearcoat:1})));
    const satellites=[];
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5, satellite=star(.12,.045,i%2?steel:gold,0,orbit);
      satellite.position.set(Math.cos(a)*1.38,Math.sin(a)*1.38,.02);satellites.push(satellite);
    }
    animate=t=>{medal.rotation.y=.32*Math.sin(t*.8);medal.rotation.x=.1*Math.sin(t*.45);orbit.rotation.z=t*.48;orbit.rotation.x=1.05+.1*Math.sin(t*.4);satellites.forEach((s,i)=>{s.rotation.z=-t*.48;s.rotation.y=t*.8+i*.2;});};
  } else if(kind==="star") {star(.88,.17,gold,0);box(.18,.28,.17,steel,0,-.69);box(1.02,.22,.60,dark,0,-.89);}
  else if(kind==="reviews" || kind==="bars") {
    const orb=new T.Group();root.add(orb);orb.scale.setScalar(.74);
    const glass=new T.MeshPhysicalMaterial({color:0xc8f5df,roughness:.08,metalness:.02,transparent:true,opacity:.36,clearcoat:1,clearcoatRoughness:.04,depthWrite:false,envMapIntensity:1.4});
    const shell=mesh(new T.SphereGeometry(.77,40,40),glass,0,0,0,orb);shell.renderOrder=2;
    const coreMat=new T.MeshStandardMaterial({color:0x18a965,emissive:0x08683f,emissiveIntensity:.55,metalness:.24,roughness:.22});
    const core=mesh(new T.SphereGeometry(.43,36,36),coreMat,0,0,0,orb);
    const orbiters=[];
    const definitions=[[1.06,.45,.05,6],[1.24,-.72,.42,5],[1.42,1.06,-.36,4]];
    definitions.forEach(([radius,tiltX,tiltY,count],ringIndex)=>{
      const track=new T.Group();track.rotation.set(tiltX,tiltY,ringIndex*.24);orb.add(track);
      track.add(new T.Mesh(new T.TorusGeometry(radius,.012,8,96),new T.MeshBasicMaterial({color:ringIndex===1?0xc28b36:0x42b986,transparent:true,opacity:.48})));
      for(let i=0;i<count;i++){
        const dot=mesh(new T.SphereGeometry(ringIndex===2?.095:.12,18,18),ringIndex===1?gold:ringIndex===2?ivory:teal,Math.cos(i*Math.PI*2/count)*radius,Math.sin(i*Math.PI*2/count)*radius,0,track);
        orbiters.push(dot);
      }
      orbiters.push({track,phase:ringIndex*.7,speed:ringIndex%2?.42:-.58});
    });
    animate=t=>{orb.rotation.y=.18*Math.sin(t*.45);orb.rotation.x=.08*Math.sin(t*.7);core.scale.setScalar(1+.045*Math.sin(t*2.3));core.rotation.y=t*.32;shell.scale.setScalar(1+.025*Math.sin(t*1.4));orbiters.forEach(o=>{if(o.track)o.track.rotation.z=o.phase+t*o.speed;});};
  } else if(kind==="modalities" || kind==="dna") {
    const helix=new T.Group();root.add(helix);helix.scale.setScalar(.93);
    const pairs=23,turns=3.1,radius=.54,spacing=.094;
    const point=(u,phase)=>new T.Vector3(Math.cos(u*turns*Math.PI*2+phase)*radius,(u-.5)*spacing*(pairs-1),Math.sin(u*turns*Math.PI*2+phase)*radius);
    [0,Math.PI].forEach((phase,index)=>{const pts=[];for(let j=0;j<=220;j++)pts.push(point(j/220,phase));tube(pts,.034,index?blue:teal,helix);});
    const rungGeometry=new T.CylinderGeometry(.026,.026,1,10),rungMaterial=new T.MeshStandardMaterial({color:0xa7e3c6,metalness:.3,roughness:.28});
    const beadGeometry=new T.SphereGeometry(.09,18,18),goldBead=new T.MeshStandardMaterial({color:0xe9ae3d,metalness:.8,roughness:.22}),mintBead=new T.MeshStandardMaterial({color:0xc8f4df,metalness:.28,roughness:.2});
    const beads=[];const axis=new T.Vector3(0,1,0);
    for(let i=0;i<pairs;i++){
      const u=i/(pairs-1),a=point(u,0),b=point(u,Math.PI),direction=a.clone().sub(b);
      const rung=new T.Mesh(rungGeometry,rungMaterial);rung.position.copy(a).add(b).multiplyScalar(.5);rung.quaternion.setFromUnitVectors(axis,direction.clone().normalize());rung.scale.y=direction.length();helix.add(rung);
      const beadA=new T.Mesh(beadGeometry,goldBead),beadB=new T.Mesh(beadGeometry,mintBead);beadA.position.copy(a);beadB.position.copy(b);helix.add(beadA,beadB);beads.push(beadA,beadB);
    }
    animate=t=>{helix.rotation.y=t*.5;helix.rotation.x=.08*Math.sin(t*.65);beads.forEach((bead,i)=>bead.scale.setScalar(.82+.18*(.5+.5*Math.sin(t*2.4-Math.floor(i/2)*.6))));};
  } else if(kind==="gimbal" || kind==="neuro") {
    const outer=ring(.81,.056,steel), middle=ring(.61,.053,blue,0,0,0,outer), inner=ring(.39,.044,gold,0,0,0,middle);
    sphere(.20,kind==="neuro"?teal:gold,0,0,0);
    animate=t=>{outer.rotation.y=.43+.45*Math.sin(t*.6);middle.rotation.x=.7+t*.48;inner.rotation.y=t*.72;};
  } else if(kind==="pain" || kind==="scan") {
    // Two ruled leaves meet at the pivot of a clinical goniometer.
    const blade=new T.Group();root.add(blade);
    box(.25,1.01,.09,steel,0,.38,0);box(.25,1.00,.09,teal,0,-.44,.1,.035,blade);
    for(let i=0;i<8;i++){
      box(i%2?.06:.10,.017,.016,dark,-.054,.16+i*.10,.061);
      box(i%2?.06:.10,.017,.016,ivory,-.054,-.19-i*.10,.162,.008,blade);
    }
    ring(.31,.055,steel,0,0,.1);sphere(.12,gold,0,0,.17);
    root.rotation.z=-.37;
    animate=t=>{blade.rotation.z=.37+.53*(1+Math.sin(t*1.05));};
  } else if(kind==="rehab") {
    for(let i=0;i<3;i++)box(.52,.23+i*.20,.82,teal,(i-1)*.52,-.55+i*.10);
    for(const z of [-.43,.43]){
      tube([[-.75,-.55,z],[-.75,.35,z],[-.53,.47,z],[.58,.78,z],[.78,.71,z],[.78,-.22,z]],.043,steel);
    }
  } else if(kind==="ages") {
    for(const [x,h] of [[-.42,1.15],[.27,.82]]){
      tube([[x,-.75,0],[x,h-.69,0],[x+.03,h-.48,0],[x+.22,h-.44,0],[x+.30,h-.53,0]],.059,steel);
      box(.28,.12,.16,teal,x+.18,h-.46);box(.17,.13,.17,dark,x,-.76);
    }
  } else if(kind==="hands") {
    const pad=box(1.45,.28,.89,teal,0,-.39,0,.12);pad.rotation.x=.2;
    for(const x of [-.42,0,.42])tube([[x,-.14,0],[x+.08,.11,0],[x-.045,.37,0],[x+.08,.58,0]],.040,gold);
  } else if(kind==="water") {
    box(1.64,.26,1.16,blue,0,-.56,0,.12);
    for(const x of [-.36,.36])tube([[x,-.49,.27],[x,.46,.27],[x,.66,.12],[x,.60,-.17],[x,.18,-.24]],.061,steel);
    for(const y of [-.25,.0,.25])box(.72,.069,.09,steel,0,y,.27);
  } else if(kind==="duo") {
    tube([[-.56,.80,0],[-.62,.27,0],[-.42,-.05,0],[0,-.26,0],[.40,-.05,0],[.55,.27,0],[.49,.80,0]],.062,steel);
    for(const x of [-.56,.49])sphere(.11,dark,x,.80,0);
    tube([[0,-.23,0],[.03,-.62,.03],[.37,-.75,.08],[.68,-.53,.13],[.69,-.25,.18]],.083,teal);
    const bell=mesh(new T.CylinderGeometry(.215,.19,.13,32),steel,.69,-.15,.19);bell.rotation.x=Math.PI/2;
    ring(.16,.025,dark,.69,-.15,.27);
  } else if(kind==="ring") {
    box(1.54,1.08,.48,teal,0,-.12,0,.14);
    tube([[-.30,.46,0],[-.30,.68,0],[0,.73,0],[.30,.68,0],[.30,.46,0]],.078,dark);
    box(.54,.15,.045,ivory,0,-.12,.26);box(.16,.54,.045,ivory,0,-.12,.263);
    for(const x of [-.53,.53])box(.13,.19,.06,steel,x,.32,.23);
  }
  return {root,animate};
}

function renderEntry(entry, time) {
  if (!context || context.renderer.getContext()?.isContextLost?.()) return;
  const { root, animate } = entry.model;
  root.visible = true;
  const targetX = motion.matches ? 0 : Number.parseFloat(entry.host.style.getPropertyValue("--pointer-x")) || 0;
  const targetY = motion.matches ? 0 : Number.parseFloat(entry.host.style.getPropertyValue("--pointer-y")) || 0;
  entry.pointerX += (targetX - entry.pointerX) * 0.14;
  entry.pointerY += (targetY - entry.pointerY) * 0.14;
  root.rotation.y = 0.23 * Math.sin(time * 0.8) + entry.pointerX * 0.3;
  root.rotation.x = entry.pointerY * 0.18;
  animate(time);
  context.renderer.render(context.scene, camera);
  entry.surface.clearRect(0, 0, 256, 256);
  entry.surface.drawImage(context.renderer.domElement, 0, 0, 256, 256);
  root.visible = false;
  entry.host.dataset.rendered = "true";
  entry.host.removeAttribute("data-loading");
  entry.host.removeAttribute("data-fallback");
}

function draw(t) {
  raf = 0;
  if (document.hidden) return;
  const active = [...cards].filter(entry => entry.visible);
  if (!active.length) return;
  // Keep desktop models smooth while capping mobile and low-core devices at 30 fps.
  if (motion.matches || t-last>=frameInterval-1) {
    last=t;
    const time=motion.matches?0:t/1000;
    for(const entry of active){
      renderEntry(entry,time);
    }
  }
  if(!motion.matches) schedule();
}
function schedule(){if(!raf && !document.hidden)raf=requestAnimationFrame(draw);}

export function register(host,kind) {
  const output=document.createElement("canvas");
  output.width=output.height=256;
  const surface=output.getContext("2d");
  if(!surface) throw Error("Canvas unavailable");
  if(!context){
    context=studio({ preserveDrawingBuffer: true, powerPreference: "high-performance" });
    context.renderer.setPixelRatio(1);context.renderer.setSize(256,256,false);
    camera=new T.OrthographicCamera(-1.13,1.13,1.13,-1.13,.1,20);
    camera.position.set(1.35,.82,4.6);camera.lookAt(0,0,0);
    motion.addEventListener("change",schedule);document.addEventListener("visibilitychange",schedule);
  }
  const model=createModel(kind);
  model.root.visible=false;context.scene.add(model.root);
  host.appendChild(output);
  const entry={host,surface,model,visible:false,pointerX:0,pointerY:0};cards.add(entry);
  renderEntry(entry, motion.matches ? 0 : performance.now() / 1000);
  return {
    show(visible){entry.visible=visible;schedule();},
    remove(){
      cards.delete(entry);output.remove();host.removeAttribute("data-rendered");
      context.scene.remove(model.root);
      const materials=new Set();model.root.traverse(obj=>{obj.geometry?.dispose();if(obj.material)materials.add(obj.material);});
      materials.forEach(mat=>mat.dispose());
      if(!cards.size){
        cancelAnimationFrame(raf);raf=0;
        motion.removeEventListener("change",schedule);document.removeEventListener("visibilitychange",schedule);
        context.dispose();context=null;
      }
    },
  };
}
