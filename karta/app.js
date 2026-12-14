(function(){
var d=document,doc=d.getElementById('doc');
function fit(){var w=Math.min(d.documentElement.clientWidth,560);doc.style.zoom=w/1080;}
fit();addEventListener('resize',fit);
window.track=window.track||function(ev,data){try{if(window.ym&&window.YM_ID)ym(window.YM_ID,'reachGoal',ev,data);if(window.gtag)gtag('event',ev,data||{});}catch(e){}};
d.addEventListener('click',function(e){var a=e.target.closest('[data-ev]');if(a)track(a.getAttribute('data-ev'));});
// self-check
var boxes=d.querySelectorAll('.scb'),res=d.getElementById('sc-res'),n=d.getElementById('sc-n'),t=d.getElementById('sc-t');
function upd(){var c=0;boxes.forEach(function(b){if(b.checked)c++;});n.textContent=c;
 if(c>=2){res.classList.add('hit');t.innerHTML='<b>'+c+' из 6.</b> Это частый признак того, что организм уже компенсирует нагрузку, хотя показатели ещё держатся «в норме». Именно это разбираем на чекапе.';}
 else{res.classList.remove('hit');t.innerHTML=c===1?'Один пункт. Отметьте всё, что относится к вам.':'Отметьте пункты выше - покажу, что это значит.';}
 track('selfcheck',{count:c});}
boxes.forEach(function(b){b.addEventListener('change',upd);});
// deadline: 31 Dec 2026 23:59 Astana (UTC+5)
var end=Date.UTC(2026,11,31,18,59,59),left=Math.ceil((end-Date.now())/864e5),dy=d.getElementById('days'),bar=d.getElementById('bar');
function pl(k){var a=k%10,b=k%100;return (a===1&&b!==11)?'день':(a>=2&&a<=4&&(b<12||b>14))?'дня':'дней';}
if(left>0){if(dy)dy.textContent=left===1?'Последний день':'Осталось '+left+' '+pl(left);var bl=d.getElementById('bar-l2');if(bl)bl.insertAdjacentText('beforeend',left===1?' · последний день':' · ещё '+left+' '+pl(left));}
else{if(bar)bar.remove();bar=null;if(dy)dy.textContent='Срок новогодней цены истёк 31 декабря';}
// reveal + sticky bar
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.25});
 d.querySelectorAll('.rv,.strike').forEach(function(el){io.observe(el);});
 var vis=new Set(),cover=d.getElementById('top'),past=false;
 function sync(){if(bar)bar.classList.toggle('on',past&&vis.size===0);}
 var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target===cover){past=!e.isIntersecting;}else if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target);});sync();},{threshold:.2});
 io2.observe(cover);d.querySelectorAll('.cta').forEach(function(el){io2.observe(el);});
 var seen={};var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen[e.target.id]){seen[e.target.id]=1;track('view_'+e.target.id);}});},{threshold:.15});
 d.querySelectorAll('section[id]').forEach(function(el){io3.observe(el);});
}else{d.querySelectorAll('.rv,.strike').forEach(function(el){el.classList.add('in');});if(bar)bar.classList.add('on');}
d.querySelectorAll('details.acc').forEach(function(el){el.addEventListener('toggle',function(){if(el.open)track('open_'+el.id);});});
})();