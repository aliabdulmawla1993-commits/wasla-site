<?php
// gennemlæsninger, der er over et år gamle, slettes af sig selv: ved hvert nyt svar og ellers én gang i døgnet, når nogen hører en historie (pakke.php). Alle andre linjer bliver stående, som de er
function ryd($f,$foer){ $h=@fopen($f,'r+'); if(!$h||!flock($h,LOCK_EX)) return; $ud=''; $n=0;
 while(($l=fgets($h))!==false){ $j=json_decode($l,true); $t=is_array($j)&&($j['type']??'')==='gennemlaesning'&&is_string($j['tid']??null)?strtotime($j['tid']):false; if($t!==false&&$t<$foer){$n++;continue;} $ud.=$l; }
 if($n){ rewind($h); if(fwrite($h,$ud)===strlen($ud)){ fflush($h); ftruncate($h,strlen($ud)); } } flock($h,LOCK_UN); fclose($h); }
function rydDagligt($m){ $v="$m/ryddet.txt"; if(!is_dir($m)||@filemtime($v)>time()-86400) return; @touch($v); ryd("$m/svar.jsonl",time()-365*86400); }
if(realpath($_SERVER['SCRIPT_FILENAME']??'')===__FILE__){http_response_code(404);exit;}
