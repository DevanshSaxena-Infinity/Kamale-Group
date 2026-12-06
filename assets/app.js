
window.CONFIG=window.CONFIG||{apiKey:""};window.SOURCES=window.SOURCES||[];window.LINKS=window.LINKS||[];

const $=s=>document.querySelector(s)||document.createElement("div"),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const WA="https://wa.me/916388881679",MAIL="kamalegroup@gmail.com";
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=WA+"?text="+encodeURIComponent("Hi Kamale Group, I’d like to talk about a project.");a.target="_blank";a.rel="noopener"});

const li=a=>a.map(x=>`<li>${x}</li>`).join("");
const card=s=>`<article class="card"><h3>${s[0]}</h3><p>${s[1]}</p><ul>${li(s[2])}</ul></article>`;
const CREATIVE=[
 ["AI Video Creation","Turn ideas into visual experiences.",["Product and commercial videos","Creative visual storytelling","Promotional video concepts"]],
 ["Video Editing","Every cut has a purpose. Your footage, a clearer story.",["Reels and Shorts","YouTube videos","Cuts and transitions","Visual polish"]],
 ["YouTube Thumbnails","Designed to make your ideas stand out.",["Bold visuals","Clear typography","Strong composition","Distinctive styles"]],
 ["Logo and Brand Identity","Distinctive identities. Thoughtful design.",["Custom logo concepts","Brand wordmarks and symbols","Business card design"]]];
const GUIDE=[
 ["YouTube Guidance","Build a clearer approach to your YouTube journey.",["Channel planning: niche, ideas and structure","Content strategy for your goals and audience","Thumbnail guidance","Practical insights from experience"]],
 ["Instagram Guidance","Build a stronger presence with the right approach.",["Profile presentation","Reels strategy","Content ideas for your niche","Consistency and growth"]],
 ["Content Strategy","Turn your ideas into a clear and practical plan.",["Idea development","Content planning","Workflow and execution","Review and improve"]]];
$("#svc").innerHTML=CREATIVE.map(card).join("");$("#svc2").innerHTML=GUIDE.map(card).join("");
document.querySelectorAll("#fin [data-wa]").forEach(a=>{a.href=WA+"?text="+encodeURIComponent("Hi Kamale Group, I’d like to enquire about financial services.")});
$("#s").innerHTML=[...CREATIVE,...GUIDE].map(s=>s[0]).concat(["Writing and Creative Studio","Financial Services","Something else"]).map(x=>`<option>${x}</option>`).join("");

const WRITE=[
 ["Content Writing","Good content does more than fill a page. It communicates, connects and makes an impression.",["Articles and blog writing","Website content","Social media content","Captions and creative copy","Scripts and written communication"]],
 ["Lyrics Writing","Some feelings deserve to become songs. From a single line to a complete lyrical idea.",["Song concepts","Hooks and choruses","Verses","Complete lyrics","Theme and emotion development"]],
 ["Ghostwriting","Your story. Your voice. The words to express it.",["Books and manuscripts","Personal stories","Articles and long-form content","Speeches","Other custom writing projects"]],
 ["Novel and Story Writing","Every great story begins with an idea. Let’s develop it into a world of its own.",["Fiction and short stories","Novel writing","Plot development","Character creation","Narrative development","Story concepts"]]];
const IDEAS=[
 ["Ideation","Big ideas can start small. Sometimes all you need is the right starting point.",["Content ideas","Creative project ideas","Story and script ideas","Campaign concepts","Original creative directions","Business concept brainstorming"]],
 ["Conceptualisation","From a thought to a clear concept. Let’s give it structure and direction.",["Story concepts","Creative project concepts","Campaign concepts","Narrative structures","Video and content concepts","Creative directions"]],
 ["Brainstorming","One idea can lead to a hundred more. Thinking together opens up new possibilities.",["Content and creative projects","Stories and scripts","Business ideas","Campaigns and concepts","Personal creative projects","Problem-solving and new directions"]]];
