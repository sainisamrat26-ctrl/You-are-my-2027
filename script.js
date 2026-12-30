const $ = (s) => document.querySelector(s);
const state = {to:'',from:'',wishes:[],promises:[],photos:[]};
const wishOptions = [
 ['peace','Peace & love','A year that feels calm, safe and full of love.'],
 ['success','Success & growth','May every little effort take you somewhere beautiful.'],
 ['joy','Joy in little things','More laughter, slow mornings and happy surprises.'],
 ['health','Good health','A healthy mind, a strong heart and peaceful days.'],
 ['adventure','New adventures','More places to see and stories to collect.'],
 ['confidence','Confidence','May you see in yourself what the people who love you see.']
];
const promiseOptions = [
 ['choose','Choosing you, every day','I’ll keep showing up, even on ordinary days.'],
 ['close','Being close','I’ll make time for the little moments together.'],
 ['cheer','Cheering you on','I’ll celebrate your wins and support your dreams.'],
 ['listen','Listening','I’ll listen with patience and an open heart.'],
 ['honest','Keeping it real','I’ll be honest, kind and always respectful.'],
 ['laugh','Making you laugh','I’ll find reasons for us to smile, even on hard days.']
];
let step=1;
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderStep(){
 $('#stepLabel').textContent=`STEP ${step} OF 4`;$('#stepPercent').textContent=`${step*25}%`;$('#progressFill').style.width=`${step*25}%`;
 $('#backBtn').style.visibility=step===1?'hidden':'visible';
 const content=$('#stepContent');
 if(step===1){content.innerHTML=`<h2>Who’s your 2027?</h2><p class="step-sub">Their name lights the first lantern.</p><label class="field-label" for="toName">🏮 Their first name</label><input class="field" id="toName" maxlength="32" placeholder="First name is enough..." value="${escapeHTML(state.to)}"><label class="field-label" for="fromName">💛 From you</label><input class="field" id="fromName" maxlength="32" placeholder="Your first name is fine..." value="${escapeHTML(state.from)}">`}
 if(step===2){content.innerHTML=`<h2>What do you wish for ${escapeHTML(state.to||'them')}?</h2><p class="step-sub">Pick up to three little wishes. Choose what feels right.</p><div class="choice-list">${wishOptions.map(([id,title,desc])=>`<label class="choice"><input type="checkbox" value="${id}" ${state.wishes.includes(id)?'checked':''}><span><strong>${title}</strong><small>${desc}</small></span></label>`).join('')}</div><p class="custom-line">Choose up to 3 · You can change these anytime.</p>`}
 if(step===3){content.innerHTML=`<h2>What do you promise?</h2><p class="step-sub">A few words can mean a whole lot.</p><div class="choice-list">${promiseOptions.map(([id,title,desc])=>`<label class="choice"><input type="checkbox" value="${id}" ${state.promises.includes(id)?'checked':''}><span><strong>${title}</strong><small>${desc}</small></span></label>`).join('')}</div><p class="custom-line">Choose up to 3 · Keep it honest and heartfelt.</p>`}
 if(step===4){content.innerHTML=`<h2>Add your memories.</h2><p class="step-sub">A photo makes the surprise feel even more yours. This is optional.</p><label class="photo-drop" for="photos"><div style="font-size:25px">▧ ✧</div><b>Choose up to 3 photos</b><small>JPG, PNG or WebP · Stored only in this browser</small><input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden></label><div class="photo-previews" id="photoPreviews">${state.photos.map(src=>`<img src="${src}" alt="Selected memory">`).join('')}</div><p class="custom-line">No photos? No problem. You can still make something lovely.</p>`;
 $('#photos').addEventListener('change',async e=>{const files=[...e.target.files].slice(0,3);state.photos=await Promise.all(files.map(file=>new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(file)})));$('#photoPreviews').innerHTML=state.photos.map(src=>`<img src="${src}" alt="Selected memory">`).join('')});}
 $('#nextBtn').textContent=step===4?'Create the magic ✨':'Continue →';
}
function collect(){if(step===1){state.to=$('#toName').value.trim();state.from=$('#fromName').value.trim();if(!state.to){$('#toName').focus();$('#toName').style.borderColor='#d46b86';return false}if(!state.from)state.from='Someone who cares';}
 if(step===2||step===3){const selected=[...$('#stepContent').querySelectorAll('input:checked')].map(x=>x.value);if(selected.length>3){alert('Choose up to three, please.');return false}if(step===2)state.wishes=selected;else state.promises=selected;}return true;}
