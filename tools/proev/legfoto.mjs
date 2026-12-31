import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8106',ud='/tmp/leg.jpg',w='390',h='1500']=process.argv;const B=await start({port:9856});const g=await B.side(`http://localhost:${port}/nour/?sprog=da#leg`);await g.mobil(+w,+h);await vent(3500);await g.foto(ud);await B.luk();process.exit(0);
