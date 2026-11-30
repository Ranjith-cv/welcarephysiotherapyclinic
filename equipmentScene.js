import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { studio } from "./ModelStudio.js";

function equipmentModels() {
  const models = {};
  const polymer = (color, roughness = .48, metalness = .04) => new T.MeshStandardMaterial({ color, roughness, metalness });
  const shell = polymer(0xe4e8e4), graphite = polymer(0x273431), green = polymer(0x188b77);
  const steel = polymer(0xb9cbce, .26, .83), blue = polymer(0x3275a4), fabric = polymer(0xcb8760, .91);
  const screen = polymer(0x122a29), signal = new T.MeshBasicMaterial({ color: 0x54e3bf });
  function model(name) {
    const root = new T.Group();
    models[name] = { root, animate() {} };
    return root;
  }
  function part(parent, geo, material, x=0, y=0, z=0) {
    const mesh = new T.Mesh(geo, material);
    mesh.position.set(x,y,z); parent.add(mesh); return mesh;
  }
  function box(p,w,h,d,r,m,x=0,y=0,z=0) {
    return part(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z);
  }
  function cylinder(p,top,bottom,h,m,x=0,y=0,z=0) {
    return part(p,new T.CylinderGeometry(top,bottom,h,32),m,x,y,z);
  }
  function cord(p,points,rad,m) {
    const curve = new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    return part(p,new T.TubeGeometry(curve,28,rad,7,false),m);
  }
  const probe = model("ultrasound");
  const wand = new T.Group(); probe.add(wand); wand.rotation.z=-.53;
  cylinder(wand,.21,.13,1.2,shell,0,-.04);
  cylinder(wand,.33,.19,.26,green,0,.66);
  cylinder(wand,.32,.33,.08,steel,0,.83);
  for(let i=0;i<3;i++) cylinder(wand,.152,.146,.03,graphite,0,-.38-i*.08);
  cord(wand,[[0,-.65,0],[.08,-.93,.09],[.49,-.98,.18],[.82,-.66,.19],[.92,-.54,.08]],.035,graphite);

  const electro = model("electro");
  box(electro,1.63,1.18,.65,.15,shell);
  box(electro,1.06,.63,.06,.06,graphite,-.15,.13,.335);
  box(electro,.92,.49,.035,.04,screen,-.15,.13,.38);
  cord(electro,[[-.55,.13,.412],[-.36,.13,.412],[-.28,.25,.412],[-.20,-.02,.412],[-.11,.35,.412],[-.03,.13,.412],[.22,.13,.412]],.018,signal);
  for (const y of [.28,-.12]) cylinder(electro,.105,.115,.11,green,.58,y,.36).rotation.x=Math.PI/2;
  for (let i=0;i<4;i++)box(electro,.20,.052,.05,.018,graphite,-.46+i*.29,-.36,.34);
  cord(electro,[[.65,-.4,.18],[.88,-.65,.18],[.61,-.81,.4],[.20,-.72,.62]],.028,graphite);

  const glove=model("glove"), fingers=[];
  box(glove,1.02,.92,.38,.18,graphite,0,-.14);
  box(glove,.85,.72,.13,.12,green,0,-.13,.21);
  box(glove,1.05,.29,.48,.09,graphite,0,-.73);
  for (let i=0;i<4;i++) {
    const joint=new T.Group(); joint.position.set(-.39+i*.26,.28,.02);
    glove.add(joint); fingers.push(joint);
    const len=[.48,.60,.55,.40][i];
    box(joint,.21,len,.23,.09,shell,0,len/2);
    box(joint,.21,.24,.20,.08,graphite,0,len+.085,.04);
    box(joint,.12,len*.68,.06,.025,steel,0,len*.48,.134);
  }
  box(glove,.26,.53,.28,.10,shell,-.56,-.02,.06).rotation.z=-.60;
  models.glove.animate=t=>{fingers.forEach((f,i)=>{f.rotation.x=.10+.44*(1+Math.sin(t*1.7-i*.22));});};

  const needles=model("needle"), handles=[blue,green,fabric];
  for(let i=0;i<3;i++){
    const pin=new T.Group();needles.add(pin);pin.rotation.z=(i-1)*.24-.27;pin.position.x=(i-1)*.34;
    cylinder(pin,.016,.002,1.13,steel,0,-.28);
    cylinder(pin,.052,.042,.65,handles[i],0,.61);
    for(let j=0;j<9;j++)cylinder(pin,.056,.056,.023,steel,0,.33+j*.066);
  }
  const tape=model("tape");
  function reel(x,y,z,m,r) {
    const shape=new T.Shape();shape.absarc(0,0,r,0,Math.PI*2,false);
    const hole=new T.Path();hole.absarc(0,0,r*.49,0,Math.PI*2,true);shape.holes.push(hole);
    part(tape,new T.ExtrudeGeometry(shape,{depth:.41,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.018,bevelThickness:.018,curveSegments:32}),m,x,y,z);
    const core=part(tape,new T.CylinderGeometry(r*.49,r*.49,.42,36,1,true),polymer(0xad8e68,.85),x,y,z+.20);
    core.material.side=T.DoubleSide;core.rotation.x=Math.PI/2;
  }
  reel(-.23,.10,-.27,green,.57); reel(.28,-.24,.10,blue,.46);
  const tail=box(tape,.80,.055,.42,.02,blue,.67,-.66,.31);
  models.tape.animate=t=>{tail.rotation.z=.08*Math.sin(t*2);};

  for(const [id,mat] of [["band",fabric],["strap",blue]]){
    const tool=model(id);
    if(id==="band"){
      for(const x of [-.23,.23]){
        const loop=part(tool,new T.TorusGeometry(.62,.07,12,56),mat,x,.03);
        loop.scale.set(.72,1.18,1);loop.rotation.z=x*.9;
        box(tool,.55,.18,.20,.07,graphite,x,-.66,.05);
      }
    } else {
      for(let i=0;i<3;i++) {
        const loop=part(tool,new T.TorusGeometry(.36,.055,8,48),mat,(i-1)*.35,(i-1)*.36);
        loop.scale.set(.72,1.35,.75);loop.rotation.z=-.72;
      }
      box(tool,.37,.14,.18,.035,graphite,-.52,-.62);
      box(tool,.37,.14,.18,.035,graphite,.52,.62);
    }
    models[id].animate=t=>{tool.scale.y=1+.06*Math.sin(1.8*t);};
  }
  const balance=model("balance");
  const rocker=part(balance,new T.SphereGeometry(.55,28,18),graphite,0,-.17);rocker.scale.y=.67;
  cylinder(balance,.94,.91,.13,green,0,.08);
  cylinder(balance,.90,.93,.07,graphite,0,.17);
  for(const r of [.30,.49,.69,.81])part(balance,new T.TorusGeometry(r,.012,6,56),green,0,.215).rotation.x=Math.PI/2;
  models.balance.animate=t=>{balance.rotation.z=.16*Math.sin(t*1.6);};
  return models;
}

