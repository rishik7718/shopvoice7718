
// ShopVoice v4 - Sidebar UI, fuzzy search, manager add, mic via browser OR Whisper API
const DEFAULTS=[
{id:1,name:"Black Kurti",cat:"Kurti",colour:"black",size:"M",aisle:4,shelf:"B",stock:12,price:1299,godown:20},
{id:2,name:"Black Kurti",cat:"Kurti",colour:"black",size:"L",aisle:4,shelf:"B",stock:5,price:1299,godown:8},
{id:3,name:"Red Kurti",cat:"Kurti",colour:"red",size:"M",aisle:4,shelf:"A",stock:3,price:1399,godown:0},
{id:4,name:"White Shirt",cat:"Shirt",colour:"white",size:"L",aisle:2,shelf:"A",stock:9,price:999,godown:15},
{id:5,name:"White Shirt",cat:"Shirt",colour:"white",size:"M",aisle:2,shelf:"A",stock:0,price:999,godown:12},
{id:6,name:"Blue Jeans",cat:"Jeans",colour:"blue",size:"32",aisle:3,shelf:"C",stock:7,price:1799,godown:10},
{id:7,name:"Black Jeans",cat:"Jeans",colour:"black",size:"30",aisle:3,shelf:"C",stock:4,price:1899,godown:6},
{id:8,name:"Nike Air Shoes",cat:"Shoes",colour:"white",size:"9",aisle:5,shelf:"B",stock:6,price:4999,godown:4},
{id:9,name:"Nike Air Shoes",cat:"Shoes",colour:"black",size:"10",aisle:5,shelf:"B",stock:2,price:4999,godown:0},
{id:10,name:"Red Saree",cat:"Saree",colour:"red",size:"Free",aisle:6,shelf:"A",stock:8,price:2999,godown:9},
{id:11,name:"Green Saree",cat:"Saree",colour:"green",size:"Free",aisle:6,shelf:"A",stock:1,price:2799,godown:3},
{id:12,name:"iPhone Charger",cat:"Accessories",colour:"white",size:"1m",aisle:1,shelf:"C",stock:25,price:1499,godown:50},
{id:13,name:"Wireless Headphones",cat:"Electronics",colour:"black",size:"Free",aisle:1,shelf:"B",stock:11,price:1999,godown:20},
{id:14,name:"Water Bottle 1L",cat:"Accessories",colour:"blue",size:"1L",aisle:1,shelf:"A",stock:30,price:499,godown:100},
{id:15,name:"Backpack",cat:"Bags",colour:"black",size:"Free",aisle:5,shelf:"C",stock:14,price:1599,godown:18},
{id:16,name:"T-Shirt",cat:"T-Shirt",colour:"white",size:"M",aisle:2,shelf:"B",stock:18,price:599,godown:30},
{id:17,name:"T-Shirt",cat:"T-Shirt",colour:"black",size:"L",aisle:2,shelf:"B",stock:10,price:599,godown:22},
{id:18,name:"Formal Shirt",cat:"Shirt",colour:"blue",size:"L",aisle:2,shelf:"A",stock:6,price:1199,godown:7},
{id:19,name:"Running Shoes",cat:"Shoes",colour:"blue",size:"9",aisle:5,shelf:"A",stock:5,price:3499,godown:5},
{id:20,name:"Denim Jacket",cat:"Jacket",colour:"blue",size:"M",aisle:3,shelf:"A",stock:2,price:2499,godown:2},
{id:21,name:"Pink Kurti",cat:"Kurti",colour:"pink",size:"S",aisle:4,shelf:"C",stock:9,price:1199,godown:11},
{id:22,name:"Yellow Kurti",cat:"Kurti",colour:"yellow",size:"M",aisle:4,shelf:"C",stock:0,price:1199,godown:5},
{id:23,name:"USB-C Cable",cat:"Accessories",colour:"black",size:"1m",aisle:1,shelf:"C",stock:40,price:299,godown:80},
{id:24,name:"Cap",cat:"Accessories",colour:"black",size:"Free",aisle:5,shelf:"C",stock:16,price:399,godown:25},
];
// Extra products so "shoes" shows Nike + Puma + Running etc.
const EXTRA=[
{id:25,name:"Puma Shoes",cat:"Shoes",colour:"black",size:"9",aisle:5,shelf:"A",stock:7,price:3299,godown:6},
{id:26,name:"Puma Shoes",cat:"Shoes",colour:"white",size:"10",aisle:5,shelf:"A",stock:3,price:3299,godown:4},
{id:27,name:"Adidas Shoes",cat:"Shoes",colour:"white",size:"9",aisle:5,shelf:"B",stock:5,price:3999,godown:5},
{id:28,name:"Blue Saree",cat:"Saree",colour:"blue",size:"Free",aisle:6,shelf:"B",stock:6,price:2899,godown:7},
{id:29,name:"Black Saree",cat:"Saree",colour:"black",size:"Free",aisle:6,shelf:"B",stock:4,price:3199,godown:3},
];
let CATALOG=[...DEFAULTS,...EXTRA];
let custom=JSON.parse(localStorage.getItem('shopvoice_custom')||'[]');
if(custom.length) CATALOG=[...CATALOG,...custom];

