// titler og overgange, som alle film bruger
export const FCSS=`
@font-face{font-family:Anton;src:url(/fonts/anton-latin-400-normal.woff2)}@font-face{font-family:Italiana;src:url(/fonts/italiana-latin-400-normal.woff2)}@font-face{font-family:Bagel;src:url(/fonts/bagel-fat-one-latin-400-normal.woff2)}@font-face{font-family:SMono;font-weight:700;src:url(/fonts/space-mono-latin-700-normal.woff2)}@font-face{font-family:Bebas;src:url(/fonts/bebas-neue-latin-400-normal.woff2)}@font-face{font-family:InstrI;font-style:italic;src:url(/fonts/instrument-serif-latin-400-italic.woff2)}@font-face{font-family:Marc;src:url(/fonts/marcellus-latin-400-normal.woff2)}
body>*:not(#gl):not(#c):not(#film):not(canvas):not(script):not(style){display:none!important}
#map,.map,.maplbl{display:none!important}
#film{position:fixed;inset:0;z-index:99;pointer-events:none;overflow:hidden;color:#fff;text-align:center}
#film .so{position:absolute;inset:0;background:#000;opacity:0;z-index:0}#film .t{position:absolute;left:0;right:0;opacity:0;white-space:nowrap;line-height:1}
#film .wm{position:absolute;right:22px;bottom:16px;font:600 13px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.55);letter-spacing:.02em}
`;
export const FJS=`const kl=(v,a,b)=>Math.max(a,Math.min(b,v)),mi=(a,b,t)=>a+(b-a)*t,bl=t=>{t=kl(t,0,1);return t*t*(3-2*t);},ud=t=>1-Math.pow(1-kl(t,0,1),3),GR=Math.PI/180;
const F=document.createElement('div');F.id='film';F.innerHTML='<div class="so"></div>';document.body.append(F);const so=F.querySelector('.so');
const T=[];const tekst=(html,css,a,b,ind=.35,ude=.35,fx)=>{const e=document.createElement('div');e.className='t';e.innerHTML=html;e.style.cssText=css;F.append(e);T.push({e,a,b,ind,ude,fx});return e;};
const tekster=s=>T.forEach(q=>{const o=Math.min(bl((s-q.a)/q.ind),1-bl((s-q.b+q.ude)/q.ude));q.e.style.opacity=kl(o,0,1);if(q.fx)q.fx(q.e,(s-q.a)/(q.b-q.a),s-q.a);});
const sort=v=>{so.style.opacity=v;};
/* kurve gennem punkter: K=[[tid,a,b,c...]] */
const kurve=(K,x)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const n=K[0].length,a=K[i],b=K[i+1],h=b[0]-a[0],u=kl((x-a[0])/h,0,1),r=[];for(let c=1;c<n;c++){const d=(b[c]-a[c])/h,tan=j=>j<=0||j>=K.length-1?0:(K[j+1][c]-K[j-1][c])/(K[j+1][0]-K[j-1][0]);const m0=tan(i)*h,m1=tan(i+1)*h,u2=u*u,u3=u2*u;r.push(a[c]*(2*u3-3*u2+1)+m0*(u3-2*u2+u)+b[c]*(-2*u3+3*u2)+m1*(u3-u2));}return r;};
const lin=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
`;