$("#st1").innerHTML=WRITE.map(card).join("");$("#st2").innerHTML=IDEAS.map(card).join("");
document.querySelectorAll("#studio [data-wa]").forEach(a=>{a.href=WA+"?text="+encodeURIComponent("Hi Kamale Group, I’d like to start a writing project.")});
$("#flow").innerHTML=["Learn","Create","Earn","Reinvest","Grow"].map((x,i)=>`<li><small>Step ${i+1}</small>${x}.</li>`).join("");
$("#vals").innerHTML=[["Honest communication","Say what we mean. Be clear about what we deliver."],["Clear expectations","Discuss scope, pricing and timelines upfront."],["Accountability","Take responsibility for the commitments we make."],["Professionalism","Treat every client with fairness and respect."]].map(v=>`<div><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join("");
$("#steps").innerHTML=[["Discuss your idea","Tell us about your goals, niche and current situation."],["Get personalised guidance","Recommendations based on your needs and experience level."],["Explore possibilities","Content ideas, planning, strategy and practical steps."],["Grow at your pace","Learn, apply and keep improving with ongoing support."]].map(v=>`<li><h3>${v[0]}</h3><p>${v[1]}</p></li>`).join("");
$("#pill").innerHTML=["Build new capabilities","Explore new opportunities","Grow with purpose"].map(x=>`<div>${x}</div>`).join("");

/* lightbox: items are {src} for local images or {id,mime} for Drive files */
let L=[],cur=0;
const kind=f=>f.mime.startsWith("image/")?"image":f.mime.startsWith("video/")?"video":f.mime==="application/pdf"?"pdf":"file";
const thumb=(id,w=600)=>`https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
async function openLB(list,i){L=list;cur=(i+L.length)%L.length;const f=L[cur];let m=null,h;
 $("#stage").innerHTML="";$("#cp").textContent="";$("#lb").hidden=false;
 if(f.link){m=await enrich(f);if(L[cur]!==f)return;h=m.embed?`<iframe class="${m.plat==="Instagram"?"ig":""}" src="${m.embed}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`:`<a class="btn f" href="${esc(f.url)}" target="_blank" rel="noopener">Open link</a>`}
 else h=f.src?`<img src="${f.src}" alt="${esc(f.title)}">`:kind(f)==="image"?`<img src="${thumb(f.id,2000)}" alt="${esc(f.title)}">`:`<iframe src="https://drive.google.com/file/d/${f.id}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
 $("#stage").innerHTML=h;$("#lt").textContent=m?m.title:f.title;$("#cp").textContent=m?((m.by?m.by+"\n\n":"")+(m.cap||"")).slice(0,900):"";
 const o=$("#lo"),u=f.link?f.url:f.id?`https://drive.google.com/file/d/${f.id}/view`:"";o.hidden=!u;o.href=u;o.textContent=f.link?"Open original":"Open in Drive"}
const closeLB=()=>{$("#lb").hidden=true;$("#stage").innerHTML=""};
$("#lc").onclick=closeLB;$("#pv").onclick=()=>openLB(L,cur-1);$("#nx").onclick=()=>openLB(L,cur+1);
document.addEventListener("keydown",e=>{if($("#lb").hidden)return;if(e.key==="Escape")closeLB();if(e.key==="ArrowLeft")openLB(L,cur-1);if(e.key==="ArrowRight")openLB(L,cur+1)});

/* showcase posters (add more files to assets/ and list them here) */
const POSTERS=[["ai-video","AI video creation"],["editing","Video editing"],["thumbnails","YouTube thumbnails"],["logos","Logo design and brand identity"],["youtube","YouTube guidance"],["instagram","Instagram guidance"],["social","Social media guidance"],["content","Content strategy"],["services","Creative and digital services"],["finance","Financial services"],["many","One group, many possibilities"]].map(p=>({src:`assets/${p[0]}.webp`,title:p[1]}));
$("#posters").innerHTML=POSTERS.map((p,i)=>`<button class="tile sk-tilt" data-p="${i}"><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"><i class="gl"></i><span>${esc(p.title)}</span></button>`).join("");
$("#posters").onclick=e=>{const t=e.target.closest("[data-p]");if(t)openLB(POSTERS,+t.dataset.p)};
const SPOSTERS=[["w-content","Content writing"],["w-lyrics","Lyrics writing"],["w-ghost","Ghostwriting"],["w-novel","Novel and story writing"],["w-ideation","Ideation"],["w-concept","Conceptualisation"],["w-contact","Have an idea? Let’s put it into words"]].map(p=>({src:`assets/${p[0]}.webp`,title:p[1]}));
$("#sposters").innerHTML=SPOSTERS.map((p,i)=>`<button class="tile sk-book" data-p="${i}" aria-label="${esc(p.title)}" style="--d:${(i%4)*.6}s"><i class="pg"><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"></i><i class="cv"><i class="fr"><img src="assets/logo-k.png" alt=""><b>${esc(p.title)}</b></i><i class="bk"></i></i></button>`).join("");
$("#sposters").onclick=e=>{const t=e.target.closest("[data-p]");if(t)openLB(SPOSTERS,+t.dataset.p)};

/* pasted links (YouTube, Instagram, any page): thumbnail and title are fetched automatically */
const yt=u=>(u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)||[])[1];
const ig=u=>u.match(/instagram\.com\/(p|reel|reels|tv)\/([\w-]+)/);
const parseL=t=>t.split(/\r?\n/).map(l=>l.trim()).filter(l=>/^https?:\/\//.test(l)).map(l=>{const[u,ti,ca]=l.split("|").map(s=>s.trim());return{link:1,url:u,title:ti,cap:ca}});
const tabOf=u=>yt(u)?"YouTube":ig(u)?"Instagram":"Links",MC=new Map();
async function enrich(o){if(MC.has(o.url))return MC.get(o.url);
 const m={plat:tabOf(o.url),title:o.title,cap:o.cap,thumb:"",embed:"",by:""},y=yt(o.url),i=ig(o.url);
 if(y){m.thumb=`https://img.youtube.com/vi/${y}/hqdefault.jpg`;m.embed=`https://www.youtube.com/embed/${y}`;
  try{if(CONFIG.apiKey){const r=await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${y}&key=${CONFIG.apiKey}`);if(r.ok){const v=((await r.json()).items||[])[0],s=v&&v.snippet;if(s){m.title=m.title||s.title;m.cap=m.cap||s.description;m.by=s.channelTitle;const T=s.thumbnails;m.thumb=(T.maxres||T.high||T.medium||{url:m.thumb}).url}}}
   if(!m.title){const r=await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(o.url)}&format=json`);if(r.ok){const d=await r.json();m.title=d.title;m.by=d.author_name}}}catch(e){}
  m.title=m.title||"YouTube video"}
 else if(i){m.embed=`https://www.instagram.com/${i[1]==="reels"?"reel":i[1]}/${i[2]}/embed/captioned/`;m.title=m.title||"Instagram "+(i[1]==="p"?"post":"reel")}
 else{try{m.title=m.title||new URL(o.url).hostname.replace(/^www\./,"")}catch(e){m.title=m.title||"Link"}}
 MC.set(o.url,m);return m}
const skinOf=n=>(window.SKINS&&SKINS[n])||(/(^|[^a-z])ai([^a-z]|$)/i.test(n)?"bot":/writ|story|lyric|book|novel|script|ghost/i.test(n)?"book":/edit|video|reel|film|clip|motion/i.test(n)?"clap":/3d|anim|model|render|vfx|game/i.test(n)?"cube":"tilt");
const tileHTML=(o,i,sk="tilt")=>{const link=!!o.link,y=link&&yt(o.url),p=link?tabOf(o.url):"",ttl=esc(o.title||"Loading…"),
 src=link?(y?`https://img.youtube.com/vi/${y}/hqdefault.jpg`:""):thumb(o.id),im=src?`<img loading="lazy" src="${src}" alt=""${link?"":' onerror="this.remove()"'}>`:"",
 a=`data-i="${i}"`+(!link&&(o.mime||"").startsWith("video/")?` data-vid="${o.id}"`:""),bd=link?`<i class="bd">${p}</i>`:"",br=link&&!y?" brand":"",cap=`<span>${ttl}</span>`;
 if(sk==="book")return `<button class="tile sk-book" ${a} aria-label="${ttl}" style="--d:${(i%5)*.5}s"><i class="pg">${im}</i><i class="cv"><i class="fr"><img src="assets/logo-k.png" alt=""><b>${ttl}</b></i><i class="bk"></i></i></button>`;
 if(sk==="clap")return `<button class="tile sk-clap" ${a}><i class="cl"><i class="arm"></i><i class="stk"></i><i class="brd"><i class="sl"><u>SCENE</u><u>TAKE</u><u>ROLL</u></i><i class="scr">${im}<em>▶</em></i></i></i>${bd}${cap}</button>`;
 if(sk==="bot")return `<button class="tile sk-bot" ${a}><i class="holo"><i class="hs">${im}<em>▶</em></i></i><i class="bot"><i class="hd"><u class="ey"></u><u class="ey"></u></i><i class="bdy"></i></i>${bd}${cap}</button>`;
 return `<button class="tile sk-tilt${sk==="cube"?" sk-cube":""}${br}" ${a} data-pl="${p}">${im}<i class="gl"></i>${sk==="cube"?'<i class="cube"><u></u><u></u><u></u><u></u><u></u><u></u></i>':""}${bd}${cap}</button>`};

/* live Google Drive portfolio: each sub-folder becomes a domain */
const FOLDER="application/vnd.google-apps.folder",clean=n=>n.replace(/\.[^.]{2,5}$/,"").replace(/[_-]+/g," ").trim(),nat=(a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true});
async function list(id,k){let o=[],t="";do{const r=await fetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(`'${id}' in parents and trashed=false`)}&fields=nextPageToken,files(id,name,mimeType,shortcutDetails)&pageSize=1000&key=${k}${t?`&pageToken=${t}`:""}`);if(!r.ok)throw new Error("Drive "+r.status);const d=await r.json();o.push(...d.files.map(f=>f.shortcutDetails?{...f,id:f.shortcutDetails.targetId,mimeType:f.shortcutDetails.targetMimeType}:f));t=d.nextPageToken||""}while(t);return o}
const DOC="application/vnd.google-apps.document",isL=i=>i.mimeType===DOC&&/^links?\b/i.test(i.name);
async function walk(id,k,d=0){const it=await list(id,k),sub=it.filter(i=>i.mimeType===FOLDER).sort(nat);
 const links=(await Promise.all(it.filter(isL).map(x=>fetch(`https://www.googleapis.com/drive/v3/files/${x.id}/export?mimeType=text/plain&key=${k}`).then(r=>r.ok?r.text():"").catch(()=>"")))).flatMap(parseL);
 return{files:[...it.filter(i=>i.mimeType!==FOLDER&&!isL(i)).sort(nat),...links],folders:d<2?await Promise.all(sub.map(async f=>({...f,...await walk(f.id,k,d+1)}))):[]}}
