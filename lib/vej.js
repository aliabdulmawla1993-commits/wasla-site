/* Finder en gangbar vej rundt om reoler og borde. waslaVej(x0,x1,z0,z1,kasser,luft) -> (ax,az,bx,bz) => [[x,z],…] */
window.waslaVej=function(X0,X1,Z0,Z1,OB,luft){
 var S=.2,W=Math.ceil((X1-X0)/S),H=Math.ceil((Z1-Z0)/S),fri=null;
 function spaerret(x,z){if(x<X0+luft||x>X1-luft||z<Z0+luft||z>Z1-luft)return true;for(var i=0;i<OB.length;i++){var o=OB[i];if(x>o[0]-luft&&x<o[1]+luft&&z>o[2]-luft&&z<o[3]+luft)return true}return false}
 function byg(){fri=new Uint8Array(W*H);for(var j=0;j<H;j++)for(var i=0;i<W;i++)fri[j*W+i]=spaerret(X0+(i+.5)*S,Z0+(j+.5)*S)?0:1}
 function celle(x,z){var i=Math.max(0,Math.min(W-1,Math.floor((x-X0)/S))),j=Math.max(0,Math.min(H-1,Math.floor((z-Z0)/S)));if(fri[j*W+i])return j*W+i;
  for(var r=1;r<30;r++){var b=-1,bd=1e9;for(var q=-r;q<=r;q++)for(var p=-r;p<=r;p++){if(Math.max(Math.abs(p),Math.abs(q))!==r)continue;var a=i+p,c=j+q;if(a<0||c<0||a>=W||c>=H||!fri[c*W+a])continue;var d=p*p+q*q;if(d<bd){bd=d;b=c*W+a}}if(b>=0)return b}return -1}
 function klar(ax,az,bx,bz){var d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.08);for(var k=1;k<n;k++)if(spaerret(ax+(bx-ax)*k/n,az+(bz-az)*k/n))return false;return true}
 var f=function(ax,az,bx,bz){byg();if(klar(ax,az,bx,bz))return[[bx,bz]];var s=celle(ax,az),g=celle(bx,bz);if(s<0||g<0)return[[ax,az]];
  var gi=g%W,gj=(g/W)|0,G=new Float32Array(W*H).fill(1e9),fra=new Int32Array(W*H).fill(-1),lagt=new Uint8Array(W*H),spande=[];
  function put(c,v){var k=Math.floor(v/.5);(spande[k]=spande[k]||[]).push(c)}G[s]=0;put(s,0);var fundet=false;
  for(var k=0;k<spande.length&&!fundet;k++){var b=spande[k];if(!b)continue;for(var m=0;m<b.length;m++){var c=b[m];if(lagt[c])continue;lagt[c]=1;if(c===g){fundet=true;break}var i=c%W,j=(c/W)|0;
   for(var q=-1;q<=1;q++)for(var p=-1;p<=1;p++){if(!p&&!q)continue;var x=i+p,y=j+q;if(x<0||y<0||x>=W||y>=H)continue;var e=y*W+x;if(!fri[e]||(p&&q&&(!fri[j*W+x]||!fri[y*W+i])))continue;var v=G[c]+(p&&q?1.4142:1);if(v<G[e]-1e-4){G[e]=v;fra[e]=c;put(e,v)}}}}
  if(!fundet){var bd=1e9;for(var c3=0;c3<W*H;c3++)if(lagt[c3]){var dd=Math.pow(c3%W-gi,2)+Math.pow(((c3/W)|0)-gj,2);if(dd<bd){bd=dd;g=c3}}bx=X0+(g%W+.5)*S;bz=Z0+(((g/W)|0)+.5)*S;if(g===s)return[[ax,az]]}/* ingen vej: gå til det nærmeste sted, man kan nå */var P=[[bx,bz]];for(var c2=g;c2!==s&&c2>=0;c2=fra[c2])P.push([X0+(c2%W+.5)*S,Z0+(((c2/W)|0)+.5)*S]);P.push([ax,az]);P.reverse();
  var ud=[],n=0;while(n<P.length-1){var t=P.length-1;while(t>n+1&&!klar(P[n][0],P[n][1],P[t][0],P[t][1]))t--;ud.push(P[t]);n=t}return ud};
 f.spaerret=spaerret;return f};
