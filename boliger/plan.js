/* Fra rum og åbninger til vægge og plantegning. Bruges af siden, 3D-visningen og byggescriptet. */
export const YV=30,IV=12;
export function vaegge(P,E){ /* giver [{h:1|0 (langs x), k (midte), a, b, t, ydre, huller:[...]}] */
 const ud=[];
 for(const h of[1,0]){const linjer=new Map(),L=h?P.d:P.b;
  for(const r of E.rum){const[,,x,y,w,d]=r;for(const k of h?[y,y+d]:[x,x+w]){if(!linjer.has(k))linjer.set(k,[]);linjer.get(k).push(h?[x,x+w]:[y,y+d])}}
  for(const[k,s]of linjer){s.sort((a,b)=>a[0]-b[0]);const u=[];for(const q of s){const l=u[u.length-1];if(l&&q[0]<=l[1])l[1]=Math.max(l[1],q[1]);else u.push([...q])}
   const ydre=k===0||k===L;
   for(const[a,b]of u){const huller=E.hul.filter(o=>o[3]===(h?'h':'l')&&(h?o[2]:o[1])===k&&(h?o[1]:o[2])>=a&&(h?o[1]:o[2])<=b).map(o=>({s:o[0],m:h?o[1]:o[2],b:o[4]})).sort((x,y)=>x.m-y.m);
    ud.push({h,k:ydre?(k?k-YV/2:YV/2):k,a:ydre?a:a?a-IV/2:10,b:ydre?b:b===(h?P.b:P.d)?b-10:b+IV/2,t:ydre?YV:IV,ydre,nord:k===0,huller})}}}
 return ud}