const SYN={saree:['saree','sari'],shoes:['shoes','shoe','sneakers','footwear'],kurti:['kurti','kurta'],shirt:['shirt','shirts'],jeans:['jeans','denim'],charger:['charger','cable','charging'],nike:['nike'],puma:['puma'],headphones:['headphones','earphones','headphone'],bottle:['bottle','water'],backpack:['backpack','bag'],jacket:['jacket'],cap:['cap','hat'],tshirt:['t-shirt','tshirt','tee']};
const WORDMAP={'काला':'black','kala':'black','kaala':'black','लाल':'red','laal':'red','सफेद':'white','safed':'white','नीला':'blue','neela':'blue','हरा':'green','hara':'green','गुलाबी':'pink','gulabi':'pink','पीला':'yellow','peela':'yellow','कुर्ती':'kurti','शर्ट':'shirt','साड़ी':'saree','सारी':'saree','sari':'saree','जूते':'shoes','joote':'shoes','चार्जर':'charger','जींस':'jeans','ಕಪ್ಪು':'black','ಕೆಂಪು':'red','ಬಿಳಿ':'white','ನೀಲಿ':'blue','ಹಸಿರು':'green','ಹಳದಿ':'yellow','ಕುರ್ತಿ':'kurti','ಶರ್ಟ್':'shirt','ಸೀರೆ':'saree','ಶೂಸ್':'shoes','ಚಾರ್ಜರ್':'charger','ಜೀನ್ಸ್':'jeans','கருப்பு':'black','karuppu':'black','சிவப்பு':'red','sivappu':'red','வெள்ளை':'white','நீலம்':'blue','பச்சை':'green','மஞ்சள்':'yellow','குர்தி':'kurti','சட்டை':'shirt','புடவை':'saree','ஷூ':'shoes','சார்ஜர்':'charger','ஜீன்ஸ்':'jeans','నలుపు':'black','ఎరుపు':'red','తెలుపు':'white','నీలం':'blue','ఆకుపచ్చ':'green','పసుపు':'yellow','కుర్తి':'kurti','చీర':'saree','షూస్':'shoes','చార్జర్':'charger','జీన్స్':'jeans','കറുപ്പ്':'black','ചുവപ്പ്':'red','വെള്ള':'white','നീല':'blue','പച്ച':'green','काळा':'black','पांढरा':'white','निळा':'blue','हिरवा':'green','কালো':'black','সাদা':'white','নীল':'blue','সবুজ':'green','કાળો':'black','સફેદ':'white','વાદળી':'blue','લીલો':'green','ਕਾਲਾ':'black','ਲਾਲ':'red','ਚਿੱਟਾ':'white','ਨੀਲਾ':'blue','ਹਰਾ':'green','medium':'M','large':'L','small':'S'};
const LANG_TEXT={
 'en-IN':{found:'Yes, we have it.',notInStore:'Not in the store right now.',where:(p)=>`Go to Aisle ${p.aisle}, Shelf ${p.shelf}. ${p.stock} are there. Price is Rs ${p.price}.`,godown:(p)=>`Not in the store, but ${p.godown} are in the godown.`,notFound:'Sorry, we could not find that.'},
 'hi-IN':{found:'Haan, hai.',notInStore:'Store mein abhi nahi hai.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} par jaiye. Wahan ${p.stock} hain. Daam Rs ${p.price} hai.`,godown:(p)=>`Store mein nahi hai, lekin godown mein ${p.godown} hain.`,notFound:'Maaf kijiye, yeh nahi mila.'},
 'kn-IN':{found:'Haudu, ide.',notInStore:'Store nalli eega illa.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} ge hogi. Alli ${p.stock} ive. Bele Rs ${p.price}.`,godown:(p)=>`Store nalli illa, aadre godown nalli ${p.godown} ive.`,notFound:'Kshamisi, idu siglilla.'},
 'ta-IN':{found:'Aama, irukku.',notInStore:'Store la ippo illa.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} ku ponga. Anga ${p.stock} irukku. Vilai Rs ${p.price}.`,godown:(p)=>`Store la illa, aana godown la ${p.godown} irukku.`,notFound:'Mannikavum, idhu kedaikkala.'},
 'te-IN':{found:'Avunu, undi.',notInStore:'Store lo ippudu ledu.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} ki vellandi. Akkada ${p.stock} unnayi. Dhara Rs ${p.price}.`,godown:(p)=>`Store lo ledu, kani godown lo ${p.godown} unnayi.`,notFound:'Kshaminchandi, idi dorakaledu.'},
 'ml-IN':{found:'Undu, undu.',notInStore:'Store il ippo illa.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} il poku. Avide ${p.stock} undu. Vila Rs ${p.price} aanu.`,godown:(p)=>`Store il illa, pakshe godown il ${p.godown} undu.`,notFound:'Kshamikkanam, ithu kittiyilla.'},
 'mr-IN':{found:'Ho, aahe.',notInStore:'Store madhe aata nahi.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} kade ja. Tithe ${p.stock} aahet. Kimmat Rs ${p.price} aahe.`,godown:(p)=>`Store madhe nahi, pan godown madhe ${p.godown} aahet.`,notFound:'Maaf kara, he sapadla nahi.'},
 'bn-IN':{found:'Haan, achhe.',notInStore:'Store e ekhon nei.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} e jan. Okhane ${p.stock} ta achhe. Daam Rs ${p.price}.`,godown:(p)=>`Store e nei, kintu godown e ${p.godown} ta achhe.`,notFound:'Dukkhito, eta pelam na.'},
 'gu-IN':{found:'Haa, chhe.',notInStore:'Store ma atyare nathi.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} par jao. Tya ${p.stock} chhe. Bhav Rs ${p.price} chhe.`,godown:(p)=>`Store ma nathi, pan godown ma ${p.godown} chhe.`,notFound:'Maaf karsho, aa malyu nahi.'},
 'pa-IN':{found:'Haan, hai.',notInStore:'Store vich hun nahi hai.',where:(p)=>`Aisle ${p.aisle}, Shelf ${p.shelf} te jao. Othe ${p.stock} ne. Keemat Rs ${p.price} hai.`,godown:(p)=>`Store vich nahi, par godown vich ${p.godown} ne.`,notFound:'Maaf karo, eh nahi mileya.'},
};
function langText(){return LANG_TEXT[document.getElementById('langSelect').value]||LANG_TEXT['en-IN'];}
function currentLang(){return document.getElementById('langSelect').value;}
let queries=JSON.parse(localStorage.getItem('shopvoice_queries')||'[]');
let helpful=parseInt(localStorage.getItem('shopvoice_helpful')||'0');
let totalVotes=parseInt(localStorage.getItem('shopvoice_votes')||'0');
function save(){localStorage.setItem('shopvoice_queries',JSON.stringify(queries));localStorage.setItem('shopvoice_helpful',helpful);localStorage.setItem('shopvoice_votes',totalVotes);localStorage.setItem('shopvoice_custom',JSON.stringify(custom));}
function normalise(q){return q.toLowerCase().replace(/[.,?]/g,' ').split(/\s+/).map(w=>WORDMAP[w]||w).join(' ');}
// FUZZY SEARCH - FIXED: one word = show ALL of that type. "saree" -> all sarees. "shoes" -> Nike+Puma+Adidas+Running
function searchAll(q){
  const norm=normalise(q); const t=norm.split(/\s+/).filter(Boolean);
  if(!t.length) return [];
  // Expand synonyms: shoes -> shoe, sneakers...
  let expanded=[...t];
  t.forEach(w=>{for(const k in SYN){if(SYN[k].includes(w)) expanded.push(...SYN[k]);}});
  expanded=[...new Set(expanded)];
  const scored=CATALOG.map(p=>{
    let s=0; const hay=(p.name+' '+p.cat+' '+p.colour+' '+p.size+' '+p.aisle).toLowerCase();
    expanded.forEach(w=>{if(hay.includes(w)) s+= w.length>2?4:2;});
    // Exact category match gets big boost: "saree" should beat "red saree" partials equally, but all sarees show
    if(expanded.includes(p.cat.toLowerCase())) s+=10;
    if(expanded.includes(p.colour)) s+=5;
    if(expanded.includes(String(p.size).toLowerCase())) s+=5;
    // Partial: "sar" matches saree, "kur" matches kurti
    t.forEach(w=>{if(w.length>=3 && hay.includes(w.slice(0,3))) s+=1;});
    return {p,s};
  }).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  return scored.map(x=>x.p);
}
function speak(text){if(!document.getElementById('speakToggle').checked)return;try{const u=new SpeechSynthesisUtterance(text);u.lang=currentLang();u.rate=0.95;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function renderCatalog(filter=''){
  const list = filter ? searchAll(filter) : CATALOG;
  document.getElementById('catalog').innerHTML=list.map(p=>`<div class="mini" onclick="quickAsk('${p.colour} ${p.name} ${p.size}')"><b>${p.colour} ${p.name} - ${p.size}</b><span>${p.cat} • Aisle ${p.aisle}, Shelf ${p.shelf} • ${p.stock} left • Rs ${p.price}</span></div>`).join('')||'<p>No items match that filter.</p>';
  document.getElementById('catCount').textContent=CATALOG.length;
  const low=CATALOG.filter(p=>p.stock<=2);
  document.getElementById('lowStock').innerHTML=low.map(p=>`<div class="mini"><b>${p.colour} ${p.name} ${p.size}</b><span>Only ${p.stock} left - Aisle ${p.aisle}</span></div>`).join('')||'<p>Nothing running low.</p>';
  document.getElementById('statLow').textContent=low.length; document.getElementById('sideLow').textContent=low.length;
}
function renderManager(){
  document.getElementById('statQueries').textContent=queries.length; document.getElementById('sideQueries').textContent=queries.length;
  document.getElementById('statHelpful').textContent=totalVotes?Math.round(helpful/totalVotes*100)+'%':'-';
  const counts={};queries.forEach(q=>counts[q]=(counts[q]||0)+1);
  const top=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,5);
  document.getElementById('topQuestions').innerHTML=top.length?top.map(([q,c])=>`<li>${q} - ${c} time(s)</li>`).join(''):'<li>No questions yet.</li>';
}
function runQuery(q){
  if(!q.trim())return;
  document.getElementById('loading').classList.remove('hidden');
  document.getElementById('result').innerHTML=''; document.getElementById('suggest').innerHTML='';
  const start=Date.now(); const iv=setInterval(()=>{document.getElementById('timer').textContent=((Date.now()-start)/1000).toFixed(1)+'s';},100);
  queries.push(q);save();renderManager();
  setTimeout(()=>{
    clearInterval(iv);document.getElementById('loading').classList.add('hidden');
    const results=searchAll(q); const T=langText();
    if(!results.length){
      document.getElementById('result').innerHTML=`<div class="card"><h3>Could not find it</h3><p>We could not find "${q}". Try a simpler word — like <b>saree</b>, <b>shoes</b>, <b>kurti</b> — or check spelling.</p></div>`;
      speak(T.notFound); return;
    }
    const best=results[0];
    const answer = best.stock>0 ? `${T.found} ${best.colour} ${best.name}, size ${best.size}. ${T.where(best)} We also found ${results.length-1} similar items.` : `${T.notInStore} ${best.colour} ${best.name}. ${T.godown(best)}`;
    document.getElementById('result').innerHTML=`<div class="card"><h3>${best.stock>0?T.found:T.notInStore} — Found ${results.length} item(s) for "${q}"</h3><p class="big">Best match: ${best.colour} ${best.name} - Size ${best.size}</p><p class="meta">Aisle ${best.aisle}, Shelf ${best.shelf} - ${best.stock} in stock ${best.stock===0?`(0 in store, ${best.godown} in godown)`:''}</p><p class="price">Rs ${best.price}</p><span class="proof">From stock list - Catalog + ERP</span><p style="margin-top:12px">Was this helpful? <button onclick="vote(true)" class="primary" style="padding:8px 12px">Yes</button> <button onclick="vote(false)" class="btn-outline">No</button></p></div>`;
    speak(answer);
    document.getElementById('suggest').innerHTML=`<h3>All matching items (${results.length})</h3><div class="grid">${results.map(p=>`<div class="mini" onclick="quickAsk('${p.colour} ${p.name} ${p.size}')"><b>${p.colour} ${p.name} - ${p.size}</b><span>${p.cat} • Aisle ${p.aisle}, Shelf ${p.shelf} • ${p.stock} left • Rs ${p.price}</span></div>`).join('')}</div>`;
  },600);
}
function vote(yes){totalVotes++;if(yes)helpful++;save();renderManager();alert(yes?'Thanks, noted as helpful.':'Thanks, we will fix this answer.');}
function quickAsk(q){document.getElementById('queryInput').value=q;goTab('staff');runQuery(q);}
function goTab(tab){
  document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.getElementById('tab-'+tab).classList.add('active');
  document.getElementById('pageTitle').textContent={staff:'Ask & Find',catalog:'Store Catalog',manager:'Manager',how:'How it works'}[tab]||'ShopVoice';
  document.querySelector('.sidebar').classList.remove('open');
  if(tab==='manager')renderManager();
}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>goTab(b.dataset.tab)));
document.getElementById('menuBtn').addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));
document.getElementById('searchBtn').addEventListener('click',()=>runQuery(document.getElementById('queryInput').value));
document.getElementById('queryInput').addEventListener('keydown',e=>{if(e.key==='Enter')runQuery(e.target.value);});
document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>runQuery(b.dataset.q)));
document.getElementById('catalogSearch').addEventListener('input',e=>renderCatalog(e.target.value));
document.getElementById('resetBtn')?.addEventListener('click',()=>{queries=[];helpful=0;totalVotes=0;custom=[];CATALOG=[...DEFAULTS,...EXTRA];save();renderManager();renderCatalog();alert('Demo data cleared.');});
// MANAGER ADD
document.getElementById('addBtn').addEventListener('click',()=>{
  const name=document.getElementById('fName').value.trim(), colour=document.getElementById('fColour').value.trim(), size=document.getElementById('fSize').value.trim()||'Free', cat=document.getElementById('fCat').value.trim()||name, aisle=parseInt(document.getElementById('fAisle').value), shelf=document.getElementById('fShelf').value.trim(), stock=parseInt(document.getElementById('fStock').value), price=parseInt(document.getElementById('fPrice').value);
  if(!name||!colour||!aisle||!shelf||isNaN(stock)||isNaN(price)){document.getElementById('addMsg').textContent='Please fill name, colour, aisle, shelf, stock and price.';return;}
  const item={id:Date.now(),name,cat,colour:colour.toLowerCase(),size,aisle,shelf:shelf.toUpperCase(),stock,price,godown:0};
  custom.push(item); CATALOG.push(item); save(); renderCatalog(); renderManager();
  document.getElementById('addMsg').textContent=`Added: ${colour} ${name} - Aisle ${aisle}, Shelf ${shelf}, Rs ${price}. It is now searchable.`;
  ['fName','fColour','fSize','fCat','fAisle','fShelf','fStock','fPrice'].forEach(id=>document.getElementById(id).value='');
  alert(`Added! Now try searching "${colour} ${name}" — it will show up.`);
});
// API KEY
document.getElementById('saveKey').addEventListener('click',()=>{
  const k=document.getElementById('apiKey').value.trim();
  if(k){localStorage.setItem('shopvoice_openai_key',k);document.getElementById('keyStatus').textContent='Key saved in this browser. Mic will now use Whisper.';}
  else {localStorage.removeItem('shopvoice_openai_key');document.getElementById('keyStatus').textContent='Key cleared. Using browser voice.';}
});
if(localStorage.getItem('shopvoice_openai_key')) document.getElementById('apiKey').value=localStorage.getItem('shopvoice_openai_key');

// ===== MIC: Browser OR Whisper API =====
let micAllowed=false, rec=null, listening=false, finalText='', silenceTimer=null, mediaRecorder=null, audioChunks=[];
function showError(msg){const el=document.getElementById('micError');el.textContent=msg;el.classList.remove('hidden');}
function hideError(){document.getElementById('micError').classList.add('hidden');}
function setLive(t){document.getElementById('liveText').textContent=t||'...';document.getElementById('liveBox').classList.remove('hidden');}
async function askMicPermission(){
  hideError();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){showError('This browser cannot access mic. Use Chrome, or type.');return false;}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const src=ctx.createMediaStreamSource(stream);const an=ctx.createAnalyser();src.connect(an);const data=new Uint8Array(an.frequencyBinCount);const loop=()=>{an.getByteFrequencyData(data);let v=Math.max(...data);document.getElementById('micBar').style.width=Math.min(100,v/2.5)+'%';if(micAllowed||listening)requestAnimationFrame(loop);};requestAnimationFrame(loop);}catch(e){}
    setTimeout(()=>stream.getTracks().forEach(t=>t.stop()),3000);
    micAllowed=true; return true;
  }catch(e){showError('Mic blocked. Click lock icon in Chrome address bar -> Site settings -> Microphone -> Allow -> Reload. Or type your question.');return false;}
}
document.getElementById('allowMicBtn').addEventListener('click',askMicPermission);
// Whisper path
async function startWhisper(){
  if(!micAllowed){const ok=await askMicPermission();if(!ok)return;}
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  mediaRecorder=new MediaRecorder(stream); audioChunks=[]; listening=true;
  const btn=document.getElementById('micBtn'); btn.classList.add('listening'); btn.innerHTML='<span>● Recording... Tap to Stop</span><small>Speak now, then tap Stop</small>';
  setLive('Recording for Whisper...');
  mediaRecorder.ondataavailable=e=>{if(e.data.size>0)audioChunks.push(e.data);};
  mediaRecorder.onstop=async()=>{
    listening=false; btn.classList.remove('listening'); btn.innerHTML='<span>🎤</span><span>Hold / Tap to Speak</span><small>Tap once, speak slowly, pause — it auto-searches</small>';
    stream.getTracks().forEach(t=>t.stop());
    setLive('Sending to Whisper...');
    const blob=new Blob(audioChunks,{type:'audio/webm'});
    const fd=new FormData(); fd.append('file',blob,'voice.webm'); fd.append('model','whisper-1'); fd.append('language',currentLang().split('-')[0]);
    try{
      const res=await fetch('https://api.openai.com/v1/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('shopvoice_openai_key')},body:fd});
      const data=await res.json();
      if(data.text){document.getElementById('queryInput').value=data.text; setLive(data.text); runQuery(data.text);} else showError('Whisper could not hear you. Try again or type.');
    }catch(e){showError('Whisper failed (check internet / key). Type your question instead.');}
  };
  mediaRecorder.start();
}
document.getElementById('micBtn').addEventListener('click',async()=>{
  const key=localStorage.getItem('shopvoice_openai_key');
  if(key){ if(listening && mediaRecorder){mediaRecorder.stop();return;} await startWhisper(); return; }
  // Browser voice
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){showError('Voice not supported here. Use Chrome, or type. On Vercel (https) it works best.');return;}
  if(!micAllowed){const ok=await askMicPermission();if(!ok)return;}
  if(listening){stopListening();return;}
  rec=new SR(); rec.lang=currentLang(); rec.continuous=true; rec.interimResults=true; rec.maxAlternatives=1;
  finalText=''; listening=true;
  const btn=document.getElementById('micBtn'); btn.classList.add('listening');
  setLive('Listening...');
  hideError();
  rec.onresult=(e)=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)finalText+=t+' ';else interim+=t;}const full=(finalText+interim).trim();setLive(full||'Listening...');document.getElementById('queryInput').value=full;clearTimeout(silenceTimer);silenceTimer=setTimeout(()=>{if(listening)stopListening();},2200);};
  rec.onerror=(e)=>{if(e.error==='not-allowed')showError('Mic denied. Click lock icon -> Allow -> Reload.');else if(e.error==='no-speech')showError('Could not hear anything. Come closer, speak louder.');else if(e.error==='network')showError('Speech needs internet. Check internet, or type. Or paste OpenAI key above for Whisper.');else showError('Voice error: '+e.error+'. Try again or type.');stopListening(true);};
  rec.onend=()=>{if(listening){try{rec.start();}catch(e){}}};
  try{rec.start();}catch(e){showError('Could not start mic. Reload and try Allow mic again.');}
});
function stopListening(silent){listening=false;clearTimeout(silenceTimer);try{rec&&rec.stop();}catch(e){}const btn=document.getElementById('micBtn');btn.classList.remove('listening');btn.innerHTML='<span>🎤</span><span>Hold / Tap to Speak</span><small>Tap once, speak slowly, pause — it auto-searches</small>';const text=(finalText||document.getElementById('queryInput').value).trim();if(text&&!silent)runQuery(text);else if(!text)showError('We heard nothing. Speak closer/louder, check language is correct, or type it.');}
document.getElementById('stopBtn').addEventListener('click',()=>{if(listening){if(mediaRecorder&&mediaRecorder.state==='recording')mediaRecorder.stop();else stopListening();}});
renderCatalog();renderManager();
