// Saves every tick, price and answer in this browser. "Save to file" moves them to another device.
(()=>{
const K='narkhede-home-1',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let S={i:{},q:{},n:{}},ok=true;
try{const t=JSON.parse(localStorage.getItem(K));if(t&&t.i&&t.q&&t.n)S=t}catch(e){ok=false}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));ok=true}catch(e){ok=false}const m=$('#msg');if(m)m.textContent=ok?'Saved in this browser.':'This browser does not save. Use "Save to file" before you close the page.'};
const num=t=>{t=String(t||'').replace(/[^\d.,]/g,'').replace(/,/g,'');return t?parseFloat(t)||0:0},rs=v=>'₹ '+Math.round(v).toLocaleString('en-IN');
const ST={o:'Order',l:'Later',n:'No'};
function sum(){let t=0,n={o:0,l:0,n:0,'':0},miss=0;for(const r of $$('.it tr[data-n]')){const v=S.i[r.dataset.n]||{},s=v.s||'',p=num(v.p)*+r.dataset.q;r.dataset.s=s;const o=r.querySelector('.tot');if(o)o.textContent=num(v.p)?rs(p):'';n[s]++;if(s=='o'){t+=p;if(!num(v.p))miss++}}
 const e=$('#sum');if(e)e.innerHTML=`<span><b>${n.o}</b> to order</span><span><b>${n.l}</b> later</span><span><b>${n.n}</b> no</span><span><b>${n['']}</b> not decided</span><span>Total of ordered items <b>${rs(t)}</b></span>`+(miss?`<span>${miss} ordered items have no price yet</span>`:'')}
function fill(){for(const r of $$('.it tr[data-n]')){const v=S.i[r.dataset.n]||{};r.querySelector('select').value=v.s||'';r.querySelector('input').value=v.p||''}for(const t of $$('textarea[data-q]'))t.value=S.q[t.dataset.q]||'';for(const t of $$('textarea[data-note]'))t.value=S.n[t.dataset.note]||'';sum();filt()}
document.addEventListener('input',e=>{const t=e.target,r=t.closest('tr[data-n]');if(r){const v=S.i[r.dataset.n]||(S.i[r.dataset.n]={});t.tagName=='SELECT'?v.s=t.value:v.p=t.value;if(!v.s&&!v.p)delete S.i[r.dataset.n];save();sum()}
 else if(t.dataset.q){t.value?S.q[t.dataset.q]=t.value:delete S.q[t.dataset.q];save()}else if(t.dataset.note){t.value?S.n[t.dataset.note]=t.value:delete S.n[t.dataset.note];save()}});
const dl=(name,txt,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
const on=(i,f)=>{const e=$(i);if(e)e.onclick=f};
on('#exp',()=>dl('home-answers.json',JSON.stringify(S,null,1),'application/json'));
on('#imp',()=>$('#file').click());
if($('#file'))$('#file').onchange=async e=>{const m=$('#msg');try{const t=JSON.parse(await e.target.files[0].text());if(!t.i||!t.q||!t.n)throw 0;S=t;save();fill();m.textContent='File loaded.'}catch(x){m.textContent='This file does not fit. Choose a file that you saved with "Save to file".'}e.target.value=''};
on('#print',()=>print());
const c=t=>'"'+(/^[=+\-@]/.test(t)?"'":'')+String(t).replace(/"/g,'""')+'"';
on('#csv',()=>{const L=[['No.','Room','Item','Size in mm','Material','Quantity','Unit','Trade','Who supplies','Origin','Decision','Price per unit','Total']];for(const r of $$('.it tr[data-n]')){const v=S.i[r.dataset.n]||{},d=r.dataset;L.push([d.n,d.room,d.name,d.size,d.mat,d.q,d.unit,d.trade,d.own,d.ask,ST[v.s]||'',v.p?num(v.p):'',v.p?Math.round(num(v.p)*d.q):''])}dl('checklist.csv','\ufeff'+L.map(r=>r.map(c).join(',')).join('\r\n'),'text/csv')});
on('#qcsv',()=>{const L=[['No.','Rooms','Question','Answer in the chat','Your answer']];for(const l of $$('.qs li'))L.push([l.dataset.id,l.dataset.rooms,l.querySelector('h3').textContent,(l.querySelector('.a')||{}).textContent||'',S.q[l.dataset.id]||'']);dl('questions.csv','\ufeff'+L.map(r=>r.map(c).join(',')).join('\r\n'),'text/csv')});
function filt(){const R=$('#fr'),T=$('#ft'),D=$('#fd');if($('.qs')&&R){let n=0;for(const l of $$('.qs li')){const h=(R.value&&!l.dataset.rooms.split(' ').includes(R.value))||(T.value=='open'&&(l.dataset.open==null||S.q[l.dataset.id]))||(T.value=='done'&&l.dataset.open!=null&&!S.q[l.dataset.id]);l.hidden=h;n+=!h}$('#cnt').textContent=n+' questions'}
 else if(R){for(const b of $$('.it tbody')){let n=0;for(const r of b.querySelectorAll('tr[data-n]')){const s=(S.i[r.dataset.n]||{}).s||'';const h=(R.value&&r.dataset.code!=R.value)||(T.value&&r.dataset.trade!=T.value)||(D.value&&(D.value=='x'?s!='':s!=D.value));r.hidden=!!h;n+=!h}b.hidden=!n}}}
for(const s of['#fr','#ft','#fd'])if($(s))$(s).onchange=filt;fill();
})();
