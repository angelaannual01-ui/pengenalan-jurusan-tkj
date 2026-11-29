const $=s=>document.querySelector(s);
const card=(i,t,d)=>`<div class="card glass reveal"><div class="ic">${i}</div><h3>${t}</h3><p>${d}</p></div>`;
const fill=(id,a)=>$(id).innerHTML=a.map(x=>card(...x)).join('');
fill('#kom',[
['🖥️','Computer Hardware','Merakit, memeriksa, dan merawat komponen komputer.'],
['🌐','Computer Networking','Membangun jaringan LAN dan memahami pengalamatan IP.'],
['🗄️','Server Administration','Mengelola layanan server agar berjalan stabil.'],
['🛡️','Cyber Security','Mengamankan data dan jaringan dari ancaman.'],
['💽','Operating System','Instalasi dan konfigurasi Windows serta Linux.'],
['💡','Fiber Optic','Dasar penyambungan dan pengukuran kabel serat optik.'],
['🧩','Web Technology','Mengenal cara kerja web dan hosting sederhana.'],
['🔧','Network Troubleshooting','Mencari dan memperbaiki penyebab gangguan jaringan.']]);
fill('#fas',[
['🏫','Laboratorium komputer','Ruang praktik untuk belajar perangkat keras dan lunak.'],
['📡','Perangkat jaringan','Alat untuk latihan membangun jaringan.'],
['🔀','Router dan switch','Perangkat inti untuk latihan konfigurasi.'],
['🔌','Kabel UTP dan fiber optik','Media transmisi untuk praktik instalasi.'],
['🛠️','Peralatan crimping','Alat untuk membuat kabel LAN sendiri.'],
['💻','Komputer praktik','Unit komputer untuk latihan sehari-hari.'],
['🗃️','Perangkat server','Perangkat untuk belajar administrasi server.']]);
fill('#kar',[
['🧭','Network Administrator','Mengelola dan memantau jaringan organisasi.'],
['🎧','IT Support','Membantu pengguna menyelesaikan masalah teknologi.'],
['⚙️','System Administrator','Menjaga sistem dan server tetap andal.'],
['🖱️','Teknisi Komputer','Memperbaiki dan merawat komputer.'],
['🛰️','Network Engineer','Merancang dan membangun infrastruktur jaringan.'],
['🔐','Cyber Security Specialist','Melindungi sistem dari serangan digital.'],
['👨‍💻','Web Developer','Membuat dan mengelola situs serta aplikasi web.'],
['🧰','Teknisi Jaringan','Memasang dan memelihara jaringan di lapangan.']]);
fill('#ung',[
['🙌','Belajar teknologi langsung','Teori langsung dipraktikkan pada perangkat nyata.'],
['🧠','Problem solving','Terbiasa mencari akar masalah dan solusinya.'],
['🛠️','Keterampilan praktik','Punya hasil kerja nyata yang bisa ditunjukkan.'],
['🚀','Ikut perkembangan teknologi','Materi mengikuti kebutuhan industri.'],
['💼','Peluang kerja luas','Banyak bidang kerja yang terbuka.'],
['🎓','Lanjut ke bidang IT','Fondasi kuat untuk kuliah di jurusan IT.']]);
const ph=src=>`<div class="ph photo-panel" style="background-image:url('${src}')" role="img"></div>`;
const mk=(id,arr)=>$(id).innerHTML=arr.map(([title,src])=>`<button data-t="${title}" aria-label="Perbesar: ${title}">${ph(src)}<b>${title}</b></button>`).join('');
mk('#keg',[
['Praktik merakit komputer','images/galeri-01.jpg'],
['Kegiatan di laboratorium komputer','images/galeri-02.jpg'],
['Belajar dan praktik komputer','images/galeri-03.jpg'],
['Suasana ruang praktik komputer','images/galeri-04.jpg'],
['Praktik perangkat dan jaringan','images/galeri-05.jpg'],
['Kolaborasi siswa dalam proyek komputer','images/galeri-06.jpg']
]);
const lb=$('#lb'),close=()=>lb.classList.remove('on');
document.addEventListener('click',e=>{const b=e.target.closest('.gal button');if(b){$('#lbimg').style.backgroundImage=b.querySelector('.ph').style.backgroundImage;$('#lbcap').textContent=b.dataset.t;lb.classList.add('on');$('#x').focus()}else if(e.target===lb||e.target.id==='x')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('#burger').onclick=()=>{const o=$('#links').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$('#links').onclick=()=>$('#links').classList.remove('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// efek interaktif
(()=>{const pg=document.createElement('div');pg.id='prog';const gl=document.createElement('div');gl.id='glow';document.body.append(pg,gl);
addEventListener('scroll',()=>{const h=document.documentElement;pg.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
document.addEventListener('pointermove',e=>{gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px';const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');if(e.pointerType==='mouse')c.style.transform='perspective(700px) rotateX('+((y/r.height-.5)*-8)+'deg) rotateY('+((x/r.width-.5)*8)+'deg) translateY(-8px)'});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const n=+e.target.dataset.n;let t0;const f=t=>{t0=t0||t;const p=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>cio.observe(el));
const ls=[...document.querySelectorAll('.links a')];
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>nio.observe(s));
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')});
})();
// banner bergerak (marquee foto)
(()=>{const bn=document.querySelector('.banner'),tr=document.createElement('div');tr.className='track';
[...bn.children].forEach(d=>tr.appendChild(d));bn.appendChild(tr);[...tr.children].forEach(d=>tr.appendChild(d.cloneNode(true)));
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let x=0,last=performance.now();
function mv(t){const dt=Math.min(t-last,60);last=t;const half=tr.scrollWidth/2;x=(x+dt*0.035)%half;tr.style.transform='translateX('+(-x)+'px)';requestAnimationFrame(mv)}
requestAnimationFrame(mv)})();
// jaringan partikel
const cv=$('#net'),cx=cv.getContext('2d');let W,H,P=[];
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,Math.floor(W/16))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
size();addEventListener('resize',size);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(){cx.clearRect(0,0,W,H);P.forEach((p,i)=>{if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
cx.fillStyle='rgba(34,211,238,.8)';cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<140){cx.strokeStyle=`rgba(80,150,255,${.35*(1-d/140)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});requestAnimationFrame(draw)})();
// terminal
const lines=['$ ping smkm1yk.local','Reply: bytes=32 time<1ms','$ ip addr add 192.168.1.10/24','$ systemctl status nginx','active (running)','$ siap membangun masa depan_'];
let li=0,ci=0,out='';const T=$('#typed');
function type(){if(li>=lines.length){return}const l=lines[li];if(still){T.textContent=lines.join('\n');return}
if(ci<l.length){T.textContent=out+l.slice(0,++ci);setTimeout(type,l[0]==='$'?45:15)}else{out+=l+'\n';li++;ci=0;setTimeout(type,350)}}
type();
