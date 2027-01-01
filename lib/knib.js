/* To fingre på en 3D-visning hører til visningen. Ellers åbner Safari på iPhone sin faneoversigt, når man samler fingrene for at zoome ud.
   Gælder kun, når mindst én finger er på selve 3D-billedet, så teksten på siden stadig kan forstørres. */
(function(){var paa=function(t){for(var i=0;i<t.length;i++)if(t[i].target&&t[i].target.tagName==='CANVAS')return true;return false},i3d=false;
 var stop=function(e){if(e.touches.length>1&&(i3d||(i3d=paa(e.touches)))&&e.cancelable)e.preventDefault()};
 document.addEventListener('touchstart',stop,{passive:false,capture:true});
 document.addEventListener('touchmove',stop,{passive:false,capture:true});
 ['touchend','touchcancel'].forEach(function(n){document.addEventListener(n,function(e){if(!e.touches.length)i3d=false},{passive:true,capture:true})});
 ['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,function(e){if(i3d||(e.target&&e.target.tagName==='CANVAS'))e.preventDefault()},{passive:false,capture:true})});
})();
