(function(){
var d=document,doc=d.getElementById('doc');
var lastW=0,zoomOK=!('CSS' in window)||CSS.supports('zoom','1');
function fit(){var w=Math.min(d.documentElement.clientWidth,560);if(w===lastW)return;lastW=w;var z=w/1080;
 if(zoomOK){doc.style.zoom=z;}else{doc.style.transform='scale('+z+')';doc.style.transformOrigin='top center';d.body.style.height=(doc.offsetHeight*z+84)+'px';}
 doc.style.setProperty('--vh',Math.round(window.innerHeight/z)+'px');}
fit();addEventListener('resize',fit);
window.track=window.track||function(ev,data){try{if(window.ym&&window.YM_ID)ym(window.YM_ID,'reachGoal',ev,data);if(window.gtag)gtag('event',ev,data||{});}catch(e){}};
d.addEventListener('click',function(e){var a=e.target.closest('[data-ev]');if(a)track(a.getAttribute('data-ev'));});
// self-check
var boxes=d.querySelectorAll('.scb'),res=d.getElementById('sc-res'),n=d.getElementById('sc-n'),t=d.getElementById('sc-t');
function upd(){var c=0;boxes.forEach(function(b){if(b.checked)c++;});n.textContent=c;
 if(c>=4){res.classList.add('hit');t.innerHTML='<b>'+c+' из 6 - это много.</b> Такое сочетание часто говорит о том, что организм давно компенсирует нагрузку, хотя показатели ещё держатся «в норме». Это разбираем на чекапе.';}
 else if(c>=2){res.classList.add('hit');t.innerHTML='<b>'+c+' из 6.</b> Это частый признак того, что организм уже компенсирует нагрузку, хотя показатели ещё держатся «в норме». Именно это разбираем на чекапе.';}
 else{res.classList.remove('hit');t.innerHTML=c===1?'<b>1 из 6.</b> Если этот пункт держится месяцами, его стоит разобрать. Отметьте остальные, если они тоже про вас.':'Отметьте пункты выше - покажу, что это значит.';}
 track('selfcheck',{count:c});}
boxes.forEach(function(b){b.addEventListener('change',upd);});
// deadline: 31 Dec 2026 23:59 Astana (UTC+5)
var end=Date.UTC(2026,11,31,18,59,59),left=Math.ceil((end-Date.now())/864e5),dy=d.getElementById('days'),bar=d.getElementById('bar');
function pl(k){var a=k%10,b=k%100;return (a===1&&b!==11)?'день':(a>=2&&a<=4&&(b<12||b>14))?'дня':'дней';}
if(left>0){if(dy)dy.textContent=left===1?'Последний день':'Осталось '+left+' '+pl(left);var bl=d.getElementById('bar-l2');if(bl){var sp=d.createElement('span');sp.className='dl';sp.textContent=left===1?' · последний день':' · ещё '+left+' '+pl(left);bl.appendChild(sp);}}
else{if(bar)bar.remove();bar=null;if(dy)dy.textContent='Срок новогодней цены истёк 31 декабря';}
// reveal + sticky bar
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.25});
 d.querySelectorAll('.rv,.strike,.offerpg').forEach(function(el){io.observe(el);});
 var seen={};var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen[e.target.id]){seen[e.target.id]=1;track('view_'+e.target.id);}});},{threshold:.15});
 d.querySelectorAll('section[id]').forEach(function(el){io3.observe(el);});
}else{d.querySelectorAll('.rv,.strike').forEach(function(el){el.classList.add('in');});}
// sticky bar: after the first screen, hidden while a big button is on screen
var ctas=d.querySelectorAll('.cta'),tick=false;
function sync(){tick=false;if(!bar)return;var vh=window.innerHeight,on=window.pageYOffset>vh*0.7;
 if(on){for(var i=0;i<ctas.length;i++){var r=ctas[i].getBoundingClientRect();if(r.bottom>0&&r.top<vh){on=false;break;}}}
 bar.classList.toggle('on',on);}
addEventListener('scroll',function(){if(!tick){tick=true;(window.requestAnimationFrame||setTimeout)(sync);}},{passive:true});sync();
})();