// node conferir.mjs — recusa a coleção se algo estiver fora das regras do app, e mostra quantas histórias há em cada lugar.
import fs from 'node:fs';import {collection} from './regras.mjs';
const raw=fs.readFileSync('historias.json','utf8'),j=JSON.parse(raw),c=collection(raw),cenas=new Set(JSON.parse(fs.readFileSync('cenas.json','utf8'))),erros=[];
export const LUGARES=['acao','aventura','comedia','romance','drama','terror','suspense','lgbt','doramas','webseries','ficcao','animacao','familia','nacional','documentario','faroeste','guerra','musical','premiados','classicos','fantasia','natal','catastrofes','crimes','marciais','independente','inspiradores','ia','filmes','series','curtas','desenhos','animes','shows'];
const FORMAS=['filmes','series','curtas','desenhos','animes','documentarios','shows'];
if(c.recusadas.length)erros.push('recusadas: '+c.recusadas.join(', '));if(!/^\d{4}-\d{2}-\d{2}/.test(j.em||''))erros.push('data em "em"');
const titulos=new Set();for(const s of c.historias){for(const k of [s.cena,...s.paginas.map(p=>p.cena)])if(!cenas.has(k))erros.push(s.id+': cena '+k);if(!s.categorias?.length||!s.categorias.some(x=>FORMAS.includes(x)))erros.push(s.id+': falta formato');for(const k of s.categorias||[])if(!LUGARES.includes(k)&&k!=='documentarios')erros.push(s.id+': categoria '+k);const t=s.titulo.toLowerCase();if(titulos.has(t))erros.push(s.id+': título repetido');titulos.add(t)}
const n=Object.fromEntries(LUGARES.map(k=>[k,c.historias.filter(s=>s.categorias?.includes(k)).length]));console.log(c.historias.length+' histórias');console.log(Object.entries(n).sort((a,b)=>a[1]-b[1]).map(([k,v])=>k+' '+v).join(', '));
if(erros.length){console.error('ERROS:\n'+erros.join('\n'));process.exit(1)}console.log('Tudo certo');
