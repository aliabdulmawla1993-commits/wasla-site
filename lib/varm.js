/* Gør en 3D-scene klar i baggrunden, så siden ikke fryser: grafikprogrammerne bygges parallelt, og billederne sendes til grafikkortet lidt ad gangen.
   await waslaVarm(renderer, scene, kamera) */
window.waslaVarm=async function(R,scene,cam,THREE,maal,kaster){
 /* giver skærmen lov at tegne uden at vente på næste billede */
 var pust=function(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=function(){r()};c.port2.postMessage(0)})};
 var naeste=function(){return new Promise(function(r){var f=0,d=function(){if(!f){f=1;r()}};requestAnimationFrame(d);setTimeout(d,60)})};
 /* glas med lysbrydning tegner hele scenen to gange; almindelig gennemsigtighed ser ens ud her */
 scene.traverse(function(o){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){if(m&&m.transmission>0){m.transmission=0;m.transparent=true;m.opacity=Math.min(m.opacity,.35);m.depthWrite=false;m.needsUpdate=true}})});
 await naeste();
 try{await Promise.race([R.compileAsync(scene,cam,maal||null),new Promise(function(r){setTimeout(r,12000)})])}catch(e){}
 /* compileAsync sætter alle programmer i gang med det samme og venter kun på, at de bliver færdige. Derfor må genstandene få deres materialer igen før ventetiden: butikken kan være i gang med at tegne. */
 /* skyggernes egne programmer: én pr. slags genstand, så første skygge ikke fryser billedet */
 if(THREE&&R.shadowMap.enabled){var gem=[],D={},rt=new THREE.WebGLRenderTarget(1,1),foer=R.getRenderTarget();
  var en=function(o){var m=Array.isArray(o.material)?o.material[0]:o.material,s=m.shadowSide!=null?m.shadowSide:[1,0,2][m.side];gem.push([o,o.material]);var at=m.alphaTest>0,k=s+(at?m.uuid:m.map?'m':''),d=D[k];if(!d){d=D[k]=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:s});if(m.map)d.map=m.map;if(at){d.alphaTest=m.alphaTest;d.alphaMap=m.alphaMap}}o.material=d};
  scene.traverse(function(o){if(o.isMesh&&o.castShadow)en(o)});
  /* kaster: ting, der først kommer senere, men hvis skygger skal være klar nu */
  (kaster||[]).forEach(en);var ts=maal||scene,taage=ts.fog;ts.fog=null;
  /* kun dem, der kaster skygge: resten ville blive bygget forgæves */
  var kun={traverse:function(f){gem.forEach(function(g){f(g[0])})},traverseVisible:function(){}},vent=null;try{R.setRenderTarget(rt);vent=R.compileAsync(kun,cam,ts)}catch(e){}
  R.setRenderTarget(foer);rt.dispose();ts.fog=taage;gem.forEach(function(g){g[0].material=g[1]});
  if(vent)await Promise.race([vent.catch(function(){}),new Promise(function(r){setTimeout(r,6000)})])}
 var T=new Set();scene.traverse(function(o){var m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(function(a){for(var k in a){var v=a[k];if(v&&v.isTexture&&v.image&&!v.isRenderTargetTexture)T.add(v)}})});
 var t=performance.now();
 for(var x of T){try{R.initTexture(x)}catch(e){}if(performance.now()-t>16){await pust();t=performance.now()}}
};
