/* Skriver en bygning som IFC4, så den kan åbnes i Revit, ArchiCAD, Solibri og andre BIM-programmer.
   items: {cls,nm,tr,st,g:'b'|'x'|'y'|'z'|'p'|'q' (lodret prisme, pts [x,z], hul)|'m' (net, v og f),b:[x0,x1,y0,y1,z0,z1],c:[r,g,b],a,pre,pts} – y er op i modellen, z er op i IFC. */
const B64='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$';
const guid=()=>{const r=crypto.getRandomValues(new Uint8Array(22));let s=B64[r[0]&3];for(let i=1;i<22;i++)s+=B64[r[i]&63];return s;};
const str=s=>"'"+String(s).replace(/\\/g,'\\\\').replace(/'/g,"''").replace(/[^\x20-\x7e]+/g,u=>'\\X2\\'+[...Array(u.length)].map((_,i)=>u.charCodeAt(i).toString(16).toUpperCase().padStart(4,'0')).join('')+'\\X0\\')+"'";
const f=x=>{let s=(Math.round(x*1e4)/1e4).toString();if(s==='-0')s='0';return s.includes('.')?s:s+'.';};
/* klasser med samme ni felter i IFC4; andet gemmes som en almindelig bygningsdel */
const NI=new Set('Wall Slab Column Beam Covering Roof Stair StairFlight Ramp RampFlight Railing Plate Member Footing CurtainWall Furniture DuctSegment DuctFitting PipeSegment PipeFitting CableCarrierSegment CableCarrierFitting CableSegment CableFitting AirTerminal SanitaryTerminal LightFixture Outlet FireSuppressionTerminal UnitaryEquipment Valve Pump Fan Damper Window Door'.split(' '));
const klasse=e=>{const k=e.cls.slice(3);if(NI.has(k))return k;if(k==='WallStandardCase')return'Wall';return{vand:'PipeSegment',spr:'PipeSegment',vent:'DuctSegment',el:'CableCarrierSegment'}[e.tr]||'BuildingElementProxy';};
const SYS={vand:['Vand','DOMESTICCOLDWATER'],vent:['Ventilation','VENTILATION'],el:['El','ELECTRICAL'],spr:['Sprinkler','FIREPROTECTION']};
export function toIFC({name,storeys,items}){const L=[],C=new Map();let n=0;const w=s=>{L.push('#'+(++n)+'='+s+';');return'#'+n;},u=s=>{let k=C.get(s);if(!k){k=w(s);C.set(s,k);}return k;};
 const P=(...a)=>u(`IFCCARTESIANPOINT((${a.map(f).join(',')}))`),D=(...a)=>u(`IFCDIRECTION((${a.map(f).join(',')}))`),ax=(p,z,x)=>u(`IFCAXIS2PLACEMENT3D(${p},${z||'$'},${x||'$'})`);
 const wcs=ax(P(0,0,0)),ctx=w(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-5,${wcs},$)`),body=w(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ctx},$,.MODEL_VIEW.,$)`);
 const un=w(`IFCUNITASSIGNMENT((${w('IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)')},${w('IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)')},${w('IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)')},${w('IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)')}))`);
 const pr=w(`IFCPROJECT('${guid()}',$,${str(name)},$,$,$,$,(${ctx}),${un})`),pl0=w(`IFCLOCALPLACEMENT($,${wcs})`),site=w(`IFCSITE('${guid()}',$,'Grund',$,$,${pl0},$,$,.ELEMENT.,$,$,$,$,$)`),pl1=w(`IFCLOCALPLACEMENT(${pl0},${wcs})`),bld=w(`IFCBUILDING('${guid()}',$,${str(name)},$,$,${pl1},$,$,.ELEMENT.,$,$,$)`);
 w(`IFCRELAGGREGATES('${guid()}',$,$,$,${pr},(${site}))`);w(`IFCRELAGGREGATES('${guid()}',$,$,$,${site},(${bld}))`);
 const S=storeys.map(s=>{const p=w(`IFCLOCALPLACEMENT(${pl1},${ax(P(0,0,s.y))})`);return{y:s.y,p,at:w(`IFCLOCALPLACEMENT(${p},${wcs})`),id:w(`IFCBUILDINGSTOREY('${guid()}',$,${str(s.n)},$,$,${p},$,$,.ELEMENT.,${f(s.y)})`),l:[]};});
 w(`IFCRELAGGREGATES('${guid()}',$,$,$,${bld},(${S.map(s=>s.id).join(',')}))`);
 const style=(c,a)=>{const k=u(`IFCCOLOURRGB($,${c.map(f).join(',')})`);return u(`IFCSURFACESTYLE($,.BOTH.,(${u(`IFCSURFACESTYLERENDERING(${k},${f(1-(a??1))},$,$,$,$,$,$,.NOTDEFINED.)`)}))`);};
 const sy={vand:[],vent:[],el:[],spr:[]},p2=u('IFCCARTESIANPOINT((0.,0.))'),a2=u(`IFCAXIS2PLACEMENT2D(${p2},$)`),up=D(0,0,1),X=D(1,0,0),Y=D(0,1,0);
 for(const e of items){const s=S[e.st],[x0,x1,y0,y1,z0,z1]=e.b||[0,1,0,1,0,1],cx=(x0+x1)/2,cz=(z0+z1)/2,cy=(y0+y1)/2-s.y;let so,rt='SweptSolid';
  if(e.g==='p'){const q=e.pts.map(p=>u(`IFCCARTESIANPOINT((${f(-p[0])},${f(p[1]-s.y)}))`));const pf=u(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${u(`IFCPOLYLINE((${q.join(',')},${q[0]}))`)})`);so=w(`IFCEXTRUDEDAREASOLID(${pf},${ax(P(x0,0,0),X,Y)},${up},${f(x1-x0)})`);}
  else if(e.g==='q'){const kv=l=>{const q=l.map(p=>u(`IFCCARTESIANPOINT((${f(p[0])},${f(-p[1])}))`));return u(`IFCPOLYLINE((${q.join(',')},${q[0]}))`);},pf=e.hul&&e.hul.length?u(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,$,${kv(e.pts)},(${e.hul.map(kv).join(',')}))`):u(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${kv(e.pts)})`);so=w(`IFCEXTRUDEDAREASOLID(${pf},${ax(P(0,0,y0-s.y))},${up},${f(y1-y0)})`);}
  else if(e.g==='m'){const q=[];for(let i=0;i<e.v.length;i+=3)q.push(`(${f(e.v[i])},${f(-e.v[i+2])},${f(e.v[i+1]-s.y)})`);const t=[];for(let i=0;i<e.f.length;i+=3)t.push(`(${e.f[i]+1},${e.f[i+1]+1},${e.f[i+2]+1})`);so=w(`IFCTRIANGULATEDFACESET(${w(`IFCCARTESIANPOINTLIST3D((${q.join(',')}))`)},$,$,(${t.join(',')}),$)`);rt='Tessellation';}
  else if(e.g==='b'){const pf=u(`IFCRECTANGLEPROFILEDEF(.AREA.,$,${a2},${f(x1-x0)},${f(z1-z0)})`);so=w(`IFCEXTRUDEDAREASOLID(${pf},${ax(P(cx,-cz,y0-s.y))},${up},${f(y1-y0)})`);}
  else{const r=e.g==='x'?(y1-y0)/2:(x1-x0)/2,pf=u(`IFCCIRCLEPROFILEDEF(.AREA.,$,${a2},${f(r)})`),at=e.g==='x'?ax(P(x0,-cz,cy),X,Y):e.g==='y'?ax(P(cx,-cz,y0-s.y)):ax(P(cx,-z1,cy),Y,X),len=e.g==='x'?x1-x0:e.g==='y'?y1-y0:z1-z0;so=w(`IFCEXTRUDEDAREASOLID(${pf},${at},${up},${f(len)})`);}
  w(`IFCSTYLEDITEM(${so},(${style(e.c,e.a)}),$)`);const rep=w(`IFCPRODUCTDEFINITIONSHAPE($,$,(${w(`IFCSHAPEREPRESENTATION(${body},'Body','${rt}',(${so}))`)}))`);
  const kl=klasse(e),h=`IFC${kl.toUpperCase()}('${guid()}',$,${str(e.nm||'')},$,$,${s.at},${rep},$`,pre=e.pre&&'Ifc'+kl===e.cls?`.${e.pre}.`:'$';
  const id=w(h+(kl==='Window'?`,${f(y1-y0)},${f(Math.max(x1-x0,z1-z0))},$,$,$)`:kl==='Door'?`,${f(y1-y0)},${f(Math.max(x1-x0,z1-z0))},$,$,$)`:`,${pre})`));s.l.push(id);if(sy[e.tr])sy[e.tr].push(id);}
 for(const s of S)if(s.l.length)w(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${guid()}',$,$,$,(${s.l.join(',')}),${s.id})`);
 for(const k in sy)if(sy[k].length){const g=w(`IFCDISTRIBUTIONSYSTEM('${guid()}',$,${str(SYS[k][0])},$,$,$,.${SYS[k][1]}.)`);w(`IFCRELASSIGNSTOGROUP('${guid()}',$,$,$,(${sy[k].join(',')}),$,${g})`);w(`IFCRELSERVICESBUILDINGS('${guid()}',$,$,$,${g},(${bld}))`);}
 return`ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');\nFILE_NAME(${str(name+'.ifc')},'${new Date().toISOString().slice(0,19)}',('Wasla'),('Wasla'),'wasla.dk','wasla.dk','');\nFILE_SCHEMA(('IFC4'));\nENDSEC;\nDATA;\n${L.join('\n')}\nENDSEC;\nEND-ISO-10303-21;\n`;}
export function hent(txt,fil,type='application/x-step'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=fil;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
