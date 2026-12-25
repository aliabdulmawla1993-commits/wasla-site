/* Læser en IFC-fil i baggrunden. Alt sker i kundens egen browser; filen sendes ingen steder hen. */
import {finish,clashes,TR,SVC} from './byggeri-regn.js?v=1';
const say=(k,v)=>postMessage({k,v});
const RX=[['spr',/sprink|brandsl|fire.?(prot|supp|hydr)|slukning|wet fire|dry fire/i],['vent',/duct|\bkanal|ventil|\bvent\b|air|luft|hvac|diffus|damper|spj[æa]ld|exhaust|grille|louv|\bfan\b|udsug|indbl[æa]s|vav|ahu|supply air|return air/i],
 ['el',/cable|kabel|conduit|electr|elektr|light|lampe|lys|belysn|luminaire|outlet|stik|switch|afbryd|socket|tray|bakke|data|panelboard|tavle|alarm|sensor|junction/i],
 ['vand',/pipe|\br[øo]r\b|water|vand|sanit|wc|toilet|basin|vask|sink|shower|brus|drain|afl[øo]b|waste|valve|ventil\b|pump|heat|varme|radiator|boiler|tank|bath|urinal|faucet|hydron|plumb|domestic|tap/i]];
function trade(cls,pre,txt){
 if(/^Ifc(FireSuppression)/.test(cls))return'spr';
 if(/^Ifc(Duct|AirTerminal|Damper|Fan|AirToAir|UnitaryEquipment|CoolingTower|Chiller|Coil|Humidifier|EvaporativeCooler)/.test(cls))return'vent';
 if(/^Ifc(Cable|Electric|Light|Lamp|Outlet|Switching|JunctionBox|Audio|Communication|Alarm|Sensor|ProtectiveDevice|Solar|Transformer|Motor)/.test(cls))return'el';
 if(/^Ifc(Pipe|Sanitary|Valve|Pump|Tank|WasteTerminal|StackTerminal|Boiler|SpaceHeater|HeatExchanger|FlowMeter|Interceptor|Medical)/.test(cls))return RX[0][1].test(txt)?'spr':'vand';
 if(/^Ifc(Flow|Distribution|EnergyConversion|Filter|Controller|Actuator|UnitaryControl)/.test(cls)){for(const[k,r]of RX)if(r.test(txt))return k;return'andet';}
 if(/^Ifc(CurtainWall|Window|Door|ShadingDevice)/.test(cls))return'fac';
 if(/^Ifc(Furni|SystemFurniture|Railing|Covering|TransportElement|ElectricAppliance)/.test(cls))return pre==='CLADDING'?'fac':'ind';
 if(/^IfcWall/.test(cls)&&pre==='PARTITIONING')return'ind';
 if(/^Ifc(Slab|Wall|Column|Beam|Footing|Pile|Stair|Ramp|Member|Plate|Roof|Reinf|Tendon|Chimney|DeepFoundation|Bearing)/.test(cls))return'bet';
 return'andet';}
const FARV=[[/tree|træ(er)?\b|plant|shrub|hedge/i,[.45,.56,.38]],[/^IfcSite|Geographic|topo/i,[.6,.66,.48]],[/^IfcWindow|glaz|glas/i,[.55,.74,.82],.45],[/^IfcDoor/,[.62,.45,.3]],[/^IfcPlate/,[.55,.74,.82],.45],[/^Ifc(Member|Railing)/,[.36,.39,.42]],[/^Ifc(Roof)|roof|tag/i,[.44,.42,.41]],[/^Ifc(Slab|Footing|Pile|Stair|Ramp)/,[.7,.69,.66]],[/^Ifc(Column|Beam)/,[.6,.58,.54]],[/^IfcWall/,[.86,.82,.75]],[/^IfcFurni/,[.74,.58,.42]],[/^IfcCovering/,[.9,.89,.86]]];
const val=x=>x==null?'':typeof x==='object'?String(x.value??''):String(x);

