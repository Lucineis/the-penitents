const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const pt=(r,a)=>[r*Math.sin(a),-r*Math.cos(a)].map(n=>n.toFixed(1)).join(" ");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

// The rose window: seven sins around the Confessor
{const T=Math.PI*2/7,h=T/2;let defs="",panes="",labels="";
 MEN.forEach((m,i)=>{
  if(m.last){defs+=`<clipPath id="r${i}"><circle r="68"/></clipPath>`;
   panes+=`<a href="#${m.id}" aria-label="${m.sin}, ${m.name}"><image href="img/men/${m.id}-face.webp" x="-72" y="-72" width="144" height="144" clip-path="url(#r${i})"/><circle class="lead" r="68"/></a>`;return}
  const a=i*T,g=.02,d=`M${pt(74,a-h+.06)}A74 74 0 0 1 ${pt(74,a+h-.06)}L${pt(142,a+h-g)}C${pt(172,a+h-g)} ${pt(192,a+h*.62)} ${pt(196,a)}C${pt(192,a-h*.62)} ${pt(172,a-h+g)} ${pt(142,a-h+g)}Z`;
  const [x,y]=pt(137,a).split(" ").map(Number);
  defs+=`<clipPath id="r${i}"><path d="${d}"/></clipPath>`;
  // coloured glass between the petals
  const b=a+h,c=MEN[(i+2)%7].glass;panes+=`<path class="lead gem" fill="${c}" d="M${pt(150,b)}C${pt(174,b+.03)} ${pt(192,b+h*.5)} ${pt(200,b+h*.72)}A200 200 0 0 0 ${pt(200,b-h*.72)}C${pt(192,b-h*.5)} ${pt(174,b-.03)} ${pt(150,b)}Z"/>`;
  panes+=`<a href="#${m.id}" aria-label="${m.sin}, ${m.name}"><image href="img/men/${m.id}-face.webp" x="${x-70}" y="${y-70}" width="140" height="140" clip-path="url(#r${i})"/><path class="lead" d="${d}"/></a>`;
  const low=Math.cos(a)<-.1,R=low?220:209;
  defs+=`<path id="t${i}" d="${low?`M${pt(R,a+h)}A${R} ${R} 0 0 0 ${pt(R,a-h)}`:`M${pt(R,a-h)}A${R} ${R} 0 0 1 ${pt(R,a+h)}`}"/>`;
  labels+=`<text><textPath href="#t${i}" startOffset="50%">${m.sin}</textPath></text>`});
 $("#rose").innerHTML=`<defs>${defs}</defs>${panes}<circle class="lead rim" r="201"/>${labels}`}

$("#men").innerHTML=MEN.map((m,i)=>`<section class="man ${m.id}"><div class="arch"><img src="img/men/${m.id}.webp" alt="${m.name}" width="1024" height="1536" ${i?'loading="lazy"':""}></div><div class="words"><h2>${m.sin}</h2><p class="who">${m.name}, ${m.title}</p><p class="hook">${m.hook}</p><p class="where">${m.room}. ${m.door}</p><button class="go" data-man="${m.id}">Meet ${m.short}</button></div></section>`).join("");

document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).short}</button><br>${v}</li>`).join("")}</ul>`;
const list=(a,f)=>a.length<2?a.map(f).join(""):a.slice(0,-1).map(f).join(", ")+" and "+f(a.at(-1));
const also=m=>{const l=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);return l.length?`<p class="also">Also mixed up with ${list(l,o=>`<button data-man="${o.id}">${o.short}</button>`)}.</p>`:""};

// The girls' pictures: any of .jpg .png .webp .jpeg works. Nothing shows until one is there.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];dlg.className=m.id;
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.webp" alt="${m.name}"></div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p class="who">${m.last?"The Confessor":m.sin+", "+m.title}. He's ${m.age}.</p><p class="hook">${m.hook}</p><p>${m.about}</p>
 ${m.last?'<p class="warn">Play him last. His story gives away everybody else\'s.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.short}</a>`:""}
 <p class="quote">“${m.quote.replaceAll("'","’")}”</p>
 <video src="img/banners/${m.id}.mp4" width="960" height="320" muted loop playsinline ${calm?"controls":"autoplay"} aria-label="${m.name}'s animated banner"></video>

 <h3>${m.room}</h3>${PLACE_PICS.includes(m.id)?`<img class="room" src="img/places/${m.id}.webp" alt="${m.room}" width="760" height="500" loading="lazy">`:""}<p>${m.door}</p>
 <h3>${m.pet[0]}</h3><p>${m.pet[1]}</p>
 <h3>Tangled up with</h3>${ties(m)}${also(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | The Penitents"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{dlg.innerHTML="";document.title="The Penitents";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

$(".spots").innerHTML=PETS.map(([id,x,y,w,h])=>`<button data-pet="${id}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-label="${by(id).pet[0]}"></button>`).join("");
function pet(id){const m=by(id);document.querySelectorAll("[data-pet]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pet===id));$(".pettext").innerHTML=`<h3>${m.pet[0]}</h3><p>${m.pet[1]}</p><p class="also">Lives with <button data-man="${id}">${m.short}</button></p>`}
$(".spots").addEventListener("click",e=>e.target.dataset.pet&&pet(e.target.dataset.pet));pet("lachlan");

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods.includes(k)).map(m=>`<li><button data-man="${m.id}"><img src="img/men/${m.id}-face.webp" alt="" loading="lazy"><span><b>${m.short}</b>${m.hook}</span></button></li>`).join("")}</ul>`}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("laugh");

// Same shape as the window: seven around one
{const ws=$("#websvg"),T=Math.PI*2/7,P=MEN.map((m,i)=>m.last?[0,-8]:pt(142,i*T).split(" ").map(Number)),seen=new Set;
 let l="",n="";
 MEN.forEach((m,i)=>{for(const k in m.ties){const j=MEN.indexOf(by(k)),key=[i,j].sort().join();if(seen.has(key))continue;seen.add(key);l+=`<line class="tie" data-k="${key}" x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}"/>`}
  n+=`<g class="node" role="button" tabindex="0" aria-label="${m.short}" transform="translate(${P[i]})"><clipPath id="c${i}"><circle r="31"/></clipPath><circle r="31" fill="#10122e"/><image href="img/men/${m.id}-face.webp" x="-31" y="-31" width="62" height="62" clip-path="url(#c${i})"/><circle class="ring" r="31" style="stroke:${m.glass}"/><text y="50">${m.short}</text></g>`});
 ws.innerHTML=l+n;
 const web=n=>{ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(""+n)));
  ws.querySelectorAll(".node").forEach((g,i)=>{g.classList.toggle("on",i===n);g.classList.toggle("dim",i!==n&&!seen.has([n,i].sort().join()))});
  $(".webtext").innerHTML=`<h3>${MEN[n].short}</h3>${ties(MEN[n])}${also(MEN[n])}`};
 ws.querySelectorAll(".node").forEach((g,i)=>{g.onclick=()=>web(i);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();web(i)}}});web(3)}

