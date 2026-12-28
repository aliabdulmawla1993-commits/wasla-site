# iPhone giver kun lov til at holde skærmen tændt i selve trykket. python3 laas.py <checkout>
import sys
p=sys.argv[1]+'/nour/index.html';s=open(p,encoding='utf8').read()
def ret(a,b):
    global s
    if s.count(a)!=1:sys.exit(f'{s.count(a)} steder for: {a[:100]}')
    s=s.replace(a,b)
ret("""if(laas||spoerg||document.hidden||Date.now()<tidligst)return;spoerg=true;
  W.request('screen').then(l=>{if(Date.now()>=til){l.release().catch(()=>{});return}laas=l;l.addEventListener('release',()=>{if(laas===l)laas=null})}).catch(()=>{tidligst=Date.now()+5e3}).then(()=>{spoerg=false})};""",
"""if(laas||spoerg||document.hidden||Date.now()<tidligst)return;bed()},
  bed=()=>{spoerg=true;W.request('screen').then(l=>{if(laas||Date.now()>=til){l.release().catch(()=>{});return}laas=l;l.addEventListener('release',()=>{if(laas===l)laas=null})}).catch(()=>{tidligst=Date.now()+5e3}).then(()=>{spoerg=false})};""")
ret("""igen(){tidligst=0;if(ur)tjek()},get paa(){return !!laas}}})();""",
"""igen(){tidligst=0;if(ur)tjek()},
  /* iPhone giver kun lov lige efter et tryk, og historien kan være længere om at begynde. Derfor spørges der i selve trykket. Har den sagt ja én gang, gælder det, til siden lukkes */
  tryk(){if(!W||document.hidden)return;til=Math.max(til,Date.now()+12e3);if(!ur)ur=setInterval(tjek,4e3);if(!laas)bed()},get paa(){return !!laas}}})();
addEventListener('click',()=>VAAGEN.tryk(),{capture:true,passive:true});""")
open(p,'w',encoding='utf8').write(s);print('ok')