const flat=f=>[...f.files,...f.folders.flatMap(flat)];
let doms=[],active="All";
function drawDrive(){
 const n=d=>d.secs.reduce((s,x)=>s+x.files.length,0);
 $("#tabs").innerHTML=["All",...doms.map(d=>d.name)].map(t=>`<button class="tab" data-t="${esc(t)}" aria-pressed="${t===active}">${esc(t)}</button>`).join("");
 const items=[];
 $("#doms").innerHTML=(active==="All"?doms:doms.filter(d=>d.name===active)).map(d=>`<div class="dom"><h3>${esc(d.name)}</h3>`+d.secs.map(s=>(s.title?`<h4>${esc(s.title)}</h4>`:"")+`<div class="tiles">${s.files.map(f=>{const o=f.link?{...f,mime:"link"}:{id:f.id,mime:f.mimeType,title:clean(f.name)};items.push(o);return tileHTML(o,items.length-1,skinOf(d.name))}).join("")}</div>`).join("")+`</div>`).join("");
 $("#doms").onclick=e=>{const t=e.target.closest("[data-i]");if(t)openLB(items,+t.dataset.i)};
 items.forEach((o,i)=>{if(o.link)enrich(o).then(m=>{const t=$("#doms").querySelector(`[data-i="${i}"]`);if(!t)return;const sp=t.querySelector("span,.fr b");if(sp)sp.textContent=m.title;const im=t.querySelector("img");if(im&&m.thumb)im.src=m.thumb})});
 reveal($("#doms"));watch($("#doms"));
}
$("#tabs").onclick=e=>{const t=e.target.closest("[data-t]");if(t){active=t.dataset.t;drawDrive()}};
(async()=>{
 if(!document.getElementById("drive"))return;
 const roots=await Promise.all((CONFIG.apiKey?SOURCES:[]).map(async s=>{const id=((s.folder.match(/folders\/([\w-]+)/)||s.folder.match(/[?&]id=([\w-]+)/)||[])[1]);if(!id)return null;
  try{return{s,root:await walk(id,CONFIG.apiKey)}}catch(e){console.error("Could not load Drive folder "+s.folder,e);return null}}));
 const map=new Map(),add=(name,secs)=>{if(secs.length)(map.get(name)||map.set(name,{name,secs:[]}).get(name)).secs.push(...secs)};
 const secsOf=d=>{const o=[];if(d.files.length)o.push({title:"",files:d.files});d.folders.forEach(x=>{const f=flat(x);if(f.length)o.push({title:x.name,files:f})});return o};
 for(const r of roots){if(!r)continue;
  if(r.s.name){add(r.s.name,secsOf(r.root));continue}
  if(r.root.files.length)add("Highlights",[{title:"",files:r.root.files}]);
  r.root.folders.forEach(d=>add(d.name,secsOf(d)))}
 {const g={};LINKS.map(l=>parseL(l)[0]).filter(Boolean).forEach(o=>(g[tabOf(o.url)]=g[tabOf(o.url)]||[]).push(o));for(const n in g)add(n,[{title:"",files:g[n]}])}
 doms=[...map.values()];if(doms.length){$("#drive").hidden=false;drawDrive()}
})();

