/* Nour – sprog. Dansk er grundsproget. De andre sprog ligger i /nour/sprog/<kode>.js som en liste, der står i samme rækkefølge som da.js. Sproget vælges øverst i index.html, som også henter listerne. */
window.NOUR_LOADLANG=function(c){return new Promise(function(ok,no){
 var need=[];if(!window.NOUR_DA)need.push('da');if(c!=='da'&&!window.NOUR_SPROG[c])need.push(c);
 var left=need.length;if(!left)return ok();
 need.forEach(function(x){var s=document.createElement('script');s.src='/nour/sprog/'+x+'.js?v='+window.NOUR_V;s.onload=function(){if(!--left)ok()};s.onerror=no;document.head.appendChild(s)})})};

/* ordbogen: slår dansk tekst op og finder det samme på det valgte sprog */
window.NOUR_ORD=function(){if(window.NOUR_ORD.nu)return window.NOUR_ORD.nu;
var L=window.NOUR_LANG;
var K=function(s){return String(s).replace(/\s+/g,' ').trim()};
var DICT=new Map(),REV=new Map(),FAERDIG=new Set();/* FAERDIG: tekst, der allerede er på sproget, skal ikke slås op igen */
function build(){DICT.clear();REV.clear();var D=window.NOUR_DA||[],T=window.NOUR_SPROG[L]||[];
 D.forEach(function(d,i){var t=T[i];if(t){DICT.set(K(d),t);FAERDIG.add(K(t))}REV.set(K(d),i);if(t)REV.set(K(t),i)})}
if(L!=='da')build();
if(L==='ar')DICT.set('Dansk','المعنى');
var LEAD=/^[\s\u200d\ufe0f\p{Extended_Pictographic}▶⏸⏹↻←→✕·•⭐🎙️]+/u,TRAIL=/[\s\u200d\ufe0f\p{Extended_Pictographic}▶⏸⏹↻←→⭐]+$/u;
var W={/* ord i kildehenvisninger */
 en:{'Koranen':'Quran','sura':'surah','og':'and','Hulen Hira':'The cave of Hira','Hilsenen':'The greeting','Naboen':'The neighbour','Samtykke':'Consent','vers':'verses'},
 tr:{'Koranen':"Kur'an",'sura':'sure','og':'ve','Hulen Hira':'Hira mağarası','vers':'ayet'},
 ar:{'Koranen':'القرآن','sura':'سورة','og':'و','Hulen Hira':'غار حراء','vers':'آية'},
 ur:{'Koranen':'قرآن','sura':'سورۂ','og':'اور','Hulen Hira':'غارِ حرا','vers':'آیات'},
 fa:{'Koranen':'قرآن','sura':'سوره','og':'و','Hulen Hira':'غار حرا','vers':'آیه'},
 ku:{'Koranen':'Quran','sura':'sûreya','og':'û','Hulen Hira':'Şikefta Hira','vers':'ayet'}}[L]||{};
/* navne på samlinger og suraer med arabiske bogstaver */
var NV=window.NOUR_RTL[L]?{'Bukhari':L==='ar'?'البخاري':'بخاری','Muslim':'مسلم','Tirmidhi':L==='ar'?'الترمذي':'ترمذی','Abu Dawud':L==='ar'?'أبو داود':L==='ur'?'ابو داؤد':'ابو داود','Zamzam':'زمزم','Sira':L==='ar'?'السيرة':'سیرت','Tafsir':L==='ar'?'التفسير':'تفسیر','Ibn Kathir':L==='ar'?'ابن كثير':'ابن کثیر','Ibn Ishaq':L==='ar'?'ابن إسحاق':'ابن اسحاق',
 'Luqman':L==='ar'?'لقمان':'لقمان','Yusuf':'يوسف','al-Anbiya':'الأنبياء','as-Saffat':'الصافات','al-Fil':'الفيل','al-Kahf':'الكهف','hasan':'حسن'}:{};
function words(s){s=s.replace(/Hulen Hira|Koranen|\bsura\b|\bog\b|\bvers\b|Hilsenen|Naboen|Samtykke/g,function(m){return W[m]||m});
 if(L==='ar')s=s.replace(/(^|\s)و /g,'$1و');/* på arabisk skrives "og" sammen med næste ord */
 if(window.NOUR_RTL[L])s=s.replace(/Abu Dawud|Ibn Kathir|Tafsir|Ibn Ishaq|al-Anbiya|as-Saffat|al-Kahf|al-Fil|Bukhari|Muslim|Tirmidhi|Zamzam|Sira|Luqman|Yusuf|hasan/g,function(m){return NV[m]||m}).replace(/,/g,'،');
 return s}
var X=function(d){var t=DICT.get(K(d));return t||d};
/* skabeloner med tal og navne. På arabisk hedder det آيات fra 3 til 10 og ellers آية */
var vers=function(n){n=n%100;return L==='ar'?(n>2&&n<11?'آيات':'آية'):(W.vers||'vers')};
var TPL=[
 [/^Genfortalt\. Kilde: (.+)$/,function(m){return X('Genfortalt.')+' '+X('Kilde:')+' '+(tr(m[1])||words(m[1]))}],
 [/^Kilde: (.+)$/,function(m){return X('Kilde:')+' '+(tr(m[1])||words(m[1]))}],
 [/^Se og hør: hadith (\d+)$/,function(m){return X('Se og hør')+': '+X('Hadith')+' '+m[1]}],
 [/^Se film: (.+)$/,function(m){return X('Se film')+': '+(tr(m[1])||m[1])}],
 [/^Næste: (.+)$/,function(m){return X('Næste:')+' '+(tr(m[1])||m[1])}],
 [/^Spørgsmål (\d+) af (\d+)$/,function(m){return X('Spørgsmål')+' '+m[1]+' / '+m[2]}],
 [/^(\d+) \/ (\d+) lært$/,function(m){return m[1]+' / '+m[2]+' '+X('lært')}],
 [/^(\d+) point$/,function(m){return m[1]+' '+X('point')}],
 [/^Runde (\d+)$/,function(m){return X('Runde')+' '+m[1]}],
 [/^Aften (\d+)$/,function(m){return L==='tr'?m[1]+'. '+X('Aften'):X('Aften')+' '+m[1]}],
 [/^I aften er det nat (\d+)\. .+$/,function(m){return X('I aften er det nat #. Det er en af de nætter, hvor vi leder efter Laylat al-Qadr.').replace('#',m[1])}],
 [/^Den kan tændes (.+)$/,function(m){return X('Den kan tændes')+' '+m[1]}],
 [/^Du fik (\d+) ud af (\d+)(.*)$/,function(m){return m[1]+' / '+m[2]+(tr(m[3])||m[3])}],
 [/^([\d.,]+) km til Kaaba fra din position$/,function(m){return m[1]+' '+X('km til Kaaba fra din position')}],
 [/^([\d.,]+) km til Kaaba fra (.+)$/,function(m){return m[1]+' '+X('km til Kaaba fra')+' '+X(m[2])}],
 [/^(\d+)° fra nord$/,function(m){return m[1]+'° '+X('fra nord')}],
 [/^(\d+) min( · profet)?$/,function(m){return (L==='ar'&&m[1]==='2'?'دقيقتان':m[1]+' '+X('min'))+(m[2]?' · '+X('profet'):'')}],
 [/^Hvad hedder (.+) på arabisk\?$/,function(m){return X('Hvad hedder')+' «'+(tr(m[1])||m[1])+'» '+X('på arabisk?')}],
 [/^Sura (\d+) · (\d+) vers$/,function(m){return (W.sura||'Sura')+' '+m[1]+' · '+m[2]+' '+vers(m[2])}],
 [/^(\d+) vers · (Makkah|Madinah)(?: · ⭐ (\d+)\/(\d+) udenad)?$/,function(m){return X(m[2])+' · '+m[1]+' '+vers(m[1])+(m[3]?' · ⭐ '+m[3]+'/'+m[4]:'')}],
 [/^Fortsæt: (.+) vers (\d+)$/,function(m){return '▶ '+m[1]+' · '+m[2]}],
 [/^Du fandt (\d+) af (\d+) (.+)$/,function(m){return X('Du fandt')+' '+m[1]+'/'+m[2]+' '+(tr(m[3])||m[3])}],
 [/^(.+) \(i morgen\)$/,function(m){return (tr(m[1])||m[1])+' ('+(tr('i morgen')||'i morgen')+')'}],
 [/^(\d+) \/ (\d+) udenad$/,function(m){return '⭐ '+m[1]+'/'+m[2]}],
 [/^Hør verset \(recitation\) · (.+)$/,function(m){return X('Hør verset')+' · '+m[1]}],
 [/^(Bukhari|Muslim|Tirmidhi|Abu Dawud) \d.*$/,function(m){return words(m[0])}],
 [/^Koranen [\d:–, og]+.*$/,function(m){return words(m[0])}],
 [/^(.+) · (.+?)\. Beregnet efter Muslim World League \(Fajr 18°, Isha 17°\)\.$/,function(m){return X(m[1])+' · '+m[2]+'. '+({en:"Calculated with Muslim World League (Fajr 18°, Isha 17°).",tr:"Muslim World League yöntemiyle hesaplandı (İmsak 18°, Yatsı 17°).",ar:'محسوبة وفق رابطة العالم الإسلامي (الفجر 18°، العشاء 17°).',ur:'مسلم ورلڈ لیگ کے مطابق حساب (فجر 18°، عشاء 17°)۔',fa:'محاسبه بر اساس سازمان همبستگی جهان اسلام (فجر ۱۸°، عشا ۱۷°).',ku:"Li gorî Yekîtiya Cîhana Îslamî hatiye hesibandin (Sibeh 18°, Êşa 17°)."})[L]}]
];
function tr(s){if(L==='da'||s==null)return null;var k=K(s);if(!k)return null;
 var t=DICT.get(k);if(t)return t;if(FAERDIG.has(k))return null;
 var a=(k.match(LEAD)||[''])[0],b=(k.slice(a.length).match(TRAIL)||[''])[0],c=k.slice(a.length,k.length-b.length);
 if(window.NOUR_RTL[L]){var om=function(m){return m==='→'?'←':'→'};a=a.replace(/[←→]/g,om);b=b.replace(/[←→]/g,om)}/* frem er til venstre på arabisk, urdu og persisk */
 if(c&&(a||b)){t=DICT.get(c)||DICT.get(c.replace(/[:.]$/,''));if(t)return a+t+b}
 if(c&&/^["“»«].*["”«»]$/.test(c)){t=DICT.get(c.slice(1,-1));if(t)return a+'"'+t+'"'+b}
 for(var i=0;i<TPL.length;i++){var m=c.match(TPL[i][0]);if(m)return a+TPL[i][1](m)+b}
 var sp=c.match(/^([^\sA-Za-zÆØÅæøå]+) (.+)$/);if(sp){t=DICT.get(sp[2]);if(t)return a+sp[1]+' '+t+b}
 if(c.indexOf(' · ')>0){var ps=c.split(' · '),hit=0;ps=ps.map(function(p){var x=DICT.get(K(p));if(x){hit++;return x}return p});if(hit)return a+ps.join(' · ')+b}
 return null}
window.NOUR_T=tr;

/* tekst i siden */
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CODE:1,NOSCRIPT:1,SVG:1};
var ATTR=['placeholder','aria-label','title','alt'];
/* mens siden læses, kan den allersidste tekst være skåret midt over; den venter, til resten er kommet */
var hale=null,sidst=function(n){for(;n&&n!==document;n=n.parentNode)if(n.nextSibling)return false;return true};
function node(n){var v=n.nodeValue;if(!v||!/[A-Za-zÆØÅæøå]/.test(v))return;if(document.readyState==='loading'&&sidst(n)){hale=n;return}var pe=n.parentElement;if(pe&&(pe.tagName==='FONT'||pe.closest('[data-nt]')))return;/* FONT: ord, som browserens egen oversætter har sat ind. Rettede vi i dem, blev de to ved i det uendelige */var t=tr(v);if(t&&t!==K(v)){var a=v.match(/^\s*/)[0],b=v.match(/\s*$/)[0];n.nodeValue=a+t+b}}
function el(e){if(SKIP[e.tagName]||e.closest&&e.closest('[data-nt]'))return;ATTR.forEach(function(k){var v=e.getAttribute&&e.getAttribute(k);if(v){var t=tr(v);if(t&&t!==v)e.setAttribute(k,t)}})}
function walk(root){if(root.nodeType===3){if(root.parentNode&&!SKIP[root.parentNode.tagName])node(root);return}
 if(root.nodeType!==1||SKIP[root.tagName])return;el(root);
 var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){if(n.nodeType===1)return SKIP[n.tagName]?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;return NodeFilter.FILTER_ACCEPT}});
 var x;while(x=w.nextNode()){if(x.nodeType===3)node(x);else el(x)}}
