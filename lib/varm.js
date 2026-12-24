/* Gør en 3D-scene klar i baggrunden, så siden ikke fryser: grafikprogrammerne bygges parallelt, og billederne sendes til grafikkortet lidt ad gangen.
   await waslaVarm(renderer, scene, kamera) */
window.waslaVarm=async function(R,scene,cam){
 var naeste=function(){return new Promise(function(r){var f=0,d=function(){if(!f){f=1;r()}};requestAnimationFrame(d);setTimeout(d,60)})};
 /* glas med lysbrydning tegner hele scenen to gange; almindelig gennemsigtighed ser ens ud her */
 scene.traverse(function(o){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){if(m&&m.transmission>0){m.transmission=0;m.transparent=true;m.opacity=Math.min(m.opacity,.35);m.depthWrite=false;m.needsUpdate=true}})});
 await naeste();
 try{await Promise.race([R.compileAsync(scene,cam),new Promise(function(r){setTimeout(r,12000)})])}catch(e){}
 var T=new Set();scene.traverse(function(o){var m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(function(a){for(var k in a){var v=a[k];if(v&&v.isTexture&&v.image&&!v.isRenderTargetTexture)T.add(v)}})});
 var t=performance.now();
 for(var x of T){try{R.initTexture(x)}catch(e){}if(performance.now()-t>9){await naeste();t=performance.now()}}
};
