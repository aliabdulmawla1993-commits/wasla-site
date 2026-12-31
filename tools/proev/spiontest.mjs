import {start,vent} from './cdp.mjs';
const B=await start({port:9399});const g=await B.side('http://localhost:8110/nour/?sprog=da#historier');await g.mobil(390,780);await vent(6000);
await g.klik('#stories .sfilm[data-i="2"]');await vent(9000);await B.sluk();await vent(15000);await g.frem();await vent(3000);console.log('kodefejl',g.er);await B.luk();process.exit(0);