/* contact form opens WhatsApp or email with the message filled in */
$("#form").onsubmit=e=>{e.preventDefault();const f=e.target,msg=`Hi Kamale Group, I’m ${f.n.value.trim()}. I’m interested in ${f.s.value}.${f.m.value.trim()?"\n\n"+f.m.value.trim():""}`;
 e.submitter&&e.submitter.value==="mail"?location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Enquiry: "+f.s.value)}&body=${encodeURIComponent(msg)}`:window.open(`${WA}?text=${encodeURIComponent(msg)}`,"_blank","noopener")};

/* motion: hot state (hover, focus, or scrolled to centre on touch), tilt, spotlight, scroll reveal, marquee, progress */
document.documentElement.classList.add("js");
$("#mq").innerHTML=["AI Videos","Video Editing","YouTube Thumbnails","Logo Design","Writing Studio","Ideation","Social Media Guidance","Financial Services"].map(x=>`<span>${x}</span>`).join("").repeat(2);
function setHot(t,on){t.classList.toggle("hot",on);const k=t.dataset.vid,h=t.querySelector(".scr,.hs");if(!h)return;let v=h.querySelector("video");
 if(on&&k&&CONFIG.apiKey){if(!v){v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.preload="none";v.onerror=()=>v.remove();v.src=`https://www.googleapis.com/drive/v3/files/${k}?alt=media&key=${CONFIG.apiKey}`;h.appendChild(v)}v.play().catch(()=>{})}
 else if(v){v.pause();v.remove()}}
const tileOf=e=>e.target.closest&&e.target.closest(".tile");
if(matchMedia("(hover:hover)").matches){
 document.addEventListener("mouseover",e=>{const t=tileOf(e);if(t&&!t.contains(e.relatedTarget))setHot(t,true)});
 document.addEventListener("mouseout",e=>{const t=tileOf(e);if(t&&!t.contains(e.relatedTarget)){setHot(t,false);t.style.setProperty("--rx","0deg");t.style.setProperty("--ry","0deg")}})}
document.addEventListener("focusin",e=>{const t=tileOf(e);if(t)setHot(t,true)});
document.addEventListener("focusout",e=>{const t=tileOf(e);if(t)setHot(t,false)});
document.addEventListener("mousemove",e=>{const T=e.target.closest?e.target:document.body,t=T.closest(".sk-tilt"),c=T.closest(".card,.ch,.tab,.btn.o,nav .w"),h=T.closest(".hero");
 if(t){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.setProperty("--rx",((.5-y)*10).toFixed(1)+"deg");t.style.setProperty("--ry",((x-.5)*12).toFixed(1)+"deg");t.style.setProperty("--gx",x*100+"%");t.style.setProperty("--gy",y*100+"%")}
 if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}
 if(h){h.style.setProperty("--hx",e.clientX+"px");h.style.setProperty("--hy",e.clientY-h.getBoundingClientRect().top+"px")}},{passive:true});
