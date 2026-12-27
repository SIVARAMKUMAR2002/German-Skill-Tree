const K="germanTree",$=i=>document.getElementById(i);let done=new Set,free=false,tapSheet=false;
try{done=new Set(JSON.parse(localStorage.getItem(K))||[])}catch(e){}
const make=(tag,cls,text,parent)=>{const d=document.createElement(tag);d.className=cls;d.textContent=text;parent.append(d);return d};
const data=B.map(b=>b[2].split("|").map(s=>s.split(";"))),nodes=[],open={};
function sheet(key,j){if(open[key]){open[key].remove();delete open[key];return}
const img=make("img","","",$("sheets"));img.src=`cheatsheets/${j}.svg`;img.alt=B[j][0]+" cheat sheet";open[key]=img;
img.oncontextmenu=e=>{e.preventDefault();sheet(key,j)}}
const cell=(c,t,col)=>{const d=make("div",c,t,$("map"));if(col)d.style.setProperty("--c",col);return d};
$("map").style.gridTemplateColumns=`48px repeat(${B.length},190px)`;
cell("lv","");const heads=B.map(b=>{const h=cell("h",b[0],b[1]);make("small","","",h);return h});
L.forEach((l,i)=>{cell("lv",l);B.forEach((b,j)=>{const c=cell("cell","",b[1]);data[j][i].forEach(s=>{const n=make("button","n",s,c),id=j+":"+i+":"+s;
n.oncontextmenu=e=>{e.preventDefault();sheet(id,j)};
n.onclick=()=>{if(tapSheet)return sheet(id,j);if(n.getAttribute("aria-disabled")=="true")return;done.has(id)?done.delete(id):done.add(id);try{localStorage.setItem(K,JSON.stringify([...done]))}catch(e){}draw()};
nodes.push({n,id,i,j,s})})})});
function draw(){const q=$("q").value.toLowerCase();
const ok=data.map((b,j)=>{let a=true;return b.map((s,i)=>{const r=a;a=a&&s.filter(x=>done.has(j+":"+i+":"+x)).length>=s.length/2;return r})});
nodes.forEach(o=>{const d=done.has(o.id);o.n.setAttribute("aria-pressed",d);o.n.setAttribute("aria-disabled",!free&&!d&&!ok[o.j][o.i]);o.n.classList.toggle("dim",!!q&&!o.s.toLowerCase().includes(q))});
heads.forEach((h,j)=>{const a=nodes.filter(o=>o.j==j);h.lastChild.textContent=a.filter(o=>done.has(o.id)).length+" of "+a.length});
const c=nodes.filter(o=>done.has(o.id)).length;$("bar").max=nodes.length;$("bar").value=c;$("count").textContent=c+" of "+nodes.length+" skills"}
$("q").oninput=draw;
$("all").onclick=()=>{free=!free;$("all").setAttribute("aria-pressed",free);draw()};
$("tap").onclick=()=>{tapSheet=!tapSheet;$("tap").setAttribute("aria-pressed",tapSheet)};
$("reset").onclick=()=>{if($("reset").textContent!="Tap again to erase"){$("reset").textContent="Tap again to erase";return}done.clear();try{localStorage.removeItem(K)}catch(e){}$("reset").textContent="Reset progress";draw()};
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function setup(mode){const z=$("quiz");z.innerHTML="";make("h2","",mode=="test"?"Test yourself":"Practise",z);
make("p","",mode=="test"?"20 questions, results at the end.":"Instant feedback after each answer.",z);
const s=make("select","t","",z);s.add(new Option("All grammar branches","all"));[...new Set(Q.map(q=>q.b))].forEach(b=>s.add(new Option(B[b][0],b)));
make("button","t","Start",z).onclick=()=>{const pool=mix(Q.filter(q=>s.value=="all"||q.b==s.value));run(mode,mode=="test"?pool.slice(0,20):pool,0,[])}}
function run(mode,list,i,wrong){const z=$("quiz");z.innerHTML="";const q=list[i];
if(!q){make("h2","",`${list.length-wrong.length} of ${list.length} correct`,z);wrong.forEach(w=>make("p","",`${B[w.b][0]}: ${w.q} → ${w.a}. ${w.w}`,z));make("button","t","Start again",z).onclick=()=>setup(mode);return}
make("p","",`${i+1} of ${list.length}, ${B[q.b][0]}`,z);make("h2","",q.q,z);let answered=false;
mix(q.o).forEach(o=>{const btn=make("button","t o",o,z);btn.onclick=()=>{if(answered)return;answered=true;const right=o==q.a;if(!right)wrong.push(q);
if(mode=="test")return run(mode,list,i+1,wrong);
btn.classList.add(right?"ok":"no");make("p","",(right?"Correct. ":`Not quite, it is “${q.a}”. `)+q.w,z);make("button","t","Next",z).onclick=()=>run(mode,list,i+1,wrong)}})}
document.querySelectorAll("nav button").forEach(btn=>btn.onclick=()=>{const m=btn.dataset.m;document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-current",x==btn));
$("tree").hidden=m!="tree";$("quiz").hidden=m=="tree";if(m!="tree")setup(m)});
draw();
