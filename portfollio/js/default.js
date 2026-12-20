let z=10;
function openWin(id){const w=document.getElementById('w-'+id);w.style.display='flex';w.style.zIndex=++z;}
function closeWin(id){document.getElementById('w-'+id).style.display='none';}
function minWin(id){document.getElementById('w-'+id).style.display='none';}
function maxWin(id){document.getElementById('w-'+id).classList.toggle('max');}
function toggleStart(){const m=document.getElementById('startmenu');m.style.display=m.style.display==='block'?'none':'block';}
document.querySelectorAll('.win').forEach(w=>{
  w.addEventListener('mousedown',()=>w.style.zIndex=++z);
  const tb=w.querySelector('.tbar');let sx,sy,ox,oy,drag=false;
  tb.addEventListener('mousedown',e=>{if(e.target.tagName==='BUTTON')return;drag=true;sx=e.clientX;sy=e.clientY;
    const r=w.getBoundingClientRect();ox=r.left;oy=r.top;w.style.left=r.left+'px';w.style.top=r.top+'px';w.style.right='auto';w.style.bottom='auto';});
  window.addEventListener('mousemove',e=>{if(!drag)return;w.style.left=ox+e.clientX-sx+'px';w.style.top=Math.max(0,oy+e.clientY-sy)+'px';});
  window.addEventListener('mouseup',()=>drag=false);
});
// skill bars animate when skills window shown
const so=new MutationObserver(()=>{document.querySelectorAll('#w-skills .bar i').forEach(i=>i.style.width=i.dataset.w+'%');});
so.observe(document.getElementById('w-skills'),{attributes:true,attributeFilter:['style']});
// terminal
const tin=document.getElementById('tin'),tout=document.getElementById('tout');
tin.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const raw=tin.value.trim();const c=raw.toLowerCase();tin.value='';
  const line=document.createElement('div');line.innerHTML='<span class="g">bishal@portfolio:~$</span> '+raw.replace(/</g,'&lt;');tout.appendChild(line);
  const out={about:'Bishal Pangeni — IT student, aspiring Web Developer & UI/UX Designer.',
    skills:'HTML 95 · CSS 90 · Python 80 · UI 90 · UX 85 · Git 85 · C 75 · C++ 75',
    projects:'Portfolio OS, UI/UX case studies, Python tools, C/C++ programs.',
    education:'+2 — Kanti Secondary School (3.57 GPA) · Bachelor — Lumbini City College',
    contact:'Email: bishalpangeni9821@gmail.com · GitHub: yourusername',
    whoami:'bishal',
    ls:'about.txt  skills.txt  projects.txt  education.txt  contact.txt',
    help:'about · skills · projects · education · contact · whoami · ls · date · echo <text> · clear',
    date:new Date().toLocaleString()};
  if(c==='clear'){tout.innerHTML='';return;}
  if(!c){return;}
  if(c.startsWith('echo ')){const d=document.createElement('div');d.innerHTML='<span class="gold">&gt; '+c.slice(5).replace(/</g,'&lt;')+'</span>';tout.appendChild(d);return;}
  const d=document.createElement('div');d.innerHTML='<span class="gold">&gt; '+(out[c]||('command not found: '+c))+'</span>';tout.appendChild(d);
  document.getElementById('w-term').scrollTop=1e6;});
// clock
function tick(){const d=new Date();
  document.getElementById('clock').innerHTML=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'<br>'+d.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'});}
tick();setInterval(tick,10000);