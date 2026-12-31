{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let page=$('main');
const heroP=$('.hero .pc'),lines=()=>{if(!heroP)return;const r=document.createRange();r.selectNodeContents(heroP);const b=[...r.getClientRects()].filter(x=>x.width>1);if(b.length)$('.hero').style.setProperty('--lines',Math.ceil(Math.max(...b.map(x=>x.right))-Math.min(...b.map(x=>x.left)))+'px')};
const lay=()=>{lines();draw();dispatchEvent(new Event('laid'))},told=()=>dispatchEvent(new Event('tabbed'));
const tone=s=>{const c=getComputedStyle(s).backgroundColor;return c=='rgba(0, 0, 0, 0)'?getComputedStyle(document.body).backgroundColor:c};$$('.ch').forEach(s=>{const v=document.createElement('div');v.className='veil';v.setAttribute('aria-hidden','true');v.style.setProperty('--nb',tone(s));v.append(document.createElement('i'));s.append(v)});
const bar=$('.bar'),nav=$$('.bar nav a');let cur='';
const draw=()=>{const vh=innerHeight; const all=$$('.ch',page),hero=$('.hero',page);bar.classList.toggle('on',!hero||hero.getBoundingClientRect().bottom<60);const under=all.filter(s=>s.getBoundingClientRect().top<=33).pop()||all[0];bar.style.color=under.matches('.dk')?'#fff':'var(--red)';
 const at=page.dataset.page=='home'?$$('[data-name]',page).filter(s=>s.getBoundingClientRect().top<vh*.45).pop()?.dataset.name:{why:'Why',how:'How',work:'Work',labs:'Collaborate'}[page.dataset.page];if(at!=cur){cur=at;nav.forEach(a=>a.textContent==at?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
let tick;addEventListener('scroll',()=>{tick||=requestAnimationFrame(()=>{tick=0;draw()})},{passive:true});let rz;const again=()=>{clearTimeout(rz);rz=setTimeout(lay,120)};addEventListener('resize',again);new ResizeObserver(again).observe(document.body);

const grps=$$('main[data-page=work] .ch[id]:not(#work-top)'),openG=g=>grps.forEach(x=>{const on=x==g;x.classList.toggle('shut',!on);const h=$('h2',x);h.setAttribute('aria-expanded',on)});
grps.forEach(g=>{const h=$('h2',g);h.tabIndex=0;h.setAttribute('role','button');const t=()=>{if(innerWidth>900)return;const was=!g.classList.contains('shut');openG(was?null:g);if(!was)g.scrollIntoView({behavior:still?'auto':'smooth'});lay()};h.addEventListener('click',t);h.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();t()}})});openG(grps[0]);


const kept=/back|reload/.test(performance.getEntriesByType('navigation')[0]?.type);
const go=first=>{const id=decodeURIComponent(location.hash.slice(1)),pg=$(`main[data-page="${id}"]`),el=!pg&&id?document.getElementById(id):null,to=pg||el?.closest('main')||$('main');const inG=grps.find(g=>g.contains(el));if(inG)openG(inG);if(to!=page){page.hidden=true;to.hidden=false;page=to}lay();if(pg||!el){if(!first||pg)scrollTo({top:0,behavior:'instant'})}else if(!(first&&kept))el.scrollIntoView({behavior:'instant'})};
addEventListener('hashchange',()=>go());addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash==location.hash){e.preventDefault();go()}});

const cats=$$('.cats button'),gals=$$('.gal');const fits=g=>{const r=$('.rail',g),i=Math.round(r.scrollLeft/(r.children[1].offsetLeft-r.children[0].offsetLeft))||0,n=r.children.length;const o=$('output',g),t=`${i+1} / ${n}`;if(o.textContent!=t)o.textContent=t;const[a,b]=$$('.ctl button',g);a.disabled=!i;b.disabled=i==n-1};
const pick=i=>{cats.forEach((x,j)=>{x.setAttribute('aria-selected',j==i);x.tabIndex=j==i?0:-1});gals.forEach((g,j)=>g.classList.toggle('on',j==i));$$('img',gals[i]).forEach(m=>m.loading='eager');fits(gals[i]);told()};
cats.forEach((x,i)=>{x.addEventListener('click',()=>pick(i));x.addEventListener('keydown',e=>{const m={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(m){e.preventDefault();const j=(i+m+cats.length)%cats.length;pick(j);cats[j].focus()}})});
const wire=g=>{const r=$('.rail',g),by=d=>r.scrollBy({left:d*(r.children[1].offsetLeft-r.children[0].offsetLeft),behavior:still?'auto':'smooth'});r.addEventListener('scroll',()=>fits(g),{passive:true});r.addEventListener('keydown',e=>{if(e.target==r&&(e.key=='ArrowRight'||e.key=='ArrowLeft')){e.preventDefault();by(e.key=='ArrowRight'?1:-1)}});const[a,b]=$$('.ctl button',g);a.addEventListener('click',()=>by(-1));b.addEventListener('click',()=>by(1))};gals.forEach(wire);
$$('[data-nest]').forEach(c=>{const b=$$('.pills button',c),sw=$$('.sw',c);b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',j==i));sw.forEach(s=>[...s.children].forEach((y,j)=>y.classList.toggle('on',j==i)))}))});

const L=$$('[data-layers]').map(el=>{const ly=$$('.ly',el).sort((a,b)=>a.dataset.l-b.dataset.l),bt=$('button',el);let n=+el.dataset.layers||0;const mid=()=>{const o=ly[3],v=n?ly[n-1]:$('.core',el);let y=0,e=v;while(e&&e!=o){y+=e.offsetTop-(e.offsetParent==o?0:0);e=e.offsetParent==o?o:e.offsetParent;if(e==el)break}o.style.transform=v==o?'':`translateY(${Math.round(o.offsetHeight/2-(v.getBoundingClientRect().top-o.getBoundingClientRect().top)-v.offsetHeight/2)}px)`};const tell=()=>{ly.forEach((e,i)=>e.classList.toggle('off',i>=n));ly[3].style.transition='transform .8s cubic-bezier(.4,0,.2,1),background-color .7s,border-color .7s';mid();bt.textContent=n==0?'Who is telling this?':n<4?'And who is telling that?':'Start again'};bt.hidden=false;bt.addEventListener('click',()=>{n=n<4?n+1:0;tell()});tell();return mid});const layersFit=()=>L.forEach(f=>f());

const acc=$('.acc'),tabs=[...acc?.children||[]].filter(e=>e.tagName=='BUTTON'),show=(x,on)=>{x.setAttribute('aria-expanded',on);x.nextElementSibling.classList.toggle('on',on);};
tabs.forEach(x=>x.addEventListener('click',()=>{const open=x.getAttribute('aria-expanded')=='true'&&innerWidth<=900;tabs.forEach(y=>show(y,y==x&&!open));told()}));if(acc&&innerWidth<=900)show(tabs[0],false);
$$('.mr').forEach(b=>b.addEventListener('click',()=>{b.parentNode.classList.add('open');b.remove()}));$('.more')?.addEventListener('click',()=>$('.bio').classList.add('all'));

const r=$('.sl input');if(r){const say=$('.hint'),F=$('.whole .f'),HH=$('.whole .h'),t0=say.textContent;let moved=0;const slide=()=>{const v=r.value/100;F.style.opacity=1-Math.max(0,-v)*.88;HH.style.opacity=1-Math.max(0,v)*.88;const t=v<-.55?'If it is only history, what do we do with the leap?':v>.55?'If it is only fiction, what do we do with the prayers?':moved?'In between, all of it is still here.':t0;if(say.textContent!=t)say.textContent=t};r.addEventListener('input',()=>{moved=1;slide()})}
$$('[data-choices]').forEach(box=>{const out=$('.out',box);$$('.pills button',box).forEach((b,i,all)=>b.addEventListener('click',()=>{all.forEach(y=>y.setAttribute('aria-pressed',y==b));out.innerHTML=b.dataset.say}))});

const f=$('#plan'),sb=(f?$$('.sb',f):[]).map(w=>{const b=$('button',w),l=$('.lbx',w),o=$$('[role=option]',l),v=$('.v',b),name=l.getAttribute('aria-label');let at=0;
 const mark=i=>{at=(i+o.length)%o.length;o.forEach((x,j)=>x.classList.toggle('at',j==at));l.setAttribute('aria-activedescendant',o[at].id);if(l.scrollHeight>l.clientHeight){const x=o[at];if(x.offsetTop<l.scrollTop)l.scrollTop=x.offsetTop-30;else if(x.offsetTop+x.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=x.offsetTop+x.offsetHeight-l.clientHeight+8}};
 const shut=back=>{if(l.hidden)return;l.hidden=true;b.setAttribute('aria-expanded',false);if(back)b.focus({preventScroll:true})};
 const open=()=>{sb.forEach(x=>x.shut());l.hidden=false;l.classList.toggle('up',false);l.style.left='0px';l.style.maxHeight='';b.setAttribute('aria-expanded',true);const w=document.documentElement.clientWidth,q=l.getBoundingClientRect(),m=innerWidth>900?24:16;l.style.left=Math.min(0,w-m-q.right)+Math.max(0,m-q.left)+'px';/* placed first, measured after: the line can move as the menu opens */const r=b.getBoundingClientRect(),h=l.offsetHeight,below=innerHeight-r.bottom-18,above=r.top-80,up=below<h&&above>below;l.classList.toggle('up',up);if(h>(up?above:below))l.style.maxHeight=Math.max(120,up?above:below)+'px';mark(o.findIndex(x=>x.getAttribute('aria-selected')=='true'));l.focus({preventScroll:true})};
 const set=t=>{const i=o.findIndex(x=>x.textContent==t);if(i<0)return;o.forEach((x,j)=>x.setAttribute('aria-selected',j==i));v.textContent=t;b.setAttribute('aria-label',name+': '+t)};
 b.addEventListener('click',()=>l.hidden?open():shut());b.addEventListener('keydown',e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();open()}});
 l.addEventListener('keydown',e=>{const k=e.key;if(k=='Tab'){shut();return}const go={ArrowDown:at+1,ArrowUp:at-1,Home:0,End:o.length-1}[k];if(go!=null){e.preventDefault();mark(go)}else if(k=='Enter'||k==' '){e.preventDefault();set(o[at].textContent);shut(1)}else if(k=='Escape'){e.preventDefault();shut(1)}else if(k.length==1){const n=[...o.keys()].map(i=>(at+1+i)%o.length).find(i=>o[i].textContent.replace(/^(an?|the) /,'').toLowerCase().startsWith(k.toLowerCase()));if(n!=null)mark(n)}});
 o.forEach((x,i)=>{x.addEventListener('pointermove',()=>{if(at!=i)mark(i)});x.addEventListener('click',()=>{set(x.textContent);shut(1)})});
 return{w,shut,set,get:()=>v.textContent}});
addEventListener('pointerdown',e=>sb.forEach(x=>{if(!x.w.contains(e.target))x.shut()}));
const said=()=>{const[a,b,c,d]=sb.map(x=>x.get());return`I am working on ${a} for ${b}. I would like ${c} focused on ${d}.`};
f?.addEventListener('submit',e=>{e.preventDefault();const v=sb.map(x=>x.get());location.href='mailto:anupriy.kanti@gmail.com?subject='+encodeURIComponent(`Enquiry: ${v[2]} — ${v[3]}`)+'&body='+encodeURIComponent(`Hi Anupriy,\n\n${said()}\n\n[Add a line about timing, format or context here.]`)});
$$('.cp').forEach(b=>{const o=$('.t',b),t=o.textContent;let k;b.setAttribute('aria-live','polite');b.addEventListener('click',async()=>{const s=b.dataset.copy=='mail'?'anupriy.kanti@gmail.com':said();let ok=1;try{await navigator.clipboard.writeText(s)}catch{ok=0}if(!ok){const r=document.createRange(),q=getSelection(),n=b.dataset.copy=='mail'?$('.mail a'):$('.say1',f);r.selectNodeContents(n);q.removeAllRanges();q.addRange(r)}o.textContent=ok?'Copied':'Selected';clearTimeout(k);k=setTimeout(()=>o.textContent=t,1800)})});

const glideTo=goal=>{if(still){scrollTo({top:goal(),behavior:'instant'});return}const y0=scrollY,t0=performance.now(),ms=Math.min(1100,450+Math.abs(goal()-y0)*.22);let stop=0;const halt=()=>stop=1;for(const e of['wheel','touchstart'])addEventListener(e,halt,{once:true,passive:true});const step=t=>{if(stop)return;const k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo({top:y0+(goal()-y0)*e,behavior:'instant'});if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};

$$('[data-fill]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();a.dataset.fill.split('|').forEach((t,i)=>sb[i].set(t));glideTo(()=>scrollY+f.getBoundingClientRect().top-innerHeight*.3);f.classList.toggle('lit',false);void f.offsetWidth;setTimeout(()=>f.classList.add('lit'),still?0:650)}));
if(cats.length)pick(0);go(1);document.fonts.ready.then(()=>{lay();layersFit()});addEventListener('load',()=>{lay();layersFit()});
}




{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=new URLSearchParams(location.search);
const box=document.createElement('div');box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:1';document.body.append(box);
const strip=new Image();strip.src=document.body.dataset.strip;
let pts=[],len=0,done=0,tiles=[],heroN=0,footN=0,T=11,tip=7,dpr=1,W=0,X=36,wide=true,home=false,snap=false,sect=[],inks={},cols=[];
const page=()=>$$('main').find(m=>!m.hidden),rect=e=>{const r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top+scrollY,b:r.bottom+scrollY,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+scrollY+r.height/2}};
const ease=k=>k<=0?0:k>=1?1:k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,rad=d=>d*Math.PI/180;

const curve=P=>{const n=P.length,out=[],D=(a,b)=>Math.sqrt(Math.hypot(b[0]-a[0],b[1]-a[1]))||1e-3;for(let i=0;i<n-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n-1,i+2)],t0=0,t1=D(p0,p1),t2=t1+D(p1,p2),t3=t2+D(p2,p3),k=Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*1.6)||1;for(let j=0;j<k;j++){const t=t1+(t2-t1)*j/k,L=(a,b,x,y)=>[(a[0]*(y-t)+b[0]*(t-x))/(y-x),(a[1]*(y-t)+b[1]*(t-x))/(y-x)],A=p0==p1?p1:L(p0,p1,t0,t1),B=L(p1,p2,t1,t2),C=p2==p3?p2:L(p2,p3,t2,t3);out.push(L(L(A,B,t0,t2),L(B,C,t1,t3),t1,t2))}}out.push(P[n-1]);const e=[out[0]];let acc=0;for(let i=1;i<out.length;i++){const a=out[i-1],b=out[i];acc+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(acc>=1){e.push(b);acc=0}}return e};

const arc=(cx,cy,rx,ry,a,b,n=7)=>Array.from({length:n},(_,i)=>{const t=rad(a+(b-a)*i/Math.max(1,n-1));return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});

const road=()=>{const h=rect($('.hero')),m=rect($('.write-wm')),w=m.w,hh=m.h,f=(x,y)=>[m.l+x*w,m.t+y*hh],y0=m.t+1.205*hh,cx=m.l+(wide?.34:.40)*w,foot=wide?h.b+40:y0+150;tip=w*.0104;return[f(.9642,.6194),f(.9710,.5806),f(.9807,.5226),f(.9935,.452),f(1.017,.330),f(1.046,.240),f(1.074,.245),f(1.092,.37),f(1.086,.57),f(1.046,.83),f(.965,1.05),f(.845,1.165),f(.68,1.21),f(.51,1.212),...arc(cx,foot,cx-X,foot-y0,-90,-180,9),[X,foot+70]]};

const tabRows=()=>wide?[$('.cats',page()),$('.acc',page())].filter(Boolean).map(h=>{const b=$$(':scope>button',h).map(rect);return{h,b,l:b[0].l,r:rect(h).r+6,t:Math.min(...b.map(x=>x.t))-2,y:Math.max(...b.map(x=>x.b))+4}}):[];
const nodes=()=>{const s=$('.steps',page());if(!s)return null;const k=$$('i',s).map(rect),o=rect(s);return{s,k,o,y:k[0].cy}};