export function mount(host) {
  const { scene, renderer, dispose } = studio();
  const models = equipmentModels();
  Object.values(models).forEach(({root})=>{scene.add(root);root.visible=false;});
  const slots = Array.from(host.querySelectorAll("[data-device]"));
  const camera=new T.OrthographicCamera(-1.23,1.23,1.23,-1.23,.1,20);
  camera.position.set(2,1.4,5);camera.lookAt(0,0,0);
  renderer.domElement.className="eq-models";
  renderer.domElement.setAttribute("aria-hidden","true");
  const gl = renderer.getContext();
  const showPosters = () => host.removeAttribute("data-rendered");
  renderer.domElement.addEventListener("webglcontextlost", showPosters);
  renderer.autoClear=false;
  host.appendChild(renderer.domElement);
  function resize(){renderer.setSize(host.clientWidth,host.clientHeight,false);}
  resize();
  return {
    resize,
    draw(time) {
      if (gl.isContextLost()) return;
      const bounds=host.getBoundingClientRect();
      renderer.setScissorTest(false);
      renderer.clear();
      renderer.setScissorTest(true);
      for(const slot of slots) {
        const r=slot.getBoundingClientRect();
        if(r.right<=bounds.left || r.left>=bounds.right || r.bottom<=0 || r.top>=innerHeight) continue;
        const model=models[slot.dataset.device];
        model.root.visible=true;
        model.root.rotation.y=.35*Math.sin(time*.9);
        model.animate(time);
        const x=r.left-bounds.left, y=bounds.bottom-r.bottom;
        renderer.setViewport(x,y,r.width,r.height);
        renderer.setScissor(x,y,r.width,r.height);
        renderer.render(scene,camera);
        model.root.visible=false;
      }
      host.dataset.rendered="true";
    },
    dispose(){
      renderer.domElement.removeEventListener("webglcontextlost", showPosters);
      showPosters();
      dispose();
    },
  };
}
