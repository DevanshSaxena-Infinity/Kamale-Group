/* Interactive 3D skills model: video editing, graphic design, thumbnails, 3D animation, 3D modeling, texturing */
(function(){
var host=document.getElementById("stage3d"),T=window.THREE;if(!host||!T)return;
var r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"})}catch(e){return}
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;host.insertBefore(r.domElement,host.firstChild);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100);cam.position.set(0,.5,11);
sc.add(new T.HemisphereLight(0xdff6ff,0x1b2440,1.15));
var dl=new T.DirectionalLight(0xffffff,1.5);dl.position.set(4,6,7);sc.add(dl);
var pl=new T.PointLight(0x4fd1c5,2,40);pl.position.set(-6,-1,5);sc.add(pl);
function M(c,m,q){return new T.MeshStandardMaterial({color:c,metalness:m,roughness:q})}
var gold=M(0xd7b063,.8,.3),teal=M(0x4fd1c5,.5,.35),ivory=M(0xf1ece0,.1,.6),ink=M(0x141a2b,.4,.5);
function tex(w,h,fn){var c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
function clapper(){var g=new T.Group(),
 st=tex(256,64,function(x,w,h){x.fillStyle="#f1ece0";x.fillRect(0,0,w,h);x.fillStyle="#141a2b";for(var i=-2;i<10;i++){x.beginPath();x.moveTo(i*36,0);x.lineTo(i*36+18,0);x.lineTo(i*36-10,h);x.lineTo(i*36-28,h);x.fill()}}),
 face=tex(256,160,function(x,w,h){x.fillStyle="#141a2b";x.fillRect(0,0,w,h);x.strokeStyle="#4fd1c5";x.lineWidth=3;x.strokeRect(10,10,w-20,h-20);x.fillStyle="#f1ece0";x.font="bold 22px Arial";x.fillText("SCENE  TAKE  ROLL",24,46);x.fillStyle="#d7b063";x.fillRect(24,70,w-48,6);x.fillRect(24,96,w-90,6)}),
 body=new T.Mesh(new T.BoxGeometry(2.4,1.5,.14),[ink,ink,ink,ink,new T.MeshStandardMaterial({map:face,roughness:.5}),ink]);g.add(body);
 var sm=new T.MeshStandardMaterial({map:st,roughness:.5}),lo=new T.Mesh(new T.BoxGeometry(2.4,.32,.16),sm);lo.position.y=.92;g.add(lo);
 var arm=new T.Group(),a=new T.Mesh(new T.BoxGeometry(2.4,.32,.16),sm);a.position.set(1.2,0,0);arm.add(a);arm.position.set(-1.2,1.1,0);g.add(arm);g.userData.arm=arm;return g}
function pencil(){var g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.24,.24,2.2,6),teal);g.add(b);
 var w=new T.Mesh(new T.ConeGeometry(.24,.55,6),ivory);w.position.y=-1.37;w.rotation.x=Math.PI;g.add(w);
 var t=new T.Mesh(new T.ConeGeometry(.09,.2,6),ink);t.position.y=-1.6;t.rotation.x=Math.PI;g.add(t);
 var m=new T.Mesh(new T.CylinderGeometry(.25,.25,.18,6),gold);m.position.y=1.2;g.add(m);
 var e=new T.Mesh(new T.CylinderGeometry(.24,.24,.3,12),M(0xe6798a,.1,.7));e.position.y=1.43;g.add(e);g.rotation.z=.6;return g}
function thumb(){var t=tex(512,288,function(x,w,h){var gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,"#4fd1c5");gr.addColorStop(1,"#4338ca");x.fillStyle=gr;x.fillRect(0,0,w,h);
 x.fillStyle="rgba(255,255,255,.95)";x.beginPath();x.moveTo(205,90);x.lineTo(205,198);x.lineTo(305,144);x.fill();x.fillStyle="#d7b063";x.fillRect(0,h-34,w,34);x.fillStyle="#141a2b";x.font="bold 22px Arial";x.fillText("YOUR VIDEO. YOUR THUMBNAIL.",24,h-11)});
 return new T.Mesh(new T.BoxGeometry(2.5,1.4,.08),[ink,ink,ink,ink,new T.MeshStandardMaterial({map:t,roughness:.4}),ink])}
function knot(){return new T.Mesh(new T.TorusKnotGeometry(.65,.2,128,16),gold)}
function mesh(){var g=new T.Group(),geo=new T.IcosahedronGeometry(1,1);
 g.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:0x1d2a4a,roughness:.5,metalness:.3,transparent:true,opacity:.85})));
 g.add(new T.LineSegments(new T.WireframeGeometry(geo),new T.LineBasicMaterial({color:0x7ff3e6})));return g}