const swings=()=>[...$$('.r .pen',page()).map(rect).filter(r=>r.w).map(r=>({y:r.cy,b:wide?24:7,d:T*(wide?4.4:3.8)})),...tabRows().map(r=>({y:(r.t+r.y)/2,b:15,d:T*3.6})),...(nodes()?[{y:nodes().y,b:wide?20:6,d:T*3.8}]:[])].sort((a,b)=>a.y-b.y);
const margin=(y0,y1)=>{const P=[];let y=y0,s=1;const walk=to=>{const n=Math.max(1,Math.round((to-y)/210)),st=(to-y)/n;for(let i=1;i<=n;i++){s=-s;P.push([X+(i==n?0:s*(wide?2:.8)),y+st*i])}y=to};for(const r of swings()){if(r.y-r.d<y+20||r.y+r.d>y1-20)continue;walk(r.y-r.d);P.push([X+r.b*.42,r.y-r.d*.42],[X+r.b,r.y],[X+r.b*.42,r.y+r.d*.42],[X,r.y+r.d]);y=r.y+r.d}walk(y1);return P};

const RF=()=>wide?36:15,BW=()=>T*.86;
const peel=y=>{const r=swings().find(z=>Math.abs(z.y-y)<1)||{b:0,d:T*4},e=RF();return[[X+r.b*.42,y-r.d*.42],[X+r.b*.84,y-r.d*.17],[X+r.b+e*.22,y-r.d*.045],[X+r.b+e*.62,y]]};
const point=(i,N,w)=>{const d=(N-i)/(w*4.6);return d<1?Math.max(.1,Math.pow(Math.max(0,d),.62)):1};
const swell=(i,w)=>{const r=RF(),k=i/(r*.8);if(k<1)return w*(.30+.70*k*k*(3-2*k))+T*.16*k*k;const q=(i-r*.8)/(r*1.8);return q<1?w+T*.16*Math.pow(1-q,1.6):w};

const ending=(F,from)=>{const m=rect($('.foot .wm',page())),w=m.w,cx=m.cx,cy=m.t+m.h*.47,rx=w*.625,ry=w*.40,A=[];for(let a=148;a>=-228;a-=20){const k=1+(148-a)/376*.075;A.push([cx+rx*k*Math.cos(rad(a)),cy+ry*k*Math.sin(rad(a))])}return[...margin(from,cy-ry*1.3),[X+1,cy-ry*.45],[X+(A[0][0]-X)*.36,cy+ry*.18],...A]};

const ink=c=>{if(inks[c])return inks[c];const h=Math.max(8,Math.round(T*dpr*1.5)),k=document.createElement('canvas');k.width=2170;k.height=h;const g=k.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(strip,0,0,strip.width,47,0,0,2170,h);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,2170,h);return inks[c]=k};
const mix=(bg,a)=>{const v=bg.match(/[\d.]+/g).slice(0,3).map(Number);return`rgb(${v.map(x=>Math.round(x+(255-x)*a)).join(',')})`};

const slice=(c,im,x,y,an,w,u,ox,oy)=>{const S=2170,k=2*S-8;u=(1765+u)%k;if(u>S-4)u=k-u;const co=Math.cos(an)*dpr,si=Math.sin(an)*dpr;c.setTransform(co,si,-si,co,(x-ox)*dpr,(y-oy)*dpr);c.drawImage(im,Math.max(0,u),0,3,im.height,-.9,-w/2,1.9,w)};
const dirAt=(p,i)=>{const a=p[Math.max(0,i-2)],b=p[Math.min(p.length-1,i+2)];return Math.atan2(b[1]-a[1],b[0]-a[0])};
const width=i=>{let w=T;if(home){const n=tip*2.6,k=Math.max(0,Math.min(1,(i-n)/(T*18)));w=tip*(.62+.38*Math.min(1,i/n))+(T-tip)*k*k*(3-2*k)}const o=T*11;return i>len-o?Math.min(w,T*Math.max(.22,(len-i)/o)):w};
const TH=760;
const paint=(from,to,only)=>{for(let i=from;i<to;i++){const[x,y]=pts[i],an=dirAt(pts,i),w=width(i),im=ink(cols[i]);const solid=home?1-Math.max(0,Math.min(1,(i-tip*2.9)/(T*8))):0;for(const q of tilesAt(y)){if(only&&q!=only)continue;slice(q.g,im,x,y,an,w,i*24/T,q.x,q.y);if(solid>0){const s=w*solid*.94;q.g.fillStyle='#fff';q.g.fillRect(-.9,-s/2,1.9,s)}}}};
const tilesAt=y=>{const a=Math.floor((y-T)/TH),b=Math.floor((y+T)/TH),o=[];if(tiles[a])o.push(tiles[a]);if(b!=a&&tiles[b])o.push(tiles[b]);return o};