function goNext(){if(!collect())return;if(step<4){step++;renderStep()}else showFinal();}
function showFinal(){ $('#builder').classList.add('hidden');$('#finalScreen').classList.remove('hidden');$('#storyName').textContent=state.to;$('#storyFrom').textContent=state.from;$('#storyMessage').textContent=`I wanted to make a little space in this new year just for you.\n\nI hope 2027 is gentle with you, surprises you in the best ways, and reminds you how loved you are.`;
 $('#wishList').innerHTML=state.wishes.map(id=>{const o=wishOptions.find(x=>x[0]===id);return o?`<div class="wish-item"><span>✦</span>${o[1]} — ${o[2]}</div>`:''}).join('');
 $('#promiseLine').textContent=state.promises.map(id=>{const o=promiseOptions.find(x=>x[0]===id);return o?o[2]:''}).filter(Boolean).join(' · ');
 $('#memoryGrid').innerHTML=state.photos.map(src=>`<img src="${src}" alt="A shared memory">`).join('');
 $('#storyStars').innerHTML=Array.from({length:42},()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s"></i>`).join('');window.scrollTo({top:0,behavior:'smooth'});}
$('#startBtn').addEventListener('click',()=>{$('#intro')?.classList.add('hidden');$('.intro').classList.add('hidden');$('#builder').classList.remove('hidden');step=1;renderStep();window.scrollTo({top:0,behavior:'smooth'})});
$('#nextBtn').addEventListener('click',goNext);$('#backBtn').addEventListener('click',()=>{if(step>1){step--;renderStep()}});$('#editBtn').addEventListener('click',()=>{$('#finalScreen').classList.add('hidden');$('#builder').classList.remove('hidden');step=1;renderStep();window.scrollTo({top:0,behavior:'smooth'})});
$('#downloadBtn').addEventListener('click',()=>{const story=$('#story');const html=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>For ${escapeHTML(state.to)} · 2027</title><style>body{margin:0;background:#10091f;color:#fff;font:16px Georgia;text-align:center}.card{max-width:620px;min-height:100vh;margin:auto;padding:65px 25px;box-sizing:border-box;background:radial-gradient(ellipse at 50% 90%,#633a87,#24113f 58%,#10091f)}h1{font-size:48px}em{color:#f4d38b}.note{line-height:1.8;white-space:pre-line}.photos img{width:100px;height:120px;object-fit:cover;margin:10px;padding:5px 5px 17px;background:white}.wish{border:1px solid #ffffff44;border-radius:10px;padding:12px;margin:9px auto;max-width:400px;font-size:14px}.gold{color:#f5d58f}</style></head><body><main class="card"><p class="gold">A NEW YEAR NOTE · 2027</p><h1>Happy New Year,<br><em>${escapeHTML(state.to)}</em></h1><p>A little wish from <b>${escapeHTML(state.from)}</b></p><p class="note">${escapeHTML($('#storyMessage').textContent)}</p><div class="photos">${state.photos.map(src=>`<img src="${src}">`).join('')}</div>${state.wishes.map(id=>{let o=wishOptions.find(x=>x[0]===id);return o?`<div class="wish">✦ ${escapeHTML(o[1])}<br>${escapeHTML(o[2])}</div>`:''}).join('')}<p>${state.promises.map(id=>{let o=promiseOptions.find(x=>x[0]===id);return o?escapeHTML(o[2]):''}).filter(Boolean).join(' · ')}</p><p class="gold">✦ with love, always ✦</p></main></body></html>`;const blob=new Blob([html],{type:'text/html'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`for-${state.to.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-2027.html`;a.click();URL.revokeObjectURL(url);$('#actionNote').textContent='Downloaded! Open the HTML file in a browser to view the keepsake.';});
$('#shareBtn').addEventListener('click',async()=>{const text=`A little New Year surprise for ${state.to} ✨ Made with love for 2027.`;if(navigator.share){try{await navigator.share({title:'You Are My 2027',text})}catch(e){}}else if(navigator.clipboard){await navigator.clipboard.writeText(text);$('#actionNote').textContent='A little message has been copied. You can paste it into a chat!'}else $('#actionNote').textContent='Download your surprise, then send the file to someone special.'});