function ball(){var t=tex(512,256,function(x,w,h){var gr=x.createLinearGradient(0,0,w,0);["#4fd1c5","#6366f1","#e6798a","#d7b063","#4fd1c5"].forEach(function(c,i,a){gr.addColorStop(i/(a.length-1),c)});
 x.fillStyle=gr;x.fillRect(0,0,w,h);for(var i=0;i<16;i++)for(var j=0;j<8;j++)if((i+j)%2){x.fillStyle="rgba(255,255,255,.22)";x.fillRect(i*32,j*32,32,32)}});
 return new T.Mesh(new T.SphereGeometry(.95,40,28),new T.MeshStandardMaterial({map:t,roughness:.45,metalness:.1}))}
var items=[["Video editing",clapper()],["Graphic design",pencil()],["Thumbnail design",thumb()],["3D animation",knot()],["3D modeling",mesh()],["Texturing",ball()]],ring=new T.Group(),hit=[];
items.forEach(function(it,i){var o=it[1],w=new T.Group(),a=i/items.length*Math.PI*2;w.add(o);w.position.set(Math.sin(a)*3.7,Math.sin(i*1.7)*.5,Math.cos(a)*3.7);
 w.userData={label:it[0],obj:o,s:1};ring.add(w);o.traverse(function(m){if(m.isMesh){m.userData.root=w;hit.push(m)}})});
ring.rotation.x=.18;sc.add(ring);
new T.TextureLoader().load("assets/logo-k.png",function(t){t.encoding=T.sRGBEncoding;var p=new T.Mesh(new T.PlaneGeometry(1.5,1.78),new T.MeshBasicMaterial({map:t,transparent:true}));sc.add(p)},undefined,function(){});
var mouse={x:0,y:0},hov=null,ray=new T.Raycaster(),v2=new T.Vector2(),tip=document.getElementById("tip"),run=false,looping=false;
function size(){var w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.9?14:11;cam.updateProjectionMatrix()}
function frame(t){var s=t*.001,p=Math.min(1,scrollY/Math.max(1,innerHeight*.9));
 ring.rotation.y=(reduce?0:s*.22)+p*Math.PI*1.4+mouse.x*.4;ring.rotation.x=.18+mouse.y*.15;
 ring.children.forEach(function(w){var d=w.userData,o=d.obj,hv=hov===w;d.s+=((hv?1.22:1)-d.s)*.12;w.scale.setScalar(d.s);w.rotation.y=-ring.rotation.y;
  if(!reduce)o.rotation.y+=hv?.03:.008;if(o.userData.arm)o.userData.arm.rotation.z=hv?.7+Math.sin(s*9)*.1:Math.max(0,Math.sin(s*1.2))*.55});
 host.style.opacity=1-p*.55;r.render(sc,cam)}
function loop(t){if(!run){looping=false;return}frame(t);requestAnimationFrame(loop)}
function go(){if(run&&!looping){looping=true;requestAnimationFrame(loop)}}
if(window.IntersectionObserver)new IntersectionObserver(function(e){run=e[0].isIntersecting&&!document.hidden&&!reduce;go();if(reduce)frame(0)}).observe(host);else{run=!reduce;go()}
document.addEventListener("visibilitychange",function(){run=!document.hidden&&!reduce;go()});
addEventListener("resize",function(){size();if(reduce)frame(0)});size();frame(0);if(reduce)addEventListener("scroll",function(){frame(0)},{passive:true});
host.addEventListener("pointermove",function(e){var b=host.getBoundingClientRect();v2.x=(e.clientX-b.left)/b.width*2-1;v2.y=-((e.clientY-b.top)/b.height)*2+1;mouse.x=v2.x;mouse.y=v2.y;
 ray.setFromCamera(v2,cam);var h=ray.intersectObjects(hit,false)[0];hov=h?h.object.userData.root:null;host.style.cursor=hov?"pointer":"default";
 if(hov){tip.textContent=hov.userData.label;tip.style.opacity=1;tip.style.left=(e.clientX-b.left)+"px";tip.style.top=(e.clientY-b.top)+"px"}else tip.style.opacity=0});
host.addEventListener("pointerleave",function(){hov=null;mouse.x=mouse.y=0;tip.style.opacity=0});
host.addEventListener("click",function(e){if(!hov)return;var a=document.createElement("a");a.href="work.html";document.body.appendChild(a);a.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY}))});
})();