const nibC=document.createElement('canvas'),nibG=nibC.getContext('2d');nibC.style.cssText='position:absolute;left:0;top:0';
const nib=()=>{const n=done,L=Math.min(Math.round(T*5.4),len-1-n),back=Math.round(T*5);if(n<6||L<4){nibC.style.display='none';return}nibC.style.display='';
 const S=Math.ceil(T*14.4),A=Math.max(0,n-back),mid=pts[Math.min(len-1,Math.round((A+n+L)/2))],ox=Math.round(mid[0]-S/2),oy=Math.round(mid[1]-S/2);if(nibC.width!=Math.round(S*dpr)){nibC.width=nibC.height=Math.round(S*dpr);nibC.style.width=nibC.style.height=S+'px';nibG.imageSmoothingQuality='high'}
 nibC.style.transform=`translate(${ox}px,${oy}px)`;const g=nibG;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,nibC.width,nibC.height);const put=(i,off,w)=>{const p=pts[i],a=dirAt(pts,i),c=Math.cos(a)*dpr,s=Math.sin(a)*dpr;g.setTransform(c,s,-s,c,(p[0]-ox)*dpr,(p[1]-oy)*dpr);g.fillStyle=cols[i];g.fillRect(-.9,off-w/2,1.9,w)};
 const base=width(n);
 for(let i=A;i<n;i++){const k=(i-A)/(n-A);put(i,0,width(i)*.84*k*k*(3-2*k))}
 for(let i=n;i<=n+L;i++){const k=(i-n)/L,e=Math.min(1,k/.34),w=base*(.84+.16*e*e*(3-2*e))*Math.pow(Math.max(0,1-Math.pow(k,2.1)),.85);put(i,base*.05*k*k,Math.max(.5,w))}
 for(const[o,a,b]of[[-.34,.30,.93],[.36,.22,.80]])for(let i=n+Math.round(L*a);i<=n+L*b;i++){const k=(i-n-L*a)/(L*(b-a));put(i,base*o*(1-k*.35),T*.13*(1-k*.75))}};

const drawTo=n=>{n=Math.max(0,Math.min(len-1,Math.round(n)));if(n>done)paint(done,n);else if(n<done){const hit=new Set();for(let i=n;i<=done;i++)for(const q of tilesAt(pts[i][1]))hit.add(q);for(const q of hit){q.g.setTransform(1,0,0,1,0,0);q.g.clearRect(0,0,q.c.width,q.c.height);for(const[a,b]of q.runs)if(a<n)paint(a,Math.min(b,n),q)}}done=n;nib();twigs.forEach(t=>t.wake())};

let twigs=[],limbs=[];
const twig=(host,pad,color,strokes,{on,time=1200,link,end}={})=>{const r=host.getBoundingClientRect(),c=document.createElement('canvas'),w=Math.min(r.width+2*pad,W-r.left+pad),h=r.height+2*pad;c.width=w*dpr;c.height=h*dpr;c.style.cssText=`position:absolute;left:${r.left-pad}px;top:${r.top+scrollY-pad}px;width:${w}px;height:${h}px`;box.append(c);const g=c.getContext('2d');g.imageSmoothingQuality='high';const im=ink(color);
 const S=strokes.map(s=>({...s,p:s.dot?[s.dot]:curve(s.p)}));let at=0;for(const s of S){s.a=s.at??at;s.b=s.a+(s.dot?6:s.p.length)/(s.speed||1);at=Math.max(at,s.b)}const L=at,ox=r.left-0,oy=r.top+scrollY;S.forEach(s=>{if(s.fork)limbs.push(()=>[s.p.map(q=>[q[0]+ox,q[1]+oy]),s.w])});let k=0,goal=0,raf=0,last=0;
 const show=v=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);const L1=v*L;for(const s of S){if(L1<=s.a)continue;const e=Math.min(1,(L1-s.a)/(s.b-s.a));if(s.dot){const R=s.r*(1-Math.pow(1-e,3));const q=[];for(let a=0;a<=430;a+=6)q.push([s.dot[0]+R*.42*Math.cos(rad(a)),s.dot[1]+R*.42*Math.sin(rad(a))]);q.forEach((p,i)=>slice(g,im,p[0],p[1],dirAt(q,i),R*1.16,300+i*5,-pad,-pad));continue}const n=Math.floor(e*s.p.length);for(let i=0;i<n;i++){const z=s.taper||s.fork&&n<s.p.length-1?point(i,n,s.w):1;slice(g,im,s.p[i][0],s.p[i][1],dirAt(s.p,i),(s.fork?swell(i,s.w):s.w)*z,(s.u||0)+i*24/T,-pad,-pad)}}};
 const step=t=>{const d=(t-last)/time;last=t;k=goal>k?Math.min(goal,k+d):Math.max(goal,k-d*1.6);show(link?k:ease(k));if(k!=goal)raf=requestAnimationFrame(step);else{raf=0;if(k==1&&end)end()}};
 const t={wake(){const v=link?link():on()?1:0;if(v==goal)return;goal=v;if(still||snap){k=v;show(k);if(k==1&&end)end();return}if(link){k=v;show(k);return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}},stop(){cancelAnimationFrame(raf)}};twigs.push(t);return t};
const reach=y=>()=>pts[done]&&done>0&&pts[done][1]>=y-2;


const play=rows=>{const sec=rows[0].closest('.ch'),next=sec.nextElementSibling;let i=0,since=0;
 const gone=()=>next&&next.getBoundingClientRect().top<innerHeight*.6,wake=()=>twigs.forEach(t=>t.wake());
 const step=()=>{if(i>=rows.length)return;const r=rows[i],b=r.getBoundingClientRect(),now=performance.now(),fast=gone()||b.bottom<0;
  if(b.top<innerHeight*.88){since=since||now;if(fast||near(r._cy-2)()||now-since>700){since=0;i++;r.classList.add('turn');wake();const t0=performance.now(),q=()=>{const d=performance.now()-t0,h=gone();if(d>(h?250:2200))r.classList.add('said');if(d>(h?450:4100))return step();setTimeout(q,80)};q();return}}
  setTimeout(step,100)};
 const io=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){io.disconnect();step()}},{threshold:.05});io.observe(sec)};
