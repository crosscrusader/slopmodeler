{
const $=i=>document.getElementById(i),pick=(set,b)=>set.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
$('views').onclick=e=>{const b=e.target.closest('button');if(b){pick($('views'),b);her.view(b.dataset.v)}};
$('moves').onclick=e=>{const b=e.target.closest('button');if(b){const was=$('moves').querySelector('[aria-pressed=true]').dataset.m;pick($('moves'),b);her.play(b.dataset.m);if((was==='Sword')!==(b.dataset.m==='Sword'))her.view($('views').querySelector('[aria-pressed=true]').dataset.v)}};
$('spin').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);her.turn(on)};
$('cel').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);her.cel(on)};
const chest=()=>{const v=+$('chest').value;$('chestout').textContent=v?v+'%':'Off';her.chest(v/100)};$('chest').oninput=chest;
const slug=n=>n.toLowerCase().replace(/ /g,'-');let KEY='mocha-marks',who='Mocha';const TIPS={turn:'Drag to turn the model. Two fingers move and zoom.',draw:'Draw on the model. Two fingers move the view.',grab:'Drag a spot to pull it where it should be.',puff:'Rub to swell the surface outward.',press:'Rub to push the surface inward.'};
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
const MODELS={Mocha:'models/mocha.glb?v=5',Sasha:'models/sasha.glb?v=2',Serie:'models/serie.glb?v=6','War Queen':'models/lotus.glb?v=1'},got={};
const load=async n=>{try{const r=await fetch(MODELS[n]);if(!r.ok)throw new Error(MODELS[n]+': '+r.status);return await r.arrayBuffer()}catch(e){e.missing=true;throw e}};
const notes={},wait=()=>new Promise(r=>setTimeout(r,40));
const change=async n=>{if(n===who)return;const bs=[...$('cast').children];bs.forEach(b=>b.disabled=true);$('mark').disabled=$('sculpt').disabled=true;$('note').textContent='Loading the model…';$('note').hidden=false;await wait();
 let move=$('moves').querySelector('[aria-pressed=true]').dataset.m;if(move==='Sword'||move==='Stroll')move={Mocha:'Sword',Serie:'Stroll'}[n]||'Walk';
 try{const data=got[n]?null:await load(n);await her.show(n,()=>data,move);got[n]=true;notes[who]=$('note2').value;const was=who;who=n;KEY=slug(n)+'-marks';old=null;$('note2').value=notes[n]||'';document.querySelector('h1').textContent=n;pick($('cast'),bs.find(b=>b.dataset.n===n));document.querySelectorAll('[data-for]').forEach(b=>{b.hidden=b.dataset.for!==n});$('style').hidden=n==='War Queen';pick($('moves'),$('moves').querySelector(`[data-m=${move}]`));if(move==='Sword'||move==='Stroll'||n==='War Queen'||was==='War Queen')her.view($('views').querySelector('[aria-pressed=true]').dataset.v);$('note').hidden=true;back();await recall()}
 catch(e){console.error(e);$('note').textContent=e.missing?'That model did not download. Check your connection and try again.':'That model could not be loaded.';$('mark').disabled=$('sculpt').disabled=false}
 bs.forEach(b=>b.disabled=false)};
