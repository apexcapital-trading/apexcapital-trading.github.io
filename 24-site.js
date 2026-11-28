(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.Lenis&&!reduce){var l=new Lenis({duration:1.1,lerp:.1,smoothWheel:true,rtl:true});function r(t){l.raf(t);requestAnimationFrame(r)}requestAnimationFrame(r);}
if(window.gsap&&!reduce){gsap.registerPlugin(ScrollTrigger);
 var t=gsap.timeline({defaults:{ease:'power3.out'}});
 t.from('.top',{y:-70,opacity:0,duration:.7}).from('.htext .eyebrow',{y:20,opacity:0,duration:.6},'-=.3').from('.ln',{yPercent:60,opacity:0,duration:.9,stagger:.18},'-=.3').from('.htext .lead,.htext .cta',{y:24,opacity:0,duration:.7,stagger:.12},'-=.4').from('.hero-art',{scale:.88,opacity:0,duration:1.1},'-=1.2');
 gsap.to('.hero-art img',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',scrub:true}});
 gsap.utils.toArray('.rv').forEach(function(e,i){gsap.from(e,{y:46,opacity:0,duration:.8,ease:'power3.out',delay:(i%3)*.08,scrollTrigger:{trigger:e,start:'top 90%',once:true}})});
 gsap.utils.toArray('[data-n]').forEach(function(e){var n=+e.dataset.n,o={v:0};gsap.to(o,{v:n,duration:1.6,scrollTrigger:{trigger:e,start:'top 95%',once:true},onUpdate:function(){e.textContent=Math.round(o.v)}})});
}
// animated candlestick canvas (decorative, random, no data)
var c=document.getElementById('bg');if(c&&!reduce){var x=c.getContext('2d'),W,H,cs=[],k=0;
 function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;}size();addEventListener('resize',size);
 var v=H*.5;function add(){var o=v,d=(Math.random()-.5)*H*.09;v=Math.max(H*.2,Math.min(H*.8,v+d));cs.push({o:o,c:v,h:Math.max(o,v)+Math.random()*14,l:Math.min(o,v)-Math.random()*14,a:0})}
 for(var i=0;i<60;i++)add();
 function draw(){x.clearRect(0,0,W,H);var w=14,g=26;k+=.35;if(k>g){k=0;cs.shift();add()}
  for(var i=0;i<cs.length;i++){var s=cs[i],px=W-(cs.length-i)*g+k,up=s.c<s.o;s.a=Math.min(1,s.a+.03);x.globalAlpha=s.a*.55;x.strokeStyle=x.fillStyle=up?'#E8C87E':'#D23E3B';x.beginPath();x.moveTo(px+w/2,s.h);x.lineTo(px+w/2,s.l);x.stroke();x.fillRect(px,Math.min(s.o,s.c),w,Math.max(3,Math.abs(s.c-s.o)))}
  requestAnimationFrame(draw)}draw();}
})();
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.card,.lesson').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
if(!reduce&&window.gsap&&matchMedia('(hover:hover)').matches){document.querySelectorAll('.btn.gold').forEach(function(b){var xs=gsap.quickTo(b,'x',{duration:.4,ease:'power3'}),ys=gsap.quickTo(b,'y',{duration:.4,ease:'power3'});b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();xs((e.clientX-r.left-r.width/2)*.12);ys((e.clientY-r.top-r.height/2)*.2)});b.addEventListener('pointerleave',function(){xs(0);ys(0)})})}})();
