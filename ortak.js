// Fİ-UP dijital kart demosu: iki sayfanın ortak kısmı
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sv=(d,f)=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="${f?0:9}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IK={
 kahve:['Kahve',sv('<path d="M16 38h54v22c0 15-11 24-27 24S16 75 16 60z" fill="currentColor"/><path d="M72 44h5c17 0 17 24-5 24M34 24c-5-6 5-8 0-14M52 24c-5-6 5-8 0-14"/>'),'1 kahve',['Bugün tüm tatlılar yarı fiyat!','Seni özledik, kahven bizden.','Yeni çekirdeğimiz geldi, denemeye gel.']],
 tatli:['Tatlı',sv('<path d="M14 58h72L76 86H24z" fill="currentColor"/><path d="M20 56c-6-20 14-22 18-20 4-18 28-14 28 0 14-2 20 10 14 20M50 22v-8"/>'),'1 tatlı',['Bugün ikinci dilim bizden!','Fırından yeni çıktı, sıcakken gel.','Hafta sonu pastalarda yüzde 15 indirim.']],
 yemek:['Yemek',sv('<path d="M30 12v28M18 12v18c0 14 24 14 24 0V12M30 42v46M72 88V12c-16 8-18 34-14 44h14"/>'),'1 menü',['Öğle menüsünde ayran bizden!','Akşam rezervasyonuna tatlı hediye.','Bugün iki porsiyona bir içecek hediye.']],
 kuafor:['Kuaför',sv('<circle cx="28" cy="76" r="13"/><circle cx="72" cy="76" r="13"/><path d="M36 66 70 12M64 66 30 12"/>'),'1 kesim',['Bu hafta bakım kürü bizden!','Saçın uzamıştır, yerin hazır.','Hafta içi randevularda yüzde 10 indirim.']],
 magaza:['Mağaza',sv('<path d="M20 34h60l6 54H14zM34 44V28c0-22 32-22 32 0v16"/>'),'1 hediye',['Yeni sezon geldi, ilk sen gör.','Bugün ikinci ürün yarı fiyat!','Sana özel indirimin hazır.']]};

