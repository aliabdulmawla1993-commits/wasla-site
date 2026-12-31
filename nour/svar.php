<?php
// Tager imod bedømmelser, ønsker og gennemlæsninger. Gemmes uden for det offentlige område. Ingen IP-adresser i svarene, og kun de navne, folk selv skriver.
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store');
function ud($k,$o){http_response_code($k);echo json_encode($o);exit;}
// gennemlæsninger, der er over et år gamle, slettes, hver gang der kommer et nyt svar. Alle andre linjer bliver stående, som de er
function ryd($f,$foer){ $h=@fopen($f,'r+'); if(!$h||!flock($h,LOCK_EX)) return; $ud=''; $n=0;
 while(($l=fgets($h))!==false){ $j=json_decode($l,true); $t=is_array($j)&&($j['type']??'')==='gennemlaesning'&&is_string($j['tid']??null)?strtotime($j['tid']):false; if($t!==false&&$t<$foer){$n++;continue;} $ud.=$l; }
 if($n){ rewind($h); if(fwrite($h,$ud)===strlen($ud)){ fflush($h); ftruncate($h,strlen($ud)); } } flock($h,LOCK_UN); fclose($h); }
if(($_SERVER['REQUEST_METHOD']??'')!=='POST') ud(405,['ok'=>false]);
$o=$_SERVER['HTTP_ORIGIN']??''; if($o!==''&&!in_array(parse_url($o,PHP_URL_HOST),['mitnour.com','www.mitnour.com'],true)) ud(403,['ok'=>false]);
$raa=file_get_contents('php://input',false,null,0,120000); $d=json_decode($raa,true);
if(!is_array($d)) ud(400,['ok'=>false]);
$gl=($d['k']??'')==='gennemlaesning'; if(!$gl&&strlen($raa)>9000) ud(413,['ok'=>false]);
if(($d['website']??'')!=='') ud(200,['ok'=>true]); // robotfælde
$s=$d['s']??0; $s=is_int($s)?$s:0; $t=is_string($d['t']??null)?$d['t']:''; $l=$d['l']??'da';
if(!mb_check_encoding($t,'UTF-8')) ud(400,['ok'=>false]);
$t=trim(preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u','',$t)); $t=mb_substr($t,0,1500);
// fra siden /gennemlaes/: hvilke tekster en imam, lærer eller modersmålstalende har læst, og hvad der skal rettes. Navnet er frivilligt
$mere=[]; if($gl){
 $r=function($x,$n){return is_string($x)&&mb_check_encoding($x,'UTF-8')?mb_substr(trim(preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u','',$x)),0,$n):'';};
 $id=function($x){return is_string($x)&&preg_match('/^[a-z0-9-]{1,40}$/D',$x)===1;};
 $ok=[]; foreach(array_slice(is_array($d['ok']??null)?$d['ok']:[],0,300) as $x) if($id($x)) $ok[]=$x;
 $ret=[]; foreach(array_slice(is_array($d['ret']??null)?$d['ret']:[],0,60) as $x){ if(!is_array($x)||!$id($x['i']??null)) continue; $n=$x['n']??''; $y=$r($x['r']??'',1000);
  if($y===''||!is_string($n)||!preg_match('/^[a-z]?\d{0,2}$/D',$n)) continue; $ret[]=['i'=>$x['i'],'n'=>$n,'u'=>$r($x['u']??'',160),'r'=>$y]; }
 if(!$ok&&!$ret) ud(400,['ok'=>false]);
 $navn=$r($d['navn']??'',80); $mere=['ser'=>($d['ser']??'')==='sprog'?'sprog':'indhold','navn'=>$navn,'rolle'=>$r($d['rolle']??'',80),'vis'=>$navn!==''&&($d['vis']??false)===true,'ok'=>$ok,'ret'=>$ret];
 $t='Gennemlæsning: '.count($ok).' læst, '.count($ret).' rettelser'; }
if($s<0||$s>5||($s===0&&mb_strlen($t)<3)) ud(400,['ok'=>false]);
$k=$d['k']??''; if(!$gl&&!in_array($k,['ros','forbedring','kritik','fejl','oenske','andet'],true)) $k='andet';
$hv=$d['h']??''; if(!in_array($hv,['alt','historier','koran','duaer','hadith','arabisk','quiz','bon','islam','foraeldre','lyd','sprog'],true)) $hv='alt';
if(!in_array($l,['da','en','ar','ur','fa','ku','tr'],true)) $l='da';
$m=getenv('NOUR_DATA')?:dirname($_SERVER['DOCUMENT_ROOT']).'/nour-data';
if(!is_dir($m)&&!@mkdir($m,0700,true)) ud(500,['ok'=>false]);
// højst 20 svar pr. dag pr. forbindelse: kun et tilfældigt saltet aftryk, som slettes næste dag
$dag=date('Y-m-d'); $gf="$m/graense.json"; $h=fopen($gf,'c+'); if(!$h||!flock($h,LOCK_EX)) ud(500,['ok'=>false]);
$g=json_decode(stream_get_contents($h),true); if(!is_array($g)||($g['dag']??'')!==$dag) $g=['dag'=>$dag,'salt'=>bin2hex(random_bytes(16)),'n'=>[],'alt'=>0];
$a=substr(hash('sha256',$g['salt'].($_SERVER['REMOTE_ADDR']??'')),0,16); $n=$g['n'][$a]??0;
if($n>=20||$g['alt']>=2000){flock($h,LOCK_UN);ud(429,['ok'=>false]);}
$g['n'][$a]=$n+1; $g['alt']++; ftruncate($h,0); rewind($h); fwrite($h,json_encode($g)); fflush($h); flock($h,LOCK_UN); fclose($h);
$r=file_put_contents("$m/svar.jsonl",json_encode(['tid'=>date('c'),'stjerner'=>$s,'sprog'=>$l,'type'=>$k,'hvor'=>$hv,'tekst'=>$t]+$mere,JSON_UNESCAPED_UNICODE)."\n",FILE_APPEND|LOCK_EX);
if($r) ryd("$m/svar.jsonl",time()-365*86400);
ud($r?200:500,['ok'=>(bool)$r]);