onmessage=async ev=>{try{const{buf}=ev.data,head=new TextDecoder().decode(new Uint8Array(buf,0,Math.min(buf.byteLength,400)));if(!/ISO-10303-21/.test(head))return say('fejl','type');
 say('trin',[0,0]);const{IfcAPI}=await import('/lib/ifc81.js?v=1');const api=new IfcAPI();await api.Init(p=>p.endsWith('.wasm')?'/lib/ifc81.wasm?v=1':p,true);try{api.SetLogLevel(6);}catch(e){}
 say('trin',[1,0]);const m=api.OpenModel(new Uint8Array(buf),{COORDINATE_TO_ORIGIN:false,CIRCLE_SEGMENTS:10});if(m<0)return say('fejl','tom');
 const code=n=>api.GetTypeCodeFromName?api.GetTypeCodeFromName(n):0,ids=n=>{const c=code(n);if(!c)return[];try{const v=api.GetLineIDsWithType(m,c,true),o=[];for(let i=0;i<v.size();i++)o.push(v.get(i));return o;}catch(e){return[];}};
 const line=id=>{try{return api.GetLine(m,id);}catch(e){return null;}},ref=x=>x==null?0:typeof x==='object'?(x.value??x.expressID??0):x;
 /* hvem hører til hvad */
 const up=new Map(),typ=new Map(),sys=new Map(),many=x=>(Array.isArray(x)?x:x?[x]:[]).map(ref);
 for(const id of ids('IFCRELAGGREGATES')){const l=line(id);if(l)for(const c of many(l.RelatedObjects))up.set(c,ref(l.RelatingObject));}
 for(const id of ids('IFCRELCONTAINEDINSPATIALSTRUCTURE')){const l=line(id);if(l)for(const c of many(l.RelatedElements))up.set(c,ref(l.RelatingStructure));}
 const nameOf=new Map();for(const id of ids('IFCRELDEFINESBYTYPE')){const l=line(id);if(!l)continue;const t=ref(l.RelatingType);if(!nameOf.has(t)){const q=line(t);nameOf.set(t,(q?api.GetNameFromTypeCode(q.type)+' '+val(q.Name)+' '+val(q.ElementType):'').replace(/^Ifc/,'').replace(/([a-z])([A-Z])/g,'$1 $2'));}for(const c of many(l.RelatedObjects))typ.set(c,nameOf.get(t));}
 for(const id of ids('IFCRELASSIGNSTOGROUP')){const l=line(id);if(!l)continue;const g=line(ref(l.RelatingGroup));if(!g||!/System/i.test(api.GetNameFromTypeCode(g.type)))continue;const n=[val(g.Name),val(g.ObjectType),val(g.LongName),val(g.PredefinedType)].join(' ');for(const c of many(l.RelatedObjects))sys.set(c,(sys.get(c)||'')+' '+n);}
 /* etager */
 let st=ids('IFCBUILDINGSTOREY').map(id=>{const l=line(id)||{};return{id,n:val(l.LongName)&&!val(l.Name)?val(l.LongName):val(l.Name),el:Number(val(l.Elevation))||0};}).sort((a,b)=>a.el-b.el);const sIx=new Map(st.map((s,i)=>[s.id,i]));
 const floor=id=>{for(let i=0;i<12&&id;i++){if(sIx.has(id))return sIx.get(id);id=up.get(id);}return -1;};
 const cw=new Map(),wallOf=id=>{const p=up.get(id);if(!p)return false;if(!cw.has(p))cw.set(p,/CurtainWall/i.test(api.GetNameFromTypeCode(api.GetLineType(m,p))||''));return cw.get(p);};
 /* geometri */
 let total=0;try{total=ids('IFCPRODUCT').length;}catch(e){}
 const el=[],part=[],P=[],X=[];let np=0,nx=0,org=null,cnt=0;const cache=new Map();
 api.StreamAllMeshes(m,mesh=>{cnt++;if(cnt%150===0)say('trin',[2,total?Math.min(.99,cnt/total):0]);const id=mesh.expressID,cls=api.GetNameFromTypeCode(api.GetLineType(m,id));if(/OpeningElement|^IfcSpace$|Annotation|^IfcGrid|VirtualElement|SpatialZone|DistributionPort/.test(cls))return;
  const l=line(id)||{},pre=val(l.PredefinedType),nm=val(l.Name),txt=[typ.get(id)||'',nm,val(l.ObjectType),sys.get(id)||''].join(' ');const e={cls,nm:nm.replace(/:\d+$/,''),tr:/^IfcSite|Geographic/.test(cls)?'jord':/^Ifc(Plate|Member)$/.test(cls)&&wallOf(id)?'fac':trade(cls,pre,txt),st:floor(id),len:0,i0:nx,i1:nx};let ei=el.length;
  for(let g=0;g<mesh.geometries.size();g++){const pg=mesh.geometries.get(g),T=pg.flatTransformation;let c=cache.get(pg.geometryExpressID);
   if(!c){const G=api.GetGeometry(m,pg.geometryExpressID),v=api.GetVertexArray(G.GetVertexData(),G.GetVertexDataSize()),ix=api.GetIndexArray(G.GetIndexData(),G.GetIndexDataSize());const p=new Float32Array(v.length/2);const b=[1/0,-1/0,1/0,-1/0,1/0,-1/0];for(let i=0,j=0;i<v.length;i+=6)for(let k=0;k<3;k++){const w=v[i+k];p[j++]=w;if(w<b[k*2])b[k*2]=w;if(w>b[k*2+1])b[k*2+1]=w;}c={p,x:ix.slice(),d:[b[1]-b[0],b[3]-b[2],b[5]-b[4]]};G.delete&&G.delete();cache.set(pg.geometryExpressID,c);}
   if(!c.x.length)continue;const n=c.p.length/3,w=new Float32Array(c.p.length);if(!org)org=[T[0]*c.p[0]+T[4]*c.p[1]+T[8]*c.p[2]+T[12],T[1]*c.p[0]+T[5]*c.p[1]+T[9]*c.p[2]+T[13],T[2]*c.p[0]+T[6]*c.p[1]+T[10]*c.p[2]+T[14]];
   for(let i=0;i<n;i++){const x=c.p[i*3],y=c.p[i*3+1],z=c.p[i*3+2];w[i*3]=T[0]*x+T[4]*y+T[8]*z+T[12]-org[0];w[i*3+1]=T[1]*x+T[5]*y+T[9]*z+T[13]-org[1];w[i*3+2]=T[2]*x+T[6]*y+T[10]*z+T[14]-org[2];}
   const det=T[0]*(T[5]*T[10]-T[6]*T[9])-T[4]*(T[1]*T[10]-T[2]*T[9])+T[8]*(T[1]*T[6]-T[2]*T[5]),xi=new Uint32Array(c.x.length);for(let i=0;i<xi.length;i+=3){xi[i]=c.x[i]+np;xi[i+1]=c.x[i+(det<0?2:1)]+np;xi[i+2]=c.x[i+(det<0?1:2)]+np;}
   P.push(w);X.push(xi);part.push({e:ei,i0:nx,i1:nx+xi.length,c:[pg.color.x,pg.color.y,pg.color.z],a:pg.color.w});np+=n;nx+=xi.length;
   if(/Segment/.test(cls)&&SVC.includes(e.tr)){const s=Math.hypot(T[0],T[1],T[2]),q=Math.hypot(T[4],T[5],T[6]),r=Math.hypot(T[8],T[9],T[10]);e.len=Math.max(e.len,c.d[0]*s,c.d[1]*q,c.d[2]*r);}}
  e.i1=nx;if(e.i1>e.i0)el.push(e);});
 let navn='';for(const k of['IFCBUILDING','IFCPROJECT']){const i=ids(k)[0];if(i&&!navn){const l=line(i)||{};navn=val(l.LongName)||val(l.Name);}}
 api.CloseModel(m);if(!el.length)return say('fejl','tom');
 /* filer uden farver bliver ellers helt hvide: giv delene rolige farver efter slags */
 {const n=new Map(),kf=p=>p.c.map(v=>v.toFixed(2)).join();for(const p of part)n.set(kf(p),(n.get(kf(p))||0)+p.i1-p.i0);const[k,v]=[...n].sort((x,y)=>y[1]-x[1])[0];
  if(v>nx*.9&&Math.min(...k.split(',').map(Number))>.7)for(const p of part)if(kf(p)===k){const e=el[p.e],f=FARV.find(f=>f[0].test(e.cls+' '+e.nm));if(f){p.c=f[1];if(f[2])p.a=f[2];}}}
 const pos=new Float32Array(np*3),idx=new Uint32Array(nx);let o=0;for(const w of P){pos.set(w,o);o+=w.length;}o=0;for(const w of X){idx.set(w,o);o+=w.length;}P.length=X.length=0;
 const M=finish({name:navn,st:[],el,part,pos,idx});
 /* midten af bygningen i nul; terræn tæller ikke med */
 const q=k=>{const a=el.filter(e=>e.tr!=='jord').map(e=>(e.b[k]+e.b[k+1])/2).sort((x,y)=>x-y);return a.length?a:[0];},mid=k=>{const a=q(k);return(a[Math.floor(a.length*.02)]+a[Math.floor(a.length*.98)])/2;};
 const cx=mid(0),cz=mid(4);
 /* gulvhøjde pr. etage målt på delene selv */
 const med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1];};if(!st.length)st=[{id:0,n:'',el:0}];
 st.forEach((s,i)=>{const w=[],c=[];for(const e of el)if(e.st===i){if(/Wall|Column|Door/.test(e.cls))w.push(e.b[2]);else c.push(e.b[2]);}s.y=w.length?med(w):c.length?med(c):null;});
 /* mangler en etage dele, så brug filens egne koter */
 {const a=st.filter(s=>s.y!=null);if(!a.length){const y=q(2);st.forEach(s=>s.y=y[0]);}else{let k=1;if(a.length>1){const u=a[a.length-1],v=a[0];k=u.el-v.el?(u.y-v.y)/(u.el-v.el):1;}st.forEach(s=>{if(s.y==null)s.y=a[0].y+(s.el-a[0].el)*(k||1);});}}
 for(const e of el)if(e.st<0){let b=0;const y=(e.b[2]+e.b[3])/2+.05;st.forEach((s,i)=>{if(s.y<=y)b=i;});e.st=b;}
 /* tomme etager udgår */
 const has=st.map((_,i)=>el.some(e=>e.st===i)),nw=[];let j=0;has.forEach((h,i)=>nw[i]=h?j++:0);el.forEach(e=>e.st=nw[e.st]);st=st.filter((_,i)=>has[i]);
 const yy=st.length?Math.min(...st.map(s=>s.y)):0,gr=st.reduce((a,s)=>Math.abs(s.el)<Math.abs(a.el)?s:a,st[0]).y;
 for(let i=0;i<pos.length;i+=3){pos[i]-=cx;pos[i+1]-=gr;pos[i+2]-=cz;}for(const e of el){e.b[0]-=cx;e.b[1]-=cx;e.b[2]-=gr;e.b[3]-=gr;e.b[4]-=cz;e.b[5]-=cz;}M.st=st.map(s=>({n:s.n,y:s.y-gr}));
 say('trin',[3,0]);const CL=clashes(M,2000,f=>say('trin',[3,f]));
 postMessage({k:'klar',M,CL},[pos.buffer,idx.buffer]);
}catch(e){console.error(e);say('fejl',/memory|alloc|bounds/i.test(e&&e.message||'')?'stor':'laes');}};
