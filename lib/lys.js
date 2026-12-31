/* Mange lamper og skygger uden ventetid. three.js skriver som standard koden ud én gang pr. lampe, og så er grafikkortet i en almindelig bærbar flere sekunder om hvert materiale.
   Her regnes lamper uden skygge i en rigtig løkke. Lyset er det samme; kun koden er kortere. Kald lysLoekke(THREE), før det første materiale tegnes. */
export function lysLoekke(T){const C=T.ShaderChunk;let k=C.lights_fragment_begin;if(k.includes('W_LYS'))return;
 const RE='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
 for(const[N,t,f]of[['POINT','pointLight','getPointLightInfo'],['SPOT','spotLight','getSpotLightInfo']]){
  const a=`#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_${N}_LIGHTS; i ++ ) {`,i=k.indexOf(a),slut='#pragma unroll_loop_end',e=k.indexOf(slut,i);if(i<0||e<0)return;
  k=k.slice(0,i)+a.replace(`NUM_${N}_LIGHTS`,`NUM_${N}_LIGHT_SHADOWS`)+k.slice(i+a.length,e)+slut+`\n\t/* W_LYS */ for ( int w = NUM_${N}_LIGHT_SHADOWS; w < NUM_${N}_LIGHTS; w ++ ) {\n\t\t${t} = ${t}s[ w ];\n\t\t${f}( ${t}, geometryPosition, directLight );\n\t\tif ( directLight.visible ) ${RE}\n\t}`+k.slice(e+slut.length);}
 C.lights_fragment_begin=k;}
/* Bløde skygger slår 25 gange op i skyggebilledet pr. lampe. Fire opslag med glidende overgang giver næsten samme kant og er meget hurtigere at gøre klar. */
export function lysSkygge(T){const C=T.ShaderChunk,k=C.shadowmap_pars_fragment,i=k.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),e=k.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);if(i<0||e<0)return;
 C.shadowmap_pars_fragment=k.slice(0,i)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 wt = 1.0 / shadowMapSize, wp = shadowCoord.xy * shadowMapSize - 0.5, wf = fract( wp ), wu = ( floor( wp ) + 0.5 ) * wt;
			vec4 wd = vec4( unpackRGBAToDepth( texture2D( shadowMap, wu ) ), unpackRGBAToDepth( texture2D( shadowMap, wu + vec2( wt.x, 0.0 ) ) ), unpackRGBAToDepth( texture2D( shadowMap, wu + vec2( 0.0, wt.y ) ) ), unpackRGBAToDepth( texture2D( shadowMap, wu + wt ) ) );
			wd = step( vec4( shadowCoord.z ), wd );
			shadow = mix( mix( wd.x, wd.y, wf.x ), mix( wd.z, wd.w, wf.x ), wf.y );
		`+k.slice(e);}