$(".secrets").innerHTML=SECRETS.map(([id,q,a])=>`<button class="door ${id}" aria-expanded="false"><b>${q}</b><span class="slot"><span class="truth">${a}</span><span class="grille"><span>Spoils ${by(id).short}. Tap to open.</span></span></span></button>`).join("");
$(".secrets").addEventListener("click",e=>{const d=e.target.closest(".door");if(d)d.setAttribute("aria-expanded",d.getAttribute("aria-expanded")!=="true")});

// The plan: rooms on both sides of the passage, and the black door at the end
{const box={malachy:[115,8,170,102],max:[14,122,142,92],ansel:[244,122,142,92],jude:[14,226,142,92],lachlan:[244,226,142,92],dominic:[14,330,142,92],matteo:[244,330,142,92],henrik:[14,434,142,92],kitchen:[244,434,142,92],passage:[168,122,64,404],cathedral:[14,552,180,92],diner:[206,552,180,92]};
 const glass={kitchen:"#c9783a",passage:"#8d86b5",cathedral:"#8fa3e0",diner:"#e09a4a"},has=id=>PLACE_PICS.includes(id);
 const shown=PLACES.filter(([id])=>by(id)||id==="kitchen"||id==="passage"||has(id)),svg=$("#plan");
 svg.innerHTML=shown.map(([id,name])=>{const [x,y,w,h]=box[id],c=glass[id]||by(id).glass,tall=id==="passage";
  const d=id==="malachy"?`M${x} ${y+h}V${y+52}C${x} ${y+20} ${x+44} ${y+8} ${x+w/2} ${y}C${x+w-44} ${y+8} ${x+w} ${y+20} ${x+w} ${y+52}V${y+h}Z`:`M${x} ${y}h${w}v${h}h${-w}Z`;
  const pic=has(id)?`<image href="img/places/${id}-small.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#p-${id})"/>`:`<path d="${d}" fill="${c}" fill-opacity=".22"/>`;
  const steps=tall?Array.from({length:7},(_,i)=>`<path class="step" d="M${x+8} ${y+h-12-i*9}h${w-16}"/>`).join(""):"";
  const label=tall?`<text transform="translate(${x+w/2+6} ${y+h/2-40}) rotate(-90)">${name}</text>`:`<rect x="${x}" y="${y+h-27}" width="${w}" height="27" fill="#0c0d24" fill-opacity=".82"/><text x="${x+w/2}" y="${y+h-8}">${name}</text>`;
  return `<g class="spot" role="button" tabindex="0" data-place="${id}" aria-label="${name}" style="--c:${c}"><clipPath id="p-${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#10122e"/>${pic}${steps}${label}<path class="wall" d="${d}"/></g>`}).join("");
 if(!has("cathedral")&&!has("diner"))svg.setAttribute("viewBox","0 0 400 534");
 const look=id=>{const p=PLACES.find(q=>q[0]===id),m=by(id);svg.querySelectorAll(".spot").forEach(g=>{const on=g.dataset.place===id;g.classList.toggle("on",on);g.setAttribute("aria-pressed",on)});
  $(".look").innerHTML=`${has(id)?`<img src="img/places/${id}.webp" alt="${p[1]}" width="760" height="500">`:""}<h3>${p[1]}</h3><p>${m?m.door:p[2]}</p>${m?`<p class="also">It belongs to <button data-man="${id}">${m.short}</button></p>`:""}`};
 svg.querySelectorAll(".spot").forEach(g=>{g.onclick=()=>look(g.dataset.place);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();look(g.dataset.place)}}});look("ansel")}
