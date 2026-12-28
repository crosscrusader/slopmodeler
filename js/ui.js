{
const $=i=>document.getElementById(i),pick=(set,b)=>set.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
$('views').onclick=e=>{const b=e.target.closest('button');if(b){pick($('views'),b);her.view(b.dataset.v)}};
$('moves').onclick=e=>{const b=e.target.closest('button');if(b){const was=$('moves').querySelector('[aria-pressed=true]').dataset.m;pick($('moves'),b);her.play(b.dataset.m);if((was==='Sword')!==(b.dataset.m==='Sword'))her.view($('views').querySelector('[aria-pressed=true]').dataset.v)}};
$('spin').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);her.turn(on)};
$('cel').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);her.cel(on)};
$('parts').onclick=e=>{const b=e.target.closest('button');if(b){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);her.part(b.dataset.p,on)}};
const chest=()=>{const v=+$('chest').value;$('chestout').textContent=v?v+'%':'Off';her.chest(v/100)};$('chest').oninput=chest;
let KEY='mocha-marks',who='Mocha';const TIPS={turn:'Drag to turn the model. Two fingers move and zoom.',draw:'Draw on the model. Two fingers move the view.',grab:'Drag a spot to pull it where it should be.',puff:'Rub to swell the surface outward.',press:'Rub to push the surface inward.'};
let tool='draw',old=null;const say=t=>{$('say').textContent=t},M=()=>her.mark,store=f=>{try{return f(localStorage)}catch{return null}};
const use=t=>{tool=t;pick($('tools'),$('tools').querySelector(`[data-t=${t}]`));M().tool(t);$('pens').hidden=t!=='draw';say(TIPS[t])};
const fresh=()=>{const e=M().empty();$('undo').disabled=$('clear').disabled=e;$('send').disabled=e&&!$('note2').value.trim();store(s=>e&&!$('note2').value?s.removeItem(KEY):s.setItem(KEY,JSON.stringify({note:$('note2').value,marks:M().read()})))};
if(matchMedia('(pointer:fine)').matches){TIPS.turn='Drag to turn the model. Shift and drag to move the view.';TIPS.draw='Draw on the model. Shift-drag moves, right-drag turns.'};
$('mark').onclick=()=>{document.body.classList.add('edit');M().open();use('draw');fresh()};
$('done').onclick=()=>{document.body.classList.remove('edit');M().close();$('spin').setAttribute('aria-pressed',false)};
$('tools').onclick=e=>{const b=e.target.closest('button');if(b)use(b.dataset.t)};
$('pens').onclick=e=>{const b=e.target.closest('button');if(b){pick($('pens'),b);M().color(b.dataset.c)}};
$('jump').onclick=e=>{const b=e.target.closest('button');if(b)her.view(b.dataset.v)};
$('size').oninput=e=>M().size(e.target.value/100);$('undo').onclick=()=>M().undo();$('note2').oninput=fresh;
let sure=0;$('clear').onclick=()=>{if(Date.now()-sure>4000){sure=Date.now();say('Press Clear again to remove every mark.');return}sure=0;M().clear();say('Cleared.')};
// There is no server behind this page, so marks are saved as a file on the visitor's device.
const save=(doc,saved)=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(doc)],{type:'application/json'}));
 a.href=u;a.download=KEY+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);if(saved)saved();say('Marks saved as '+KEY+'.json in your downloads.')};
$('send').onclick=()=>save({at:new Date().toISOString(),note:$('note2').value.trim().slice(0,600),...M().read()});
// Marks made on an earlier shape of the model cannot be shown on this one, but they can still be saved.
$('sendold').onclick=()=>save({at:new Date().toISOString(),earlier:true,note:old.note||'',...old.marks},()=>{old=null;store(s=>s.removeItem(KEY+'-old'));$('oldies').hidden=true});
// Each model downloads the first time it is shown. Addresses are relative, so the site also works from a repository subfolder on GitHub Pages.
const MODELS={Mocha:'models/mocha.glb?v=1',Serie:'models/serie.glb?v=2'},got={};
const load=async n=>{try{const r=await fetch(MODELS[n]);if(!r.ok)throw new Error(MODELS[n]+': '+r.status);return await r.arrayBuffer()}catch(e){e.missing=true;throw e}};
const notes={},wait=()=>new Promise(r=>setTimeout(r,40));
const change=async n=>{if(n===who)return;const bs=[...$('cast').children];bs.forEach(b=>b.disabled=true);$('mark').disabled=true;$('note').textContent='Loading the model…';$('note').hidden=false;await wait();
 let move=$('moves').querySelector('[aria-pressed=true]').dataset.m;if(move==='Sword'||move==='Stroll')move=n==='Serie'?'Stroll':'Sword';
 try{const data=got[n]?null:await load(n);await her.show(n,()=>data,move);got[n]=true;notes[who]=$('note2').value;who=n;KEY=n.toLowerCase()+'-marks';old=null;$('note2').value=notes[n]||'';document.querySelector('h1').textContent=n;pick($('cast'),bs.find(b=>b.dataset.n===n));document.querySelectorAll('[data-for]').forEach(b=>{b.hidden=b.dataset.for!==n});pick($('moves'),$('moves').querySelector(`[data-m=${move}]`));if(move==='Sword'||move==='Stroll')her.view($('views').querySelector('[aria-pressed=true]').dataset.v);$('note').hidden=true;back()}
 catch(e){console.error(e);$('note').textContent=e.missing?'That model did not download. Check your connection and try again.':'That model could not be loaded.';$('mark').disabled=false}
 bs.forEach(b=>b.disabled=false)};
$('cast').onclick=e=>{const b=e.target.closest('button');if(b)change(b.dataset.n)};
const back=()=>{M().listen(fresh);$('mark').disabled=false;const d=store(s=>JSON.parse(s.getItem(KEY)||'null'));if(d){$('note2').value=d.note||'';if(!M().write(d.marks)){old=d;store(s=>{s.setItem(KEY+'-old',JSON.stringify(d));s.removeItem(KEY)})}}if(!old)old=store(s=>JSON.parse(s.getItem(KEY+'-old')||'null'));$('oldies').hidden=!old};
const go=()=>load('Mocha').then(b=>her.start(b)).then(()=>{got.Mocha=true;$('note').hidden=true;back();[...$('cast').children].forEach(b=>b.disabled=false);if(location.hash!=='#still')requestAnimationFrame(her.loop)});
window.ready=(window.her?go():Promise.reject()).catch(e=>{$('note').textContent=location.protocol==='file:'?'The 3D model only loads from a web server. Open the published site, or see README.md to run it on this computer.':e&&e.missing?'The 3D model did not download. Check your connection and reload the page.':'This browser could not show the 3D model. It needs WebGL.';console.error(e)});
}
