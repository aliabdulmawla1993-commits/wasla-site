/* Vises kun, når telefonen/browseren ikke kan vise 3D. Erstatter den sorte skærm med et billede, kort info og en vej videre. */
window.waslaNoGL=function(o){try{
 var l=document.getElementById('load');if(l)l.style.display='none';
 var d=document.createElement('div');d.setAttribute('role','alert');
 d.style.cssText='position:fixed;inset:0;z-index:99999;overflow:auto;background:#1b36c8;color:#eef2fa;font:16px/1.55 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;align-items:center;justify-content:center;padding:20px';
 var h='<div style="max-width:720px;width:100%">';
 if(o.img)h+='<img src="'+o.img+'" alt="Sådan ser 3D-visningen ud" style="width:100%;border-radius:16px;display:block;margin-bottom:18px">';
 h+='<p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin:0 0 6px">Demo fra Wasla</p>';
 h+='<h1 style="font-size:clamp(24px,5vw,34px);line-height:1.15;margin:0 0 10px">'+o.title+'</h1>';
 h+='<p style="margin:0 0 14px;opacity:.85">'+o.text+'</p>';
 h+='<p style="margin:0 0 18px;font-size:14px;opacity:.65">Din telefon eller browser kan ikke vise 3D. Prøv Chrome eller Safari på en nyere telefon eller computer.</p>';
 h+='<div style="display:flex;gap:10px;flex-wrap:wrap">';
 (o.links||[]).concat([['Kontakt Wasla','https://wasla.dk/#kontakt'],['Ring 60 48 44 70','tel:+4560484470']]).forEach(function(a,i){
  h+='<a href="'+a[1]+'" style="text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:600;'+(i===0?'background:#9cf0c9;color:#1b36c8':'border:1px solid #f2efe866;color:#eef2fa')+'">'+a[0]+'</a>'});
 h+='</div></div>';d.innerHTML=h;document.body.appendChild(d);
}catch(e){}};
