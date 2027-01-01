// hvilket sprog åbner siden på? Telefonens sprog og land skiftes for hvert besøg. node stedsprog.mjs <port>
import {start,vent} from './cdp.mjs';const port=process.argv[2]||8130;let ok=0;const ned=[];
const U=`http://localhost:${port}/nour/`;let nr=0;
const besoeg=async(navn,loc,tz,facit,{foer='',ua='',sti='#top',igen=null}={})=>{const B=await start({port:9500+(nr++%60),args:[`--lang=${loc}`,`--accept-lang=${loc}`]});const g=await B.side('about:blank');await g.mobil(390,780);
 await g.send('Emulation.setTimezoneOverride',{timezoneId:tz});await g.send('Emulation.setUserAgentOverride',{userAgent:ua||'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36',acceptLanguage:loc});
 if(foer){await g.send('Page.navigate',{url:U+'manifest.json'});await vent(500);await g.ev(foer)}
 await g.send('Page.navigate',{url:U+sti});await vent(1600);const r=await g.ev(`JSON.stringify([NOUR_LANG,document.documentElement.lang,navigator.language,Intl.DateTimeFormat().resolvedOptions().timeZone,localStorage.getItem('nour_sted'),localStorage.getItem('nour_lang'),document.querySelector('.lead').textContent.slice(0,40),!!document.querySelector('meta[name=google]')])`);const a=JSON.parse(r);
 let b=a[0]===facit;if(b&&igen){await g.send('Emulation.setTimezoneOverride',{timezoneId:igen});await g.send('Page.reload',{});await vent(1600);const x=await g.ev('NOUR_LANG');if(x!==facit){b=false;a.push('efter rejsen: '+x)}}
 b?ok++:ned.push(navn+' '+r);console.log((b?'ok   ':'FEJL ')+navn,'→',a[0],a[6],g.er.length?g.er[0]:'');if(g.er.length)ned.push(navn+' '+g.er[0]);await B.luk()};
const DK='Europe/Copenhagen';
await besoeg('dansk telefon i Danmark','da-DK',DK,'da');await besoeg('dansk telefon i Spanien','da-DK','Europe/Madrid','da');
await besoeg('engelsk telefon i Danmark','en-GB',DK,'en',{igen:'Europe/Istanbul'});await besoeg('amerikansk telefon i Danmark','en-US',DK,'en');await besoeg('tysk telefon i Danmark, og så i Berlin','de-DE',DK,'da',{igen:'Europe/Berlin'});await besoeg('engelsk telefon i Danmark, har brugt siden på dansk før','en-GB',DK,'da',{foer:`localStorage.setItem('nour_film','{}')`});await besoeg('engelsk telefon i London','en-GB','Europe/London','en',{igen:DK});await besoeg('engelsk telefon i New York','en-US','America/New_York','en');
await besoeg('tysk telefon i Berlin','de-DE','Europe/Berlin','en');await besoeg('somalisk telefon i Danmark','so-SO',DK,'da');await besoeg('norsk telefon i Oslo','nb-NO','Europe/Oslo','en');await besoeg('svensk telefon i Malmø','sv-SE','Europe/Stockholm','en');
await besoeg('arabisk telefon i Danmark','ar-LB',DK,'ar');await besoeg('tyrkisk telefon i Berlin','tr-TR','Europe/Berlin','tr');await besoeg('kurdisk telefon','ku-TR','Europe/Berlin','ku');
await besoeg('har brugt siden før på dansk, nu i Tyrkiet','en-GB','Europe/Istanbul','da',{foer:`localStorage.setItem('nour_film','{}')`});await besoeg('har selv valgt arabisk','en-GB','Europe/London','ar',{foer:`localStorage.setItem('nour_lang','ar')`});
await besoeg('Googles robot','en-US','America/Los_Angeles','da',{ua:'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'});
await besoeg('engelsk telefon i Danmark, kun brugt gennemlæsningen','en-GB',DK,'en',{foer:`localStorage.setItem('nour_gl','da');localStorage.setItem('nour_gl_da','{}')`});
await besoeg('link med sprog','en-GB',DK,'tr',{sti:'?sprog=tr#top'});
console.log('STEDSPROG OK',ok,'FEJL',ned.length);ned.forEach(x=>console.log(' -',x));process.exit(ned.length?1:0);
