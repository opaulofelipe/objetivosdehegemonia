'use strict';
// As condições são as do baralho aprovado, não classificações históricas exatas.
const objectives = [
 [1,'União Soviética (URSS)','USSR','#823f42',[['Governo','Comunista'],['Economia','Estatal'],['Forças armadas','Potência militar']]],
 [2,'Estados Unidos','🇺🇸','#3b5179',[['Economia','Estado mínimo'],['Forças armadas','Potência militar'],['Saúde','Privada']]],
 [3,'Alemanha Nazista','🇩🇪','#63534b',[['Governo','Fascista'],['Forças armadas','Potência militar'],['Saúde','Mista']]],
 [4,'Itália Fascista','🇮🇹','#53634e',[['Governo','Fascista'],['Economia','Mista'],['Educação','Estatal']]],
 [5,'China','🇨🇳','#813d40',[['Governo','Comunista'],['Economia','Mista'],['Religião','Estado ateu']]],
 [6,'Cuba (1976–1992)','🇨🇺','#435f79',[['Governo','Comunista'],['Religião','Estado ateu'],['Saúde','Pública']]],
 [7,'Albânia Socialista','🇦🇱','#75434c',[['Economia','Estatal'],['Religião','Estado ateu'],['Forças armadas','Moderadas']]],
 [8,'Irã','🇮🇷','#416b59',[['Religião','Teocracia'],['Economia','Estatal'],['Saúde','Mista']]],
 [9,'Espanha Franquista','🇪🇸','#886337',[['Governo','Fascista'],['Religião','Teocracia'],['Forças armadas','Moderadas']]],
 [10,'Emirados Árabes Unidos','🇦🇪','#406b60',[['Governo','Capitalista'],['Religião','Teocracia'],['Educação','Privada']]],
 [11,'França','🇫🇷','#4d6086',[['Governo','Capitalista'],['Educação','Estatal'],['Saúde','Pública']]],
 [12,'Chile de Pinochet','🇨🇱','#6c4e65',[['Economia','Estado mínimo'],['Educação','Privada'],['Saúde','Privada']]],
 [13,'Costa Rica','🇨🇷','#426d70',[['Forças armadas','Inexistentes'],['Educação','Mista'],['Saúde','Pública']]],
 [14,'Islândia','🇮🇸','#45677e',[['Religião','Estado laico'],['Forças armadas','Inexistentes'],['Educação','Estatal']]],
 [15,'Panamá','🇵🇦','#5a6686',[['Economia','Estado mínimo'],['Forças armadas','Inexistentes'],['Educação','Mista']]],
 [16,'Coreia do Sul','🇰🇷','#655f80',[['Religião','Estado laico'],['Educação','Privada'],['Saúde','Privada']]]
].map(([id,country,flag,color,conditions])=>({id,country,flag,color,conditions}));
const icons={Governo:'<path d="M3 9h18L12 3 3 9Zm2 11h14M7 10v7m5-7v7m5-7v7M3 22h18"/>',Economia:'<circle cx="12" cy="12" r="9"/><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12"/>',Religião:'<path d="M12 3v18M7 8h10"/><circle cx="12" cy="12" r="9"/>','Forças armadas':'<path d="M12 3 4 6v6c0 4 4 7 8 9 4-2 8-5 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/>',Educação:'<path d="M2 5h6a4 4 0 0 1 4 4v12a5 5 0 0 0-5-4H2V5Zm20 0h-6a4 4 0 0 0-4 4v12a5 5 0 0 1 5-4h5V5Z"/>',Saúde:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>'};
const sovietFlag='<svg viewBox="0 0 60 36" role="img" aria-label="Bandeira soviética estilizada"><rect width="60" height="36" fill="#b51e2e"/><text x="7" y="11" fill="#f5d253" font-size="9">★</text><text x="5" y="24" fill="#f5d253" font-size="17">☭</text></svg>';
const $=id=>document.getElementById(id);const key='luta-classes-objetivos-v1';const ids=objectives.map(o=>o.id);let busy=false;let storageOK=true;
const initial=()=>({drawn:[],current:null,hidden:false});
function load(){try{const s=JSON.parse(localStorage.getItem(key));if(s&&Array.isArray(s.drawn)&&new Set(s.drawn).size===s.drawn.length&&s.drawn.every(id=>ids.includes(id))&&typeof s.hidden==='boolean'&&(s.drawn.length?s.current===s.drawn.at(-1):s.current===null))return s;}catch(e){storageOK=false;}return initial();}
let state=load();
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}}
function back(title){$('stage').innerHTML=`<div class="card-back"><span class="seal" aria-hidden="true">✦</span><small>Luta de Classes</small><strong>${title}</strong><small>Objetivo confidencial</small></div>`;}
function reveal(card){$('stage').innerHTML=`<article class="objective" aria-label="Objetivo secreto" style="--card-color:${card.color}"><div class="card-head"><p class="eyebrow">Objetivo secreto</p><span class="serial">Nº ${String(card.id).padStart(2,'0')}</span></div><div class="country"><span class="flag">${card.flag==='USSR'?sovietFlag:card.flag}</span><h3>${card.country}</h3></div><div class="conditions">${card.conditions.map(([label,value])=>`<div class="condition"><span class="condition-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[label]}</svg></span><div><span class="condition-label">${label}</span><span class="condition-value">${value}</span></div></div>`).join('')}</div><p class="card-foot">Cumpra as três condições simultaneamente.</p></article>`;}
function render(){const n=state.drawn.length;const visible=state.current!==null&&!state.hidden;$('remaining').textContent=ids.length-n;$('drawn').textContent=n;$('progressFill').style.width=`${100*n/ids.length}%`;document.querySelector('.progress').setAttribute('aria-valuenow',n);$('draw').hidden=visible;$('draw').disabled=busy||n===ids.length;$('hide').hidden=!visible;$('reset').disabled=busy;if(visible){reveal(objectives.find(o=>o.id===state.current));$('status').textContent='Memorize seu objetivo antes de ocultar a carta.';}else{back(n===ids.length?'Baralho encerrado':state.hidden?'Carta ocultada':'Baralho pronto');$('status').textContent=n===ids.length?'Todas as cartas foram sorteadas. Reinicie para uma nova partida.':state.hidden?'Passe o dispositivo ao próximo jogador.':'Clique para revelar seu objetivo secreto.';}if(!storageOK)$('status').textContent+=' O navegador não está salvando o progresso.';}
function draw(){if(busy||state.drawn.length===ids.length||(state.current!==null&&!state.hidden))return;busy=true;$('draw').disabled=true;$('reset').disabled=true;$('status').textContent='Sorteando objetivo…';$('stage').querySelector('.card-back')?.classList.add('shuffling');const remaining=ids.filter(id=>!state.drawn.includes(id));const chosen=remaining[Math.floor(Math.random()*remaining.length)];setTimeout(()=>{state.drawn.push(chosen);state.current=chosen;state.hidden=false;save();busy=false;render();$('hide').focus();},matchMedia('(prefers-reduced-motion: reduce)').matches?0:1200);}
$('draw').addEventListener('click',draw);$('hide').addEventListener('click',()=>{if(busy||state.current===null)return;state.hidden=true;save();render();if(!$('draw').disabled)$('draw').focus();});$('reset').addEventListener('click',()=>{if(busy||!confirm('Reiniciar o baralho? Todos os sorteios desta partida serão apagados.'))return;state=initial();save();render();});render();
