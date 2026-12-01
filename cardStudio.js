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
  function tube(points,r,m) {
    return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),m);
  }
  function star(radius,depth,m,z) {
    const shape=new T.Shape();
    for(let n=0;n<10;n++){const a=Math.PI/2+n*Math.PI/5, r=n%2?radius*.47:radius;shape[n?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));}
    shape.closePath();
    return mesh(new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelThickness:.035,bevelSize:.024}),m,0,0,z);
  }
  if(kind==="coin" || kind==="star") {
    if(kind==="coin"){
      const coin=mesh(new T.CylinderGeometry(.87,.87,.20,64),gold);coin.rotation.x=Math.PI/2;
      ring(.75,.038,gold,0,0,.113);
      star(.48,.038,gold,.108);
      const grooves=new T.InstancedMesh(new T.BoxGeometry(.019,.090,.128),steel,60);
      const stamp=new T.Object3D();
      for(let n=0;n<60;n++){const a=n*Math.PI/30;stamp.position.set(.84*Math.cos(a),.84*Math.sin(a),0);stamp.rotation.z=a;stamp.updateMatrix();grooves.setMatrixAt(n,stamp.matrix);}
      root.add(grooves);
    } else {star(.88,.17,gold,0);box(.18,.28,.17,steel,0,-.69);box(1.02,.22,.60,dark,0,-.89);}
    animate=t=>{root.rotation.y=.56*Math.sin(t*.8);};
  } else if(kind==="bars") {
    const heights=[.40,.63,.85,1.20,1.53], bars=[];
    box(1.88,.14,.65,steel,0,-.74,0);
    heights.forEach((h,i)=>bars.push(box(.24,h,.33,teal,(i-2)*.35,0,0)));
    animate=t=>bars.forEach((b,i)=>{b.scale.y=.87+.13*Math.sin(t*1.2+i*.55);b.position.y=-.66+heights[i]*b.scale.y/2;});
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

function draw(t) {
  raf = 0;
  if (document.hidden) return;
  const active = [...cards].filter(entry => entry.visible);
  if (!active.length) return;
  // Keep desktop models smooth while capping mobile and low-core devices at 30 fps.
  if (motion.matches || t-last>=frameInterval-1) {
    last=t;
    for(const entry of active){
      const {root,animate}=entry.model;
      const time=motion.matches?0:t/1000;
      root.visible=true;
      root.rotation.y=.23*Math.sin(time*.8);
      animate(time);
      context.renderer.render(context.scene,camera);
      entry.surface.clearRect(0,0,192,192);
      entry.surface.drawImage(context.renderer.domElement,0,0,192,192);
      root.visible=false;
      entry.host.dataset.rendered="true";
      entry.host.removeAttribute("data-loading");
    }
  }
  if(!motion.matches) schedule();
}
function schedule(){if(!raf && !document.hidden)raf=requestAnimationFrame(draw);}

export function register(host,kind) {
  const output=document.createElement("canvas");
  output.width=output.height=192;
  const surface=output.getContext("2d");
  if(!surface) throw Error("Canvas unavailable");
  if(!context){
    context=studio();
    context.renderer.setPixelRatio(1);context.renderer.setSize(192,192,false);
    camera=new T.OrthographicCamera(-1.13,1.13,1.13,-1.13,.1,20);
    camera.position.set(1.35,.82,4.6);camera.lookAt(0,0,0);
    motion.addEventListener("change",schedule);document.addEventListener("visibilitychange",schedule);
  }
  const model=createModel(kind);
  model.root.visible=false;context.scene.add(model.root);
  host.appendChild(output);
  const entry={host,surface,model,visible:false};cards.add(entry);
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
