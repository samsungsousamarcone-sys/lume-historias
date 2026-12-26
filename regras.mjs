// Lume 6.6 — "Por trás da história". The collection lives in its own public repository, apart from the app: whoever writes there never
// touches the app, and a mistake there never stops it. Here it is read, checked line by line, and only what is whole goes to the phones.
export const STORIES_URL='https://raw.githubusercontent.com/samsungsousamarcone-sys/lume-historias/main/historias.json';
const MAX=1_500_000,ID=/^[a-z0-9][a-z0-9-]{1,59}$/,KINDS=['filme','canal','serie','tema'];
const text=(x,min,max)=>{if(typeof x!=='string')return '';const t=x.replace(/[\u0000-\u001f\u007f\u2028\u2029]/g,' ').replace(/\s+/g,' ').trim();return t.length>=min&&t.length<=max?t:''};
const list=(x,min,max,each)=>{if(!Array.isArray(x)||x.length>max)return null;const out=x.map(each);return out.length>=min&&out.every(Boolean)?out:null};
const year=x=>Number.isInteger(x)&&x>=1888&&x<=2100;
/* One story, or null: no source, too long, no pages or a strange name, and it does not appear. */
export function story(x){
 if(!x||typeof x!=='object'||!ID.test(x.id||'')||!KINDS.includes(x.tipo))return null;
 const nomes=list(x.nomes,1,12,n=>text(n,2,120)),titulo=text(x.titulo,4,70),chamada=text(x.chamada,8,130),resumo=text(x.resumo,4,70)||titulo;
 const paginas=list(x.paginas,2,6,p=>{const t=text(p?.titulo,3,70),s=text(p?.texto,8,260),c=text(p?.cena,2,24);return t&&s?{cena:c||'estrelas',titulo:t,texto:s}:null});
 const fontes=list(x.fontes,1,6,f=>{const n=text(f?.nome,2,60);let u='';try{const z=new URL(f?.url);if(z.protocol==='https:'&&!z.username)u=z.href}catch{/* no address, no source */}return n&&u.length<=400&&u?{nome:n,url:u}:null});
 const perguntas=x.perguntas===undefined?[]:list(x.perguntas,0,6,q=>text(q,8,130));
 if(!nomes||!titulo||!chamada||!paginas||!fontes||!perguntas)return null;
 const anos=[...(year(x.ano)?[x.ano]:[]),...(Array.isArray(x.anos)?x.anos.filter(year).slice(0,4):[])];if(x.tipo==='filme'&&!anos.length)return null;
 const categorias=x.categorias===undefined?[]:list(x.categorias,0,10,c=>typeof c==='string'&&/^[a-z]{2,16}$/.test(c)?c:'');if(!categorias||x.tipo==='tema'&&!categorias.length)return null;
 /* 6.9: the title a story speaks of, when it belongs to a category: with its year, or a series by its name */
 const about=x.ver&&typeof x.ver==='object'?{nomes:list(x.ver.nomes,1,8,n=>text(n,2,120)),anos:Array.isArray(x.ver.anos)?x.ver.anos.filter(year).slice(0,4):[],serie:x.ver.serie===true}:null,ver=about?.nomes&&(about.anos.length||about.serie)?{nomes:about.nomes,...(about.serie?{serie:true}:{anos:about.anos})}:null;if(x.ver!==undefined&&!ver)return null;
 const canal=text(x.canal,2,80),assunto=text(x.assunto,2,60);
 return {id:x.id,tipo:x.tipo,nomes,titulo,chamada,resumo,cena:text(x.cena,2,24)||paginas[0].cena,paginas,perguntas,fontes,...(anos.length?{anos:[...new Set(anos)]}:{}),...(ver?{ver}:{}),...(canal?{canal}:{}),...(assunto?{assunto}:{}),...(categorias.length?{categorias:[...new Set(categorias)]}:{})}
}
export function collection(raw){
 const j=typeof raw==='string'?JSON.parse(raw):raw;if(!j||j.versao!==1||!Array.isArray(j.historias))throw Error('stories-format');
 const seen=new Set(),historias=[],recusadas=[];for(const x of j.historias.slice(0,2000)){const s=story(x);if(s&&!seen.has(s.id)){seen.add(s.id);historias.push(s)}else recusadas.push(String(x?.id||'sem id').slice(0,60))}
 return {versao:1,em:/^\d{4}-\d{2}-\d{2}$/.test(j.em)?j.em:'',historias,recusadas}
}
export async function readStories(request,url=STORIES_URL){
 const r=await request(url,{signal:AbortSignal.timeout(6000),redirect:'error',headers:{Accept:'text/plain'}});if(!r.ok)throw Error('stories-'+r.status);
 const t=await r.text();if(t.length>MAX)throw Error('stories-size');return collection(t)
}
export const fold=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
/* What still has no story: the most watched of each channel. Only public titles of YouTube, nothing of anybody. */
export function wanted(titles,stories){
 const has=new Set(),names=[];for(const s of stories){if(s.tipo==='tema')continue;if(s.tipo==='canal')for(const n of s.nomes)has.add(fold(n));else for(const n of s.nomes)names.push(' '+fold(n)+' ')}
 const canais=[];for(const {canal,itens} of titles){const left=itens.filter(m=>!names.some(n=>(' '+fold(m.t)+' '+fold(m.orig)+' ').includes(n)));canais.push({canal,historiaDoCanal:has.has(fold(canal)),titulos:left.slice(0,6).map(m=>m.t+(m.ano?' ('+m.ano+')':''))})}
 return canais
}
