<?php
// Alle filer til én historie i ét svar, så telefonen ikke skal hente dem enkeltvis. Webhotellet siger stop, når én forbindelse henter mange filer på kort tid.
// ?h=nuh&l=da&d=film giver oplæsningen, d=alt også quiz, ord og billeder. Svaret er en linje med [sti, længde] og derefter filerne i samme rækkefølge.
$h=$_GET['h']??''; $l=$_GET['l']??'da'; $alt=($_GET['d']??'')==='alt';
if(!is_string($h)||!is_string($l)||!preg_match('/^[a-z]{2,20}(-[a-z]{2,20}){0,3}$/D',$h)||!in_array($l,['da','en','ar','ur','fa','tr'],true)){http_response_code(404);exit;}
$r=dirname(__DIR__).'/cases/nour-lyd/'; $had=$h==='hadith';
$m=$had?'/^(hadith-\d+-(da|ar)|laer-hadith-\d+-[a-z](-\d)?)\.mp3$/D':'/^(historie-'.$h.'-\d+(x\d+)?'.($alt?'|laer-'.$h.'-[a-z](-\d)?':'').')\.mp3$/D';
$F=[];
// det valgte sprog først, og dansk dér, hvor sproget mangler et klip
foreach($l==='da'?['']:[$l.'/',''] as $map) foreach(scandir($r.$map)?:[] as $f) if(preg_match($m,$f)&&!isset($F[$f])) $F[$f]=['/cases/nour-lyd/'.$map.$f,$r.$map.$f];
if($alt) foreach(scandir(__DIR__.'/ill')?:[] as $f) if(preg_match('/^'.$h.($had?'-\d+':'').'-\d+\.webp$/D',$f)) $F[$f]=['/nour/ill/'.$f,__DIR__.'/ill/'.$f];
if(!$F){http_response_code(404);exit;}
$L=[]; foreach($F as $x) $L[]=[$x[0],filesize($x[1])];
$j=json_encode($L,JSON_UNESCAPED_SLASHES)."\n";
@ini_set('zlib.output_compression','0'); while(ob_get_level()) ob_end_clean();
header('Content-Type: application/octet-stream'); header('Content-Length: '.(strlen($j)+array_sum(array_column($L,1))));
header('Cache-Control: public, max-age='.($alt?3600:31536000)); header('X-Content-Type-Options: nosniff'); header('X-Robots-Tag: noindex');
if(($_SERVER['REQUEST_METHOD']??'')==='HEAD') exit;
echo $j; foreach($F as $x) readfile($x[1]);
// og så ryddes der op i gamle gennemlæsninger, højst én gang i døgnet
@flush(); require __DIR__.'/ryd.php'; rydDagligt(getenv('NOUR_DATA')?:dirname($_SERVER['DOCUMENT_ROOT']).'/nour-data');
