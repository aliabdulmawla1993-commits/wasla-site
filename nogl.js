/* Vises kun, når 3D ikke kan starte. Erstatter den sorte skærm med et billede, kort info, et nyt forsøg og en vej videre. */
window.waslaNoGL=function(o){try{
 var L=o.l||'da',X={da:['Sådan ser 3D-visningen ud','Demo fra Wasla','3D-visningen kunne ikke starte. Prøv igen, eller åbn siden i Chrome eller Safari på en nyere telefon eller computer.','Kontakt Wasla','Ring 60 48 44 70','','Prøv igen'],en:['This is what the 3D view looks like','Demo by Wasla','The 3D view could not start. Try again, or open the page in Chrome or Safari on a newer phone or computer.','Contact Wasla','Call +45 60 48 44 70','en/','Try again'],ar:['هكذا يبدو العرض ثلاثي الأبعاد','نموذج من Wasla','تعذّر تشغيل العرض ثلاثي الأبعاد. حاول مرة أخرى، أو افتح الصفحة في Chrome أو Safari على جهاز أحدث.','تواصل مع Wasla','اتصل \u2066+45 60 48 44 70\u2069','ar/','حاول مرة أخرى']},w=X[L]||X.da;
 var l=document.getElementById('load');if(l)l.style.display='none';
 var d=document.createElement('div');d.setAttribute('role','alert');if(L==='ar')d.dir='rtl';
 d.style.cssText='position:fixed;inset:0;z-index:99999;overflow:auto;background:#1b36c8;color:#eef2fa;font:16px/1.55 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;align-items:center;justify-content:center;padding:20px';
 var h='<div style="max-width:720px;width:100%">';
 if(o.img)h+='<img src="'+o.img+'" alt="'+w[0]+'" style="width:100%;max-height:46vh;object-fit:cover;border-radius:16px;display:block;margin-bottom:18px">';
 h+='<p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin:0 0 6px">'+w[1]+'</p>';
 h+='<h1 style="font-size:clamp(24px,5vw,34px);line-height:1.15;margin:0 0 10px">'+o.title+'</h1>';
 h+='<p style="margin:0 0 14px;opacity:.85">'+o.text+'</p>';
 h+='<p style="margin:0 0 18px;font-size:14px;opacity:.65">'+w[2]+'</p>';
 var S='text-decoration:none;padding:12px 18px;border-radius:999px;font:600 16px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;';
 h+='<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" style="'+S+'border:0;background:#9cf0c9;color:#1b36c8;cursor:pointer">'+w[6]+'</button>';
 (o.links||[]).concat([[w[3],'https://wasla.dk/'+w[5]+'#kontakt'],[w[4],'tel:+4560484470']]).forEach(function(a){
  h+='<a href="'+a[1]+'" style="'+S+'border:1px solid #f2efe866;color:#eef2fa">'+a[0]+'</a>'});
 h+='</div></div>';d.innerHTML=h;document.body.appendChild(d);d.querySelector('button').onclick=function(){try{sessionStorage.removeItem('w3d')}catch(e){}location.reload()};
}catch(e){}};