const RK=['#05262F','#7A1F3D','#1C3FA8','#B3261E','#5A3420','#1F6B3A'];
const q=new URLSearchParams(location.hash.slice(1));
const temiz=(s,n)=>(s||'').replace(/\s+/g,' ').trim().slice(0,n);
const C={ad:temiz(q.get('ad'),24)||'Senin Kafen',renk:/^#?[0-9a-f]{6}$/i.test(q.get('renk')||'')?'#'+q.get('renk').replace('#',''):RK[0],ikon:Object.hasOwn(IK,q.get('ikon')||'')?q.get('ikon'):'kahve',hedef:Math.min(9,Math.max(4,parseInt(q.get('hedef'))||5)),hediye:temiz(q.get('hediye'),16)};
if(!C.hediye)C.hediye=IK[C.ikon][2];
C.tip=['puan','seviye'].includes(q.get('tip'))?q.get('tip'):'damga';{const y=(q.get('yer')||'').split(',').map(Number);C.yer=y.length===2&&y.every(Number.isFinite)&&Math.abs(y[0])<85&&Math.abs(y[1])<=180?y:null}
C.puan=Math.min(500,Math.max(50,Math.round((parseInt(q.get('puan'))||100)/50)*50));
const S={puan:60,ziyaret:3,damga:3,sube:'Merkez',top:0,hed:0,bil:0,olay:[],logo:null,mesgul:false};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
const kar=(a,b,o)=>hex(rgb(a).map((x,i)=>x+(rgb(b)[i]-x)*o));
const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
function renk(){const r=document.documentElement.style,acik=lum(C.renk)>.36,koyu=acik?kar(C.renk,'#000000',.72):C.renk;const st=C.renk.toLowerCase()==='#05262f'?'#B6F5DA':kar(C.renk,'#ffffff',acik?.62:.8);
 r.setProperty('--k',C.renk);r.setProperty('--kt',acik?'#10181a':'#ffffff');r.setProperty('--ks',st);r.setProperty('--kd',koyu);r.setProperty('--kdt',st)}

const kok=()=>location.origin+location.pathname.replace(/[^/]*$/,'');
const link=(sayfa='')=>{const p=new URLSearchParams();if(C.ad!=='Senin Kafen')p.set('ad',C.ad);if(C.renk.toLowerCase()!==RK[0].toLowerCase())p.set('renk',C.renk.slice(1));if(C.tip!=='damga')p.set('tip',C.tip);if(C.puan!==100)p.set('puan',C.puan);if(C.yer)p.set('yer',C.yer.map(x=>x.toFixed(5)).join(','));if(C.ikon!=='kahve')p.set('ikon',C.ikon);if(C.hedef!==5)p.set('hedef',C.hedef);if(C.hediye!==IK[C.ikon][2])p.set('hediye',C.hediye);const t=p.toString();return kok()+sayfa+(t?'#'+t:'')};
function logoKoy(){$$('[data-lg]').forEach(e=>{e.innerHTML='';if(S.logo){const i=new Image();i.src=S.logo;i.alt='';e.append(i)}else e.innerHTML=IK[C.ikon][1]})}
const SV=[['Bronz',0,5],['Gümüş',5,10],['Altın',10,15]];
const seviye=()=>S.ziyaret>=SV[2][1]?2:S.ziyaret>=SV[1][1]?1:0;
const dolu=()=>C.tip==='damga'?S.damga>=C.hedef:C.tip==='puan'?S.puan>=C.puan:false;
const birim=()=>({damga:'1 damga',puan:'10 puan',seviye:'1 ziyaret'})[C.tip];
const kalan=()=>{if(C.tip==='seviye'){const l=seviye();return l===2?'En üst seviye.':`${SV[l+1][0]} için ${SV[l+1][1]-S.ziyaret} ziyaret kaldı.`}return C.tip==='puan'?`${C.hediye} için ${Math.max(0,C.puan-S.puan)} puan kaldı.`:`${C.hediye} için ${Math.max(0,C.hedef-S.damga)} damga kaldı.`};
const ozet=()=>C.tip==='damga'?`${C.hedef} damgaya ${C.hediye} hediye`:C.tip==='puan'?`${C.puan} puana ${C.hediye} hediye`:'Geldikçe indirimin artar';
// kartı okut: ne eklendiğini ve seviye atlanıp atlanmadığını döndürür
function isle(p){const o=seviye();if(C.tip==='damga'){S.damga=Math.min(C.hedef,S.damga+1);return{m:`${S.damga}. damga`}}if(C.tip==='puan'){S.puan+=p;return{m:`+${p} puan`}}S.ziyaret++;return{m:`${S.ziyaret}. ziyaret`,atla:seviye()>o?SV[seviye()]:null}}
function odul(){if(C.tip==='damga')S.damga=0;else if(C.tip==='puan')S.puan=Math.max(0,S.puan-C.puan)}
const MS={dogum:()=>`Doğum günün kutlu olsun! ${C.hediye} bizden.`,ozledik:()=>C.tip==='seviye'?`Seni özledik. Bu hafta gel, %${SV[seviye()][2]} indirimin seni bekliyor.`:`Seni özledik. Bu hafta gel, ${birim()} bizden.`};
function damgalar(yeni){const d=$('#dm'),et=$$('.kart .ka span'),sag=$('.kart [data-hd]');d.className='dm';
 if(C.tip==='damga'){const n=C.hedef+1,sut=Math.ceil(n/2);d.style.gridTemplateColumns=`repeat(${sut},1fr)`;
  if(d.querySelectorAll('.s').length!==n||!yeni){d.innerHTML='';for(let i=0;i<n;i++){const s=document.createElement('div');s.className='s'+(i===C.hedef?' h':'');s.innerHTML=`${i===C.hedef?'Hediye':i+1}<i>${IK[C.ikon][1]}</i>`;d.append(s)}}
  [...d.children].forEach((s,i)=>s.classList.toggle('d',i<S.damga||(i===C.hedef&&S.damga>=C.hedef)));
  et[0].textContent='Damga';et[1].textContent='Hediye';sag.textContent=C.hediye;$('#say').textContent=dolu()?'Kazandı!':`${S.damga} / ${C.hedef}`;return}
 d.style.gridTemplateColumns='1fr';
 if(C.tip==='puan'){if(!d.querySelector('.pn'))d.innerHTML='<div class="pn"><b></b>puan<div class="cb"><i></i></div><span></span></div>';
  d.classList.toggle('dolu',dolu());d.querySelector('b').textContent=S.puan;d.querySelector('.pn span').textContent=dolu()?`${C.hediye} kazandın`:kalan();const y=Math.min(100,S.puan/C.puan*100);requestAnimationFrame(()=>d.querySelector('.cb i').style.width=y+'%');
  et[0].textContent='Puan';et[1].textContent='Hediye';sag.textContent=C.hediye;$('#say').textContent=dolu()?'Kazandı!':`${S.puan} / ${C.puan}`;return}
 const l=seviye();if(!d.querySelector('.sv'))d.innerHTML='<div class="sv"><div class="md">'+SV.map(x=>`<div><i></i>${x[0]}</div>`).join('')+'</div><div class="cb"><i></i></div><span></span></div>';
 d.classList.add('l'+l);[...d.querySelectorAll('.md div')].forEach((e,i)=>{e.classList.toggle('on',i<=l);e.classList.toggle('simdi',i===l)});d.querySelector('.sv span').textContent=kalan();const y=Math.min(100,S.ziyaret/SV[2][1]*100);requestAnimationFrame(()=>d.querySelector('.cb i').style.width=y+'%');
 et[0].textContent='Seviye';et[1].textContent='İndirimin';sag.textContent='%'+SV[l][2];$('#say').textContent=SV[l][0]}
function duyur(m){const d=$('#duyuru');d.textContent=m;d.hidden=false;clearTimeout(duyur.t);duyur.t=setTimeout(()=>d.hidden=true,2600)}
function bildir(m){const b=document.createElement('button');b.className='bn';b.innerHTML='<div class="lg"></div><div><b></b><em></em></div>';const l=b.querySelector('.lg');if(S.logo){const i=new Image();i.src=S.logo;i.alt='';l.append(i)}else l.innerHTML=IK[C.ikon][1];b.querySelector('b').textContent=C.ad;b.querySelector('em').textContent=m;b.onclick=()=>kartaGit();const k=$('#bl');k.querySelector('.bos')?.remove();k.prepend(b);while(k.children.length>2)k.lastChild.remove()}
function bosKilit(m){$('#bl').innerHTML='';const p=document.createElement('p');p.className='bos';p.textContent=m;$('#bl').append(p)}
const logoSakla=()=>{try{S.logo?sessionStorage.setItem('logo',JSON.stringify([C.ad,S.logo])):sessionStorage.removeItem('logo')}catch(e){}};
const logoAl=()=>{try{const l=JSON.parse(sessionStorage.getItem('logo'));if(l&&l[0]===C.ad&&/^data:image\/png/.test(l[1]))S.logo=l[1]}catch(e){}};
function qrKoy(e,m){qrcode.stringToBytes=s=>[...new TextEncoder().encode(s)];const k=qrcode(0,'L');k.addData(m);k.make();e.innerHTML=k.createSvgTag({cellSize:4,margin:0,scalable:true})+'<div class="isin"></div>'}