$('cast').onclick=e=>{const b=e.target.closest('button');if(b)change(b.dataset.n)};
const back=()=>{M().listen(fresh);$('mark').disabled=$('sculpt').disabled=false;const d=store(s=>JSON.parse(s.getItem(KEY)||'null'));if(d){$('note2').value=d.note||'';if(!M().write(d.marks)){old=d;store(s=>{s.setItem(KEY+'-old',JSON.stringify(d));s.removeItem(KEY)})}}if(!old)old=store(s=>JSON.parse(s.getItem(KEY+'-old')||'null'));$('oldies').hidden=!old};
// Style, Objects and Sculpt menus. `who`, `KEY`, `say`-style helpers and `pick` come from the page script above.
const ST=()=>her.studio,SC=()=>her.studio.sculpt,SKEY=()=>slug(who)+'-studio';
const KINDS=['front','back','face','brow','eye','iris','mouth'];
let hairFile=null;const needHair=()=>hairFile=hairFile||fetch('models/hair.json?v=4').then(r=>{if(!r.ok)throw new Error('hair.json: '+r.status);return r.json()}).then(d=>ST().data(d)).catch(e=>{hairFile=null;throw e});
const remember=()=>store(s=>{const d=ST().read(),plain=KINDS.every(k=>d[k]==='Original')&&!d.color&&!Object.keys(d.sculpt).length;plain?s.removeItem(SKEY()):s.setItem(SKEY(),JSON.stringify(d))});
const panel=n=>{document.body.classList.remove('style','sculpt');if(n)document.body.classList.add(n)};
// ---- face and hair: step through the types
const drawStyle=()=>{const now=ST().now;for(const k of KINDS)$('t-'+k).textContent=now[k];let any=!!now.color;$('colors').querySelectorAll('button').forEach(b=>{const on=b.dataset.c===(now.color||'');if(on)any=false;b.setAttribute('aria-pressed',on)});$('anycolor').parentElement.classList.toggle('on',any);$('anycolor').value=now.color||ST().tint()};
$('style').onclick=()=>{panel('style');drawStyle();$('saystyle').textContent='';$('spin').getAttribute('aria-pressed')==='true'&&$('spin').click();requestAnimationFrame(()=>requestAnimationFrame(()=>ST().face()))};
const choose=async(k,v)=>{if((k==='front'||k==='back')&&!ST().ready){$('saystyle').textContent='Loading hair…';try{await needHair()}catch(x){console.error(x);$('saystyle').textContent='The hair did not download. Check your connection and try again.';return}$('saystyle').textContent=''}ST().set(k,v);drawStyle();remember()};
let busy=false;$('steps').onclick=async e=>{const b=e.target.closest('button');if(!b||busy)return;busy=true;try{const k=b.dataset.k,T=ST().types()[k];await choose(k,T[(T.indexOf(ST().now[k])+ +b.dataset.d+T.length)%T.length])}finally{busy=false}};
$('colors').onclick=e=>{const b=e.target.closest('button');if(b)choose('color',b.dataset.c||null)};
let tinting=0;$('anycolor').oninput=e=>{const v=e.target.value;cancelAnimationFrame(tinting);tinting=requestAnimationFrame(()=>choose('color',v))};
$('plainall').onclick=()=>{for(const k of KINDS)if(ST().now[k]!=='Original')ST().set(k,'Original');ST().set('color',null);drawStyle();remember()};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>panel(null));
// ---- objects drawer
const EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',drawObjects=()=>{const L=ST().objects(),at=document.activeElement&&document.activeElement.dataset.o;$('objlist').replaceChildren(...L.map(o=>{const li=document.createElement('li'),n=document.createElement('span'),b=document.createElement('button');n.textContent=o.name;li.className=o.on?'':'off';b.dataset.o=o.name;b.innerHTML=EYE+(o.on?'':'<path d="M4 20 20 4"/>')+'</svg>';b.setAttribute('aria-label',(o.on?'Hide ':'Show ')+o.name);b.title=o.on?'Hide':'Show';li.append(n,b);return li}));$('objall').textContent=L.every(o=>o.on)?'Hide all':'Show all';if(at){const b=$('objlist').querySelector(`[data-o="${at}"]`);b&&b.focus()}};
$('pull').onclick=()=>{const on=$('drawer').classList.toggle('open');$('pull').setAttribute('aria-expanded',on);$('objs').inert=!on;if(on)drawObjects()};
$('objlist').onclick=e=>{const b=e.target.closest('button');if(b){ST().object(b.dataset.o,b.closest('li').className==='off');drawObjects()}};
$('objall').onclick=()=>{const L=ST().objects(),on=!L.every(o=>o.on);L.forEach(o=>ST().object(o.name,on));drawObjects()};
// ---- downloads
const give=(blob,name)=>{const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000)};
const character=async(b,tell)=>{const was=b.textContent;b.disabled=true;b.textContent='Preparing…';try{const name=slug(who)+'.glb';give(await ST().glb(await load(who)),name);tell&&tell('Saved '+name+' in your downloads.');b.textContent='Saved'}catch(e){console.error(e);b.textContent='Did not work';tell&&tell('The file could not be made. Check your connection and try again.')}setTimeout(()=>{b.textContent=was;b.disabled=false},1800)};
$('export').onclick=e=>character(e.currentTarget);
// ---- sculpt
const fine=matchMedia('(pointer:fine)').matches,CAM=fine?' Hold Ctrl and drag to turn the camera.':'',HOW={turn:fine?'Drag to turn the model. Shift and drag moves the view.':'Drag to turn the model. Two fingers move and zoom.',grab:'Drag a spot to move it.'+CAM,push:'Rub to push the surface in.'+CAM,pull:'Rub to pull the surface out.'+CAM,smooth:'Rub to even out bumps.'+CAM},tell=t=>{$('saysculpt').textContent=t};
const sculptTool=t=>{SC().tool=t;SC().hide();pick($('stools'),$('stools').querySelector(`[data-t=${t}]`));tell(HOW[t]);ST().hands()};
const drawSculpt=()=>{$('sundo').disabled=!SC().past.length;$('sredo').disabled=!SC().next.length;$('sreset').disabled=!ST().objects().some(o=>o.name===SC().obj&&o.touched)};
const chooser=()=>{SC().again();$('solo').setAttribute('aria-pressed',false);$('choose').hidden=false;$('brush').hidden=true;
 $('sobj').replaceChildren(...ST().objects().map(o=>{const b=document.createElement('button');b.textContent=o.name+(o.touched?' •':'');b.dataset.o=o.name;return b}));tell('Pick an object below, or '+(fine?'click':'tap')+' it on the model.')};
