/* Fælles bygningsvælger til Mågekaj (byggeri-3d) og de andre bygninger (byggeri-fil). De to sider skal føles som én. */
const N={da:{taarn:'Boligtårne',hotel:'Hotel',bolig:'Lejligheder',hus:'Parcelhus',kontor:'Kontor',skole:'Skole',hospital:'Hospital',nyt:'Byg fra bunden',fil:'Åbn eget projekt'},
en:{taarn:'Residential towers',hotel:'Hotel',bolig:'Apartments',hus:'House',kontor:'Office',skole:'School',hospital:'Hospital',nyt:'Build from scratch',fil:'Open your own project'},
ar:{taarn:'أبراج سكنية',hotel:'فندق',bolig:'شقق',hus:'منزل',kontor:'مكاتب',skole:'مدرسة',hospital:'مستشفى',nyt:'ابنِ من الصفر',fil:'افتح مشروعك'}};
export function bygninger(s,l,v){s.replaceChildren(...Object.entries(N[l]).map(([k,n])=>new Option(n,k)));s.value=v;s.dataset.nu=v;}
export function skift(s,f){s.addEventListener('change',()=>f(s.value));addEventListener('pageshow',e=>{if(e.persisted)s.value=s.dataset.nu;});}