const near=y=>()=>{const q=pts[Math.min(pts.length-1,done+Math.round(T*3.5))];return done>0&&q&&q[1]>=y-2};   // for the three threads: the tip of the line counts, so a drawing comes with its words
const grow=()=>{const pg=page(),rows=$$('.r',pg);if(!still&&rows.length&&!rows[0].classList.contains('seq')){rows.forEach(r=>r.classList.add('seq'));setTimeout(()=>play(rows))}
 rows.forEach((r,n)=>{const v=$('.pen',r),b=rect(v);if(!b.w)return;const w=b.w,h=b.h,y=h/2,t=BW(),red='#8f3230',F=peel(b.cy).map(p=>[p[0]-b.l,p[1]-b.t]),f0=curve(F).length,x0=F[F.length-1][0];let S;
  if(n==0){const x1=w*.60,m=wide?8:5,ticks=[];for(let i=1;i<=m;i++){const x=x1*i/m;ticks.push({p:[[x,y-t*.2],[x,y-t*(i%4==0?3:1.9)]],w:t*.62,at:f0+(x-x0)*1.01,u:i*170})}const dots=[.70,.79,.87,.94].map((f,i)=>({dot:[w*f,y],r:t*(.40-.06*i),at:f0+x1-x0+14+i*13}));S=[{p:[...F,[x1*.4,y+1],[x1*.7,y-1],[x1,y]],w:t,fork:1},...ticks,...dots]}
  if(n==1){const R=h*.40,cx=wide?w*.94-R*1.06:w*.56,N=wide?2.15:1.75,P=[...F,...(wide?[.3,.62].map((f,i)=>[x0+(cx-R*1.35-x0)*f,y+[2,5][i]]):[]),...(cx-R*1.35>x0+8?[[cx-R*1.35,y+R*.30]]:[]),[cx-R*.62,y+R*.86]];for(let a=100;a>=100-360*N;a-=18){const f=(100-a)/(360*N),q=R*(1-f*.70);P.push([cx+q*1.06*Math.cos(rad(a)),y+q*Math.sin(rad(a))])}S=[{p:P,w:t,fork:1,taper:.5}]}
  if(n==2){const P=[...F],m=wide?64:36,N=wide?3.4:2.3,a=Math.max(x0+4,2);for(let i=1;i<=m;i++){const k=i/m;P.push([a+(w-t-a)*k,y-Math.sin(Math.pow(k,1.45)*N*2*Math.PI)*h*(.02+.40*k*k)])}S=[{p:P,w:t,fork:1,taper:.45}]}
  twig(v,b.l-X+T*2,red,S,{on:()=>near(b.cy-2)()&&(!r.classList.contains('seq')||r.classList.contains('turn')),time:[1600,1600,1400][n]});r._cy=b.cy});

 const nd=nodes();if(nd){const{s:st,k,o}=nd,sec=st.closest('.ch'),tone=sec.matches('.dk')?mix(getComputedStyle(sec).backgroundColor,.62):'#8f3230',F=peel(nd.y).map(p=>[p[0]-o.l,p[1]-o.t]),cx=k.map(r=>r.cx-o.l),cy=k.map(r=>r.cy-o.t);let P;if(wide){const a=F[F.length-1][0],e=cx[2];P=[...F];for(let i=1;i<=12;i++){const x=a+(e-a)*i/12;P.push([x,cy[0]+Math.sin(x*.0052)*2])}}else{P=[...F.slice(0,3),[cx[0]-3,cy[0]],[cx[0],cy[0]+4]];for(let i=1;i<=6;i++)P.push([cx[0]+(i%2?1:-1)*(i%6?1.2:0),cy[0]+(cy[2]-cy[0])*i/6])}twig(st,o.l-X+T*2,tone,[{p:P,w:BW(),fork:1,taper:0}],{on:reach(nd.y-2),time:wide?1700:1300})}
 for(const r of tabRows())outline(r)};

