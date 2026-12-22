const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], nf=n=>n.toLocaleString('fr-FR');
const DAYS=[['lun.',4100],['mar.',5200],['mer.',4800],['jeu.',6900],['ven.',7400],['sam.',9600],['dim.',10200]];
const ACC=[{n:'Lui ou Elle',p:'TikTok',v:27400,d:58,s:'+212 abonnés',top:'Moitié-moitié',i:1,k:'Garder : les disputes d’argent font deux fois plus de vues que le reste.'},
{n:'Lui ou Elle',p:'YouTube',v:9600,d:21,s:'+64 abonnés',top:'PS5 ou Rome',i:2,k:'Garder : progresse chaque semaine.'},
{n:'Astuces Malin',p:'TikTok',v:7900,d:-12,s:'+23 abonnés',top:'Le voyant rouge',i:3,k:'Changer : les gens partent avant 3 secondes. Accroches à refaire.'},
{n:'Astuces Malin',p:'YouTube',v:3300,d:4,s:'+11 abonnés',top:'Le voyant rouge',i:5,k:'Attendre : encore trop peu de vidéos pour juger.'}];
const dl=d=>(d>0?'▲ +':'▼ −')+Math.abs(d)+' %';
$$('[data-bars]').forEach(e=>{const m=Math.max(...DAYS.map(d=>d[1]));e.classList.add('bars');
 e.innerHTML=DAYS.map((d,i)=>`<button aria-label="${d[0]} ${nf(d[1])} vues"><b>${i==6?nf(d[1]):''}</b><i style="height:${d[1]/m*100}px"></i><span>${d[0]}</span></button>`).join('');
 const show=x=>$$('button',e).forEach((b,i)=>b.firstChild.textContent=b==x?nf(DAYS[i][1]):'');
 $$('button',e).forEach(b=>{b.onclick=b.onmouseenter=b.onfocus=()=>show(b)});e.onmouseleave=()=>show(e.lastChild)});
$$('[data-acc]').forEach(e=>e.innerHTML=ACC.map((a,i)=>`<button class="acc" data-i="${i}"><img src="v${a.i}.jpg" alt=""><span class="nm"><b>${a.n}</b><small>${a.p}</small></span><span class="vw"><b>${nf(a.v)}</b><small class="${a.d<0?'dn':'up'}">${dl(a.d)}</small></span><span class="ln"><i style="width:${a.v/274}%"></i></span></button>`).join(''));
document.body.insertAdjacentHTML('beforeend','<dialog id="sh"></dialog>');const D=$('#sh');
document.addEventListener('click',e=>{const a=e.target.closest('.acc');if(a){const x=ACC[a.dataset.i];
 D.innerHTML=`<h2>${x.n} <small>${x.p}</small></h2><div class="big">${nf(x.v)} vues <small class="${x.d<0?'dn':'up'}">${dl(x.d)}</small></div><p>${x.s} cette semaine</p><div class="row"><img src="v${x.i}.jpg" alt=""><p>Meilleure vidéo<br><b>${x.top}</b></p></div><p class="ia"><b>Avis de l’IA</b><br>${x.k}</p><fieldset><legend>Publication</legend><label><input type="radio" name="m" checked> L’IA publie seule</label><label><input type="radio" name="m"> Je valide avant</label></fieldset><button class="cta" data-close>Fermer</button>`;D.showModal()}
 if(e.target.matches('[data-close]')||e.target===D)D.close();
 const o=e.target.closest('[data-ok]');if(o){o.textContent=o.dataset.ok;o.disabled=true}});