/* nyt på siden oversættes, før det bliver vist */
function foelg(){new MutationObserver(function(ms){if(hale){var h=hale;hale=null;if(h.isConnected)node(h)}
 var ny=new Set();ms.forEach(function(m){if(m.type==='characterData')node(m.target);else if(m.type==='attributes')el(m.target);else m.addedNodes.forEach(function(n){ny.add(n)})});
 ny.forEach(function(n){if(!n.isConnected||ny.has(n.parentNode))return;/* walk tager selv det, der ligger indeni */walk(n)})})
 .observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
return window.NOUR_ORD.nu={L:L,K:K,REV:REV,tr:tr,words:words,foelg:foelg,rest:function(){if(hale){node(hale);hale=null}}}};
/* kaldes, så snart ordlisterne er hentet: siden oversættes, mens den bliver læst, så man aldrig ser den danske tekst først */
window.NOUR_TIDLIG=function(){if(window.NOUR_SPROG[window.NOUR_LANG]&&window.NOUR_DA)window.NOUR_ORD().foelg()};

if(window.NOUR_LANG!=='da')NOUR_TIDLIG();

/* alt herunder kører først, når siden er læst */
document.addEventListener('DOMContentLoaded',function(){
var LANGS=window.NOUR_LANGS,O=window.NOUR_ORD(),L=O.L,K=O.K,REV=O.REV,tr=O.tr,words=O.words;

/* sprogvælger i toppen */
var hd=document.querySelector('header .hd');
if(hd){var box=document.createElement('div');box.className='lng';
 var cur=LANGS.filter(function(x){return x[0]===L})[0];
 box.innerHTML='<button class="lngb" aria-haspopup="true" aria-expanded="false"><span aria-hidden="true">🌐</span> <b></b></button><div class="lngm" role="menu" data-nt translate="no" hidden></div>';
 box.querySelector('b').textContent=cur[1];box.querySelector('.lngb').setAttribute('aria-label',(L==='da'?'Sprog':(tr('Sprog')||'Sprog'))+': '+cur[1]);
 var menu=box.querySelector('.lngm');
 LANGS.forEach(function(x){var b=document.createElement('button');b.setAttribute('role','menuitemradio');b.setAttribute('aria-checked',x[0]===L);b.lang=x[0];b.dir=window.NOUR_RTL[x[0]]?'rtl':'ltr';b.textContent=x[1];b.onclick=function(){try{localStorage.setItem('nour_lang',x[0])}catch(e){}var u=location.href.replace(/([?&])sprog=[a-z]{2}&?/,'$1').replace(/[?&]$/,'');if(u!==location.href)location.replace(u);else location.reload()};menu.appendChild(b)});
 var bt=box.querySelector('.lngb');bt.onclick=function(e){e.stopPropagation();menu.hidden=!menu.hidden;bt.setAttribute('aria-expanded',!menu.hidden)};
 document.addEventListener('click',function(){menu.hidden=true;bt.setAttribute('aria-expanded','false')});
 var go=hd.querySelector('a.btn');hd.insertBefore(box,go||null)}

/* undertekster i filmene */
var SUBK='nour_sub';
window.NOUR_SUBLANG=(function(){try{return localStorage.getItem(SUBK)||'auto'}catch(e){return 'auto'}})();
window.NOUR_SUBT=function(text){var s=window.NOUR_SUBLANG;if(s==='off')return '';if(s==='auto'||s===L)return null;
 var i=REV.get(K(text));if(i==null)return null;var t=s==='da'?(window.NOUR_DA||[])[i]:(window.NOUR_SPROG[s]||[])[i];return t||null};
window.NOUR_SUBRTL=function(){var s=window.NOUR_SUBLANG;return !!window.NOUR_RTL[s==='auto'?L:s]};
function taleMenu(btn){var f=btn.closest('#film'),T=window.NOUR_TALE;var old=f.querySelector('.fsm');if(old){var v=old.dataset.k;old.remove();if(v==='tale')return}
 var m=document.createElement('div');m.className='fsm';m.dataset.k='tale';m.setAttribute('data-nt','');m.setAttribute('role','menu');
 T.sprog.forEach(function(o){var b=document.createElement('button');b.textContent='🔊 '+o[1];if(window.NOUR_RTL[o[0]])b.dir='rtl';b.className=T.nu===o[0]?'on':'';b.onclick=function(e){e.stopPropagation();m.remove();if(T.nu!==o[0])T.vaelg(o[0])};m.appendChild(b)});
 f.appendChild(m)}
function subMenu(btn){var f=btn.closest('#film');var old=f.querySelector('.fsm');if(old){var v=old.dataset.k;old.remove();if(v!=='tale')return}
 var m=document.createElement('div');m.className='fsm';m.setAttribute('data-nt','');m.setAttribute('role','menu');
 var opts=[['auto',(L==='da'?'Dansk':LANGS.filter(function(x){return x[0]===L})[0][1])],['off',L==='da'?'Fra':(tr('Fra')||'Off')]].concat(LANGS.filter(function(x){return x[0]!==L}).map(function(x){return [x[0],x[1]]}));
 opts.forEach(function(o){var b=document.createElement('button');b.textContent=o[1];if(window.NOUR_RTL[o[0]])b.dir='rtl';b.className=window.NOUR_SUBLANG===o[0]?'on':'';
  b.onclick=function(e){e.stopPropagation();window.NOUR_LOADLANG(o[0]==='auto'||o[0]==='off'?L:o[0]).then(function(){if(!REV.size){(window.NOUR_DA||[]).forEach(function(d,i){REV.set(K(d),i)})}
   window.NOUR_SUBLANG=o[0];try{localStorage.setItem(SUBK,o[0])}catch(e){}m.remove();f.dispatchEvent(new Event('nour-sub'));btn.classList.toggle('off',o[0]==='off')}).catch(function(){m.remove()})};
  m.appendChild(b)});
 f.appendChild(m)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#film .fsub');if(b){e.stopPropagation();(b.classList.contains('ftl')?taleMenu:subMenu)(b);return}var m=document.querySelector('#film .fsm');if(m&&!e.target.closest('.fsm'))m.remove()},true);
if(L==='da'||!window.NOUR_SPROG[L])return;

/* data i siden */
var D=function(o,k){if(o&&typeof o[k]==='string'){var t=tr(o[k]);if(t)o[k]=t}};
var A=function(a){if(Array.isArray(a))a.forEach(function(x,i){if(typeof x==='string'){var t=tr(x);if(t)a[i]=t}})};
try{STORIES.forEach(function(s){D(s,'t');A(s.p);s.src=tr(s.src)||words(s.src)})}catch(e){}
try{DUAS.forEach(function(d){D(d,'w');D(d,'da')})}catch(e){}
try{HAD.forEach(function(h){D(h,'q');D(h,'l')})}catch(e){}
try{QZ.forEach(function(lv){lv.forEach(function(x){D(x,'q');A(x.o);D(x,'e')})})}catch(e){}
try{WORDS.forEach(function(g){var t=tr(g[0]);if(t)g[0]=t;(g[2]||[]).forEach(function(w){D(w,2)})})}catch(e){}
try{VOWEL_INFO.forEach(function(v){D(v,'d')})}catch(e){}
import('/nour/laer.js?v=9').then(function(m){Object.keys(m.L).forEach(function(k){var x=m.L[k];D(x,'h');D(x,'q');A(x.v);D(x,'f');if(x.o)D(x.o,2)})}).catch(function(){});

/* oplæsning: på andre sprog end dansk bruges telefonens stemme på sproget. Findes den ikke, bruges den danske indtaling. */
var BCP=LANGS.filter(function(x){return x[0]===L})[0][2];
if(typeof window.play==='function'){var P0=window.play;window.play=function(ids,parts,lang,cb){
 if(lang&&/^da/.test(lang)&&parts){if(!Array.isArray(ids))ids=parts.map(function(_,k){return parts.length>1?ids+'-'+k:ids});
  if(window.NOUR_TALE.har(ids)&&ids.every(function(x){return HUM[x]}))return P0.call(this,ids,parts,lang,cb);
  parts=parts.map(function(t){return (tr(t)||t).replace(/\(AS\)/g,{en:'peace be upon him',tr:'aleyhisselam',ku:'silav lê be'}[L]||'')});
  var v=typeof bestVoice==='function'&&bestVoice(L);
  if(v){ids=ids.map(function(x){return 'L-'+x});lang=BCP}
  else if(!ids.every(function(x){return HUM[x]}))lang=BCP}
 return P0.call(this,ids,parts,lang,cb)}}

['renderStories','renderDuas','renderWords','renderSurs','renderQ'].forEach(function(f){try{if(typeof window[f]==='function')window[f]()}catch(e){}});
O.rest();
document.querySelectorAll('textarea[placeholder]').forEach(function(e){var t=tr(e.placeholder);if(t)e.placeholder=t});
document.title=tr(document.title)||document.title;
});