const wio=matchMedia("(hover:none)").matches?new IntersectionObserver(es=>es.forEach(e=>setHot(e.target,e.isIntersecting)),{rootMargin:"-38% 0px -38% 0px"}):null;
function watch(root=document){if(wio)root.querySelectorAll(".tile[class*=sk-]").forEach(t=>wio.observe(t))}
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.classList.add("in");rio.unobserve(el);el.addEventListener("transitionend",()=>{el.style.transitionDelay=""},{once:true})}}),{threshold:.12});
function reveal(root=document){root.querySelectorAll(".card,.tile,.vals div,.steps li,.pill div,.flow li,.why div,.ch,h2,.quote,.quote2,.fp,.st-img").forEach((el,i)=>{if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add("rv");el.style.transitionDelay=(i%6)*70+"ms";rio.observe(el)})}
reveal();watch();

/* hamburger menu */
const hb=$("#hb"),dr=$("#drawer"),sc=$("#scrim");
function menu(o){hb.setAttribute("aria-expanded",o);dr.classList.toggle("open",o);sc.classList.toggle("open",o);document.body.style.overflow=o?"hidden":""}
hb.onclick=()=>menu(hb.getAttribute("aria-expanded")!=="true");sc.onclick=()=>menu(false);
dr.addEventListener("click",e=>{if(e.target.closest("a"))menu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
addEventListener("resize",()=>{if(innerWidth>900)menu(false)});

/* avatar: follows the pointer, talks near WhatsApp, grows with scroll. Glass page transitions. */
const me=$("#me"),navw=$("nav .w"),veil=$("#veil"),reduceM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function onScroll(){const h=document.documentElement,p=Math.min(1,Math.max(0,scrollY/Math.max(1,h.scrollHeight-innerHeight)));
 me.style.setProperty("--sx",(.92+p*.16).toFixed(3));me.style.setProperty("--sy",(.84+p*.38).toFixed(3));navw.classList.toggle("sm",scrollY>40)}
addEventListener("scroll",onScroll,{passive:true});onScroll();
document.addEventListener("pointermove",e=>{const r=me.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.2,c=(v,m)=>Math.max(-1,Math.min(1,v/m));
 me.style.setProperty("--ry",(c(e.clientX-cx,320)*20).toFixed(1)+"deg");me.style.setProperty("--rx",(-c(e.clientY-cy,320)*14).toFixed(1)+"deg");
 me.classList.toggle("hov",!!(e.target.closest&&e.target.closest(".wa,.me")))},{passive:true});
if(!reduceM){setTimeout(()=>me.classList.add("talk"),2500);setTimeout(()=>me.classList.remove("talk"),7000);
 setInterval(()=>{me.classList.add("talk");setTimeout(()=>me.classList.remove("talk"),4200)},18000)}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");
 if(reduceM||!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target||a.hasAttribute("download"))return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html?$|\/$/.test(u.pathname))return;
 e.preventDefault();const x=e.clientX||innerWidth/2,y=e.clientY||innerHeight/2;
 try{sessionStorage.setItem("vt",x+","+y)}catch(_){}
 veil.style.setProperty("--x",x+"px");veil.style.setProperty("--y",y+"px");veil.classList.add("on");setTimeout(()=>{location.href=a.href},520)});
addEventListener("pageshow",e=>{if(e.persisted)veil.classList.remove("on")});
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove("vt-in")));
