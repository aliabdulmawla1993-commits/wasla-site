import {start,vent} from './cdp.mjs';
const B=await start({port:9831});const g=await B.side('about:blank');await g.mobil(390,780);await g.ev(`location.href='http://localhost:8106/nour/?sprog=da#koran'`);await vent(3000);
console.log(await g.ev(`(e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect();return [s.position,s.width,s.height,s.clipPath,s.overflow,s.display,JSON.stringify(b)].join(' | ')})(document.querySelector('.vh'))`));await g.foto('/tmp/vh.jpg');await B.luk();process.exit(0);
