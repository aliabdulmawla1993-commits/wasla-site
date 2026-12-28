import { createRequire } from 'module'; const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] }); const p=await b.newPage({viewport:{width:1080,height:1400}}); await p.goto('http://127.0.0.1:8123/_kar.html',{waitUntil:'networkidle'}); await p.evaluate('document.fonts.ready'); await p.waitForTimeout(500);
for(let i=1;i<=7;i++) await p.locator('#s'+i).screenshot({path:`k${i}.png`}); await b.close();