export const netto=(P,r)=>{const[,,x,y,w,d]=r;return{x0:x+(x?IV/2:YV),y0:y+(y?IV/2:YV),x1:x+w-(x+w===P.b?YV:IV/2),y1:y+d-(y+d===P.d?YV:IV/2)}};
export const areal=(P,r)=>{const n=netto(P,r);return(n.x1-n.x0)*(n.y1-n.y0)/1e4};
export const kommatal=(v,d=1)=>v.toFixed(d).replace('.',',');
const FLAD={taeppe:1,pendel:1,billede:1,spejl:1,tv:1};
export function planSvg(P,E,TING,navn){
 const m=34,W=P.b+2*m,H=P.d+2*m+(P.have?70:0);let s=`<svg class="plansvg" viewBox="${-m} ${-m} ${W} ${H}" role="group" aria-label="${navn}" xmlns="http://www.w3.org/2000/svg">`;
 if(P.have){const w=P.lille?300:P.b;s+=`<g class="p-ude"><rect x="0" y="${P.d}" width="${w}" height="66"/><text x="${w/2}" y="${P.d+42}">Terrasse</text></g>`}
 for(const r of E.rum){const n=netto(P,r);s+=`<rect class="p-gulv g-${r[6]}" x="${r[2]}" y="${r[3]}" width="${r[4]}" height="${r[5]}"/>`}
 s+='<g class="p-ting">';for(const t of E.ting){if(FLAD[t[0]]&&t[0]!=='taeppe')continue;const b=t[4]||TING[t[0]][0],d=t[5]||TING[t[0]][1];s+=`<g transform="translate(${t[1]} ${t[2]}) rotate(${-(t[3]||0)})">`+(/^(rundbord|plante|gulvlampe|puf)$/.test(t[0])?`<ellipse rx="${b/2}" ry="${d/2}"/>`:`<rect class="${t[0]==='taeppe'?'tp':''}" x="${-b/2}" y="${-d/2}" width="${b}" height="${d}" rx="${/sofa|laene|stol|seng/.test(t[0])?10:2}"/>`)+(/seng/.test(t[0])?`<rect x="${-b/2+8}" y="${-d/2+12}" width="${b>120?b/2-12:b-16}" height="38" rx="8"/>`+(b>120?`<rect x="4" y="${-d/2+12}" width="${b/2-12}" height="38" rx="8"/>`:''):/^(sofa|laenestol)$/.test(t[0])?`<path d="M${-b/2+14} ${d/2}V${-d/2+20}H${b/2-14}V${d/2}"/>`:t[0]==='koekken'?`<circle cx="${-b/2+75}" cy="0" r="9"/><circle cx="${-b/2+100}" cy="0" r="9"/>`:'')+'</g>'}s+='</g>';
 if(E.trappe){const[x,y,w,d]=E.trappe;s+=`<g class="p-trappe"><rect x="${x}" y="${y}" width="${w}" height="${d}"/>`;for(let i=1;i<14;i++)s+=`<path d="M${x} ${y+d/14*i}h${w}"/>`;s+=`<path class="pil" d="M${x+w/2} ${y+d-14}V${y+20}m-13 16 13-16 13 16"/></g>`}
 for(const v of vaegge(P,E)){let p=v.a;const kl=v.ydre?'yd':'in',R=(a,b)=>{if(b>a)s+=v.h?`<rect class="p-v ${kl}" x="${a}" y="${v.k-v.t/2}" width="${b-a}" height="${v.t}"/>`:`<rect class="p-v ${kl}" x="${v.k-v.t/2}" y="${a}" width="${v.t}" height="${b-a}"/>`};
  for(const o of v.huller){const a=o.m-o.b/2,b=o.m+o.b/2;R(p,a);p=b;
   if(o.s==='v'||o.s==='t')s+=v.h?`<g class="p-rude"><rect x="${a}" y="${v.k-v.t/2}" width="${o.b}" height="${v.t}"/><path d="M${a} ${v.k}h${o.b}"/></g>`:`<g class="p-rude"><rect x="${v.k-v.t/2}" y="${a}" width="${v.t}" height="${o.b}"/><path d="M${v.k} ${a}v${o.b}"/></g>`;
   if(o.s==='d'||o.s==='f'){const q=o.b;s+=v.h?`<path class="p-doer" d="M${a} ${v.k}v${o.s==='f'?q:-q}A${q} ${q} 0 0 ${o.s==='f'?0:1} ${b} ${v.k}"/>`:`<path class="p-doer" d="M${v.k} ${a}h${-q}A${q} ${q} 0 0 0 ${v.k} ${b}"/>`}}
  R(p,v.b)}
 for(const r of E.rum){const n=netto(P,r),cx=(n.x0+n.x1)/2,cy=(n.y0+n.y1)/2,w=n.x1-n.x0,l=areal(P,r),ord=r[1].split(' og ').length>1&&w<300?r[1].split(' og ').map((q,i)=>i?'og '+q:q):[r[1]],lod=w<150&&n.y1-n.y0>w,st=Math.min(27,(lod?n.y1-n.y0:w)/(Math.max(...ord.map(q=>q.length))*.58));
  s+=`<g class="p-rum" data-r="${r[0]}" tabindex="0" role="button" aria-label="${r[1]}, ${kommatal(l)} m², ${kommatal(w/100,2)} gange ${kommatal((n.y1-n.y0)/100,2)} meter"><rect x="${n.x0}" y="${n.y0}" width="${w}" height="${n.y1-n.y0}"/><g transform="translate(${cx} ${cy})${lod?' rotate(-90)':''}" style="font-size:${st.toFixed(1)}px">`+ord.map((q,i)=>`<text y="${((i-(ord.length)/2)*1.1+.35).toFixed(2)}em">${q}</text>`).join('')+`<text class="a" y="${((ord.length/2)*1.1+.35).toFixed(2)}em">${kommatal(l)} m²</text></g></g>`}
 return s+`<g class="p-nord" transform="translate(${P.b-18} ${P.d+(P.have?38:22)})"><path d="M0-14 7 8 0 3-7 8z"/><text x="-22" y="8">N</text></g></svg>`}