const begin=n=>{SC().choose(n);$('drawer').classList.contains('open')&&drawObjects();SC().focus();$('sname').textContent=n;$('choose').hidden=true;$('brush').hidden=false;sculptTool('grab');drawSculpt()};
$('sculpt').onclick=()=>{panel('sculpt');SC().told=()=>{drawSculpt();remember()};SC().picked=begin;SC().blocked=n=>tell(n+' is in the way there. Turn the model, or use Show only this.');SC().open();$('spin').setAttribute('aria-pressed',false);chooser()};
$('sobj').onclick=e=>{const b=e.target.closest('button');if(b)begin(b.dataset.o)};
$('other').onclick=chooser;
$('stools').onclick=e=>{const b=e.target.closest('button');if(b)sculptTool(b.dataset.t)};
$('ssize').oninput=e=>{SC().size=e.target.value/100};$('spower').oninput=e=>{SC().power=e.target.value/100};
for(const x of['X','Y'])$('mirror'+x.toLowerCase()).onclick=e=>{const on=!SC()['mirror'+x];SC()['mirror'+x]=on;e.currentTarget.setAttribute('aria-pressed',on);tell(on?(x==='X'?'Mirror X copies each stroke to the other side, left and right.':'Mirror Y copies each stroke above and below the middle of the object.'):HOW[SC().tool])};
$('solo').onclick=e=>{const on=!SC().solo;SC().solo=on;e.currentTarget.setAttribute('aria-pressed',on);ST().refresh()};
$('sundo').onclick=()=>SC().undo();$('sredo').onclick=()=>SC().redo();$('sreset').onclick=()=>{SC().reset();tell('Back to the original shape. Undo brings your sculpting back.')};
$('sobjfile').onclick=()=>{const n=slug(who+'-'+SC().obj)+'.obj';give(new Blob([ST().obj()],{type:'text/plain'}),n);tell('Saved '+n+' in your downloads. Blender can import it.')};$('sglb').onclick=e=>character(e.currentTarget,tell);
$('sdone').onclick=()=>{SC().close();panel(null);remember()};
addEventListener('keydown',e=>{if(!document.body.classList.contains('sculpt')||$('brush').hidden||!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='z')return;e.preventDefault();e.shiftKey?SC().redo():SC().undo()});
// what was chosen and sculpted on the last visit. On 2026-12-28 the orange-haired character went from Serie to Sasha and the blue-haired one from Blue to Serie, so earlier edits move along.
store(s=>{for(const k of['-studio','-marks','-marks-old']){const a=s.getItem('serie'+k);if(a&&a.includes('"orca-')){s.getItem('sasha'+k)||s.setItem('sasha'+k,a);s.removeItem('serie'+k)}const b=s.getItem('blue'+k);if(b){s.getItem('serie'+k)||s.setItem('serie'+k,b);s.removeItem('blue'+k)}}});
const recall=async()=>{$("drawer").classList.contains("open")&&drawObjects();const d=store(s=>JSON.parse(s.getItem(SKEY())||'null'));if(!d)return;const hair=d.front!=='Original'||d.back!=='Original'||Object.keys(d.sculpt||{}).some(k=>/^Hair\/(front|back):/.test(k));try{if(hair)await needHair()}catch(e){console.error(e)}try{ST().write(d)}catch(e){console.error(e)}};
const go=()=>load('Mocha').then(b=>her.start(b)).then(()=>{got.Mocha=true;$('note').hidden=true;back();return recall()}).then(()=>{[...$('cast').children].forEach(b=>b.disabled=false);if(location.hash!=='#still')requestAnimationFrame(her.loop)});
window.ready=(window.her?go():Promise.reject()).catch(e=>{$('note').textContent=location.protocol==='file:'?'The 3D model only loads from a web server. Open the published site, or see README.md to run it on this computer.':e&&e.missing?'The 3D model did not download. Check your connection and reload the page.':'This browser could not show the 3D model. It needs WebGL.';console.error(e)});
}