const outline=r=>{const pad=T*2,yt=(r.t+r.y)/2,sw=15,sd=T*3.6,x0=X-pad,y0=r.t-pad,w=Math.min(r.r+pad,W)-x0,h=r.y-r.t+2*pad,c=document.createElement('canvas');c.width=w*dpr;c.height=h*dpr;c.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${w}px;height:${h}px`;box.append(c);const g=c.getContext('2d');g.imageSmoothingQuality='high';const im=ink('#8f3230'),th=BW(),R=11,n=r.b.length,H=r.y-r.t,xv=X+sw+3;

 const open=()=>{const i=Math.max(0,$$(':scope>button',r.h).findIndex(b=>b.getAttribute('aria-selected')=='true'||b.getAttribute('aria-expanded')=='true')),o=17+th/2;return[i?r.b[i].l-o:xv+R*2,i==n-1?r.r:r.b[i+1].l-o,i?1:0]};
 const path=(a,b,m)=>{const lo=x=>r.y+Math.sin(x*.0043+1)*.7,hi=x=>r.t+Math.sin(x*.0061+2)*.7,s=m?1:-1,y0=m?r.y:r.t,P=[[X+sw*.42,yt-s*sd*.42],[X+sw*.84,yt-s*sd*.17],[xv,yt+s*5]],run=(p,q,f)=>{const k=Math.max(1,Math.round((q-p)/120));for(let i=1;i<=k;i++){const x=p+(q-p)*i/k;P.push([x,f(x)])}},bend=(x,y,p,q)=>P.push(...arc(x,y,R,R,p,q,6));
  bend(xv+R,y0-s*R,180,180-s*90);
  if(m){run(xv+R,a-R,lo);bend(a-R,r.y-R,90,0);bend(a+R,r.t+R,180,270)}
  run((m?a:xv)+R,b-R,hi);bend(b-R,r.t+R,-90,0);
  if(b<r.r-R*2){bend(b+R,r.y-R,180,90);run(b+R,r.r,lo)}else P.push([b,r.y-R],[b,r.y]);return curve(P)};
 let[a,b,m]=open(),p=path(a,b,m),v=0,goal=0,raf=0;limbs.push(()=>[p,th]);
 const show=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);const N=p.length,q=Math.floor(v*N);for(let i=0;i<q;i++)slice(g,im,p[i][0],p[i][1],dirAt(p,i),swell(i,th)*point(i,q,th),i*24/T,x0,y0)};
 const run=(ms,f)=>{cancelAnimationFrame(raf);const s=performance.now(),t=z=>{const k=Math.min(1,(z-s)/ms);f(ease(k));show();raf=k<1?requestAnimationFrame(t):0};raf=requestAnimationFrame(t)};
 const on=reach(yt-2);const me={wake(){const z=on()?1:0;if(z==goal)return;goal=z;if(still||snap){cancelAnimationFrame(raf);v=z;show();return}const s=v;run(z?1300:500,k=>v=s+(z-s)*k)},stop(){cancelAnimationFrame(raf);removeEventListener('tabbed',move)}};
 const move=()=>{const[x,y,z]=open();if(x==a&&y==b&&z==m)return;const a0=a,b0=b;if(still||v<1&&!raf){a=x;b=y;m=z;p=path(a,b,m);show();return}if(z!=m||v<1){const v0=v,put=()=>{a=x;b=y;m=z;p=path(a,b,m)};let sw1=0;run(820,k=>{if(k<.36){v=v0*(1-k/.36);return}if(!sw1){sw1=1;put()}v=(k-.36)/.64});return}run(480,k=>{a=a0+(x-a0)*k;b=b0+(y-b0)*k;p=path(a,b,m)})};addEventListener('tabbed',move);twigs.push(me)};

const build=()=>{W=document.documentElement.clientWidth;wide=innerWidth>900;dpr=Math.min(2,devicePixelRatio||1);const pg=page(),inn=$('.ch>.in',pg);home=pg.dataset.page=='home';T=+Q.get('w')||(wide?11:7);const base=inn?inn.getBoundingClientRect().left:W*.05;X=wide?Math.max(26,base-40):13;inks={};twigs.forEach(t=>t.stop());twigs=[];limbs=[];box.replaceChildren();
 sect=$$('.ch',pg).map(s=>{const r=rect(s),bg=getComputedStyle(s).backgroundColor,strong=s.matches('.hero,.foot');return{t:r.t,b:r.b,c:s.matches('.dk')?(strong?'#ffffff':mix(bg,.62)):'#8f3230'}});
 const F=rect($('.foot',pg)).t,head=home?road():[[X,-20],[X+1,60]],from=head[head.length-1][1];pts=curve([...head,...ending(F,from)]);len=pts.length;
 let j=0;cols=pts.map(p=>{let s=sect.find(s=>p[1]>=s.t&&p[1]<s.b);return s?s.c:'#8f3230'});
 heroN=home?pts.findIndex(p=>p[1]>sect[0].b+2):0;footN=pts.findIndex(p=>p[1]>F+4);
 tiles=[];const pad=T*1.6;const add=(i,n)=>{const q=tiles[n]||(tiles[n]={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,runs:[]}),[x,y]=pts[i];q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y);const r=q.runs[q.runs.length-1];if(r&&r[1]>=i)r[1]=i+1;else q.runs.push([i,i+1])};
 pts.forEach((p,i)=>{const a=Math.floor((p[1]-T)/TH),b=Math.floor((p[1]+T)/TH);if(a>=0)add(i,a);if(b!=a&&b>=0)add(i,b)});
 for(const n in tiles){const q=tiles[n];q.x=Math.floor(q.x0-pad);q.y=Math.floor(q.y0-pad);const w=Math.ceil(q.x1+pad)-q.x,h=Math.ceil(q.y1+pad)-q.y;q.c=document.createElement('canvas');q.c.width=w*dpr;q.c.height=h*dpr;q.c.style.cssText=`position:absolute;left:${q.x}px;top:${q.y}px;width:${w}px;height:${h}px`;q.g=q.c.getContext('2d');q.g.imageSmoothingQuality='high';box.append(q.c)}
 box.append(nibC);done=0;nib();grow()};

let played=false,gliding=false;
const aim=()=>{const f=$('.foot',page()).getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight-f.top-f.height*.22)/(f.height*.76)));if(k>0)return Math.round(footN+(len-1-footN)*k);const y=scrollY+innerHeight*.66;let n=heroN;while(n<footN&&pts[n][1]<y)n++;return n};
const glide=()=>{if(!played){gliding=false;return}const d=aim()-done;if(Math.abs(d)<1){gliding=false;return}drawTo(done+(Math.abs(d)<5?Math.sign(d)*Math.min(2,Math.abs(d)):d*.24));requestAnimationFrame(glide)};
const scrolled=()=>{twigs.forEach(t=>t.wake());if(!played||gliding)return;gliding=true;if(still){drawTo(aim());gliding=false}else requestAnimationFrame(glide)};
addEventListener('scroll',scrolled,{passive:true});
let sig='';const now=()=>[page().dataset.page,document.documentElement.clientWidth,Math.round(document.body.offsetHeight/3)].join();
const relay=()=>{const s=now();if(s==sig)return;const other=sig&&s.split(',')[0]!=sig.split(',')[0];sig=s;snap=!other;build();if(other)played=true;if(played||!home)drawTo(aim());else if(introAt)introAt();snap=false};
let introAt=null;addEventListener('laid',()=>{if(strip.complete&&sig)relay()});
Promise.all([document.fonts.ready,new Promise(r=>strip.complete?r():strip.onload=r)]).then(()=>{document.documentElement.classList.add('th');sig=now();build();const start=2.46,dur=2.5;if(!home||still||scrollY>40||Q.has('now')||document.documentElement.matches('.seen')){played=true;drawTo(aim());scrolled();return}const t0=performance.now()-(Q.has('now')?9e3:0);let cur=0;introAt=()=>drawTo(cur*heroN);const f=()=>{const T0=(performance.now()-t0)/1000;cur=ease((T0-start)/dur);if(scrollY>innerHeight*.35){played=true;scrolled();return}drawTo(cur*heroN);if(T0<start+dur+.05)requestAnimationFrame(f);else{played=true;scrolled()}};requestAnimationFrame(f)});

window.threadGaps=async()=>{const pg=page(),R=[];const w=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.nodeValue.trim())continue;const e=n.parentElement;if(e.closest('.lbx,[hidden],.veil,.vh')||getComputedStyle(e).visibility=='hidden')continue;const r=document.createRange();r.selectNodeContents(n);for(const b of r.getClientRects())if(b.width>1)R.push([(e.closest('.ch')?.id||'foot')+': '+n.nodeValue.trim().slice(0,24),b.left,b.top+scrollY+b.height*.14,b.right,b.bottom+scrollY-b.height*.14])}
 $$('.btn,.ph,.pn,img,.rail button',pg).forEach(e=>{const b=e.getBoundingClientRect();if(b.width)R.push(['box '+(e.className||e.tagName)+' '+(e.closest('.ch')?.id||'foot'),b.left,b.top+scrollY,b.right,b.bottom+scrollY])});$$('.bar nav a').forEach(e=>{const b=e.getBoundingClientRect();R.push(['menu',b.left,b.top+0,b.right,b.bottom+0])});
 const by={};pts.forEach(([x,y],i)=>{if(i%2)return;for(const[k,l,t,r,b]of R){if(y<t-60||y>b+60)continue;const d=Math.hypot(Math.max(l-x,0,x-r),Math.max(t-y,0,y-b))-width(i)/2,z=i<heroN?'opening':i>footN?'footer':'margin';if(!by[z]||d<by[z][0])by[z]=[Math.round(d*10)/10,k,Math.round(x),Math.round(y)]}});
 if(home){const sv=$('.write-wm'),m=sv.getBoundingClientRect(),c=sv.cloneNode(true);c.querySelector('mask').remove();c.querySelector('g[mask]').removeAttribute('mask');c.setAttribute('width',m.width);c.setAttribute('height',m.height);c.style.color='#000';const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));await im.decode();const k=document.createElement('canvas');k.width=m.width;k.height=m.height;const g=k.getContext('2d');g.drawImage(im,0,0,m.width,m.height);const px=g.getImageData(0,0,k.width,k.height).data;let best=[1e9];const ink=[];for(let y=0;y<k.height;y+=3)for(let x=0;x<k.width;x+=3)if(px[(y*k.width+x)*4+3]>120)ink.push([m.left+x,m.top+scrollY+y]);for(let i=Math.round(m.width*.06);i<heroN;i+=4){const[x,y]=pts[i];for(const[a,b]of ink){const d=Math.hypot(a-x,b-y)-width(i)/2;if(d<best[0])best=[Math.round(d*10)/10,'letters of the name',Math.round(x),Math.round(y)]}}by.name=best}
 for(const f of limbs){const[q,w]=f();q.forEach(([x,y],i)=>{if(i%3)return;for(const[k,l,t,r,b]of R){if(k=='menu'||/^approach: [123]$/.test(k)||y<t-40||y>b+40)continue;const d=Math.hypot(Math.max(l-x,0,x-r),Math.max(t-y,0,y-b))-w/2;if(!by.branch||d<by.branch[0])by.branch=[Math.round(d*10)/10,k,Math.round(x),Math.round(y)]}})}
 const xs=pts.map((p,i)=>Math.min(p[0],W-p[0])-width(i)/2);let bends=0,prev=0;for(let i=60;i<heroN-12;i+=6){const a=dirAt(pts,i-6),b=dirAt(pts,i+6);let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)>.02){const s=Math.sign(d);if(prev&&s!=prev)bends++;prev=s}}
 return{edge:Math.round(Math.min(...xs)*10)/10,top:Math.round(Math.min(...pts.slice(2).map((p,i)=>home||p[1]>0?p[1]:99))-T/2),turns:bends,by,len}};
window.threadShow=()=>{played=true;build();drawTo(aim())};window.threadAll=()=>{played=true;drawTo(len)};window.threadState=()=>({done,len,heroN,footN,played})
}
