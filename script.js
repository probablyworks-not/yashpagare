// Normalize old homepage URLs without reloading or losing their destination.
const initialAnchor=['#main','#products'].includes(location.hash)?location.hash:'';
function cleanHomeAddress(){
 if(location.protocol==='file:')return;
 const cleanPath=location.pathname.replace(/index\.html$/,'');
 if(cleanPath!==location.pathname||['#main','#products','#top'].includes(location.hash)){
  history.replaceState(history.state,'',cleanPath+location.search);
 }
}
cleanHomeAddress();
// GSAP from the local design library. Vendor license retained in gsap.min.js.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const opening=document.querySelector('.opening');
const introSpace=document.querySelector('.intro-space');
const flower=document.querySelector('.sunflower svg');
const shapes=[...flower.querySelectorAll('path,circle')];
let paused=reduced.matches,visible=true;
const drawing=gsap.timeline({repeat:-1,repeatDelay:.5,paused:true});
drawing.set(flower,{opacity:1},0);
let time=0;
shapes.forEach(shape=>{
 const length=shape.getTotalLength();
 const duration=Math.max(.16,Math.min(.6,length/100));
 drawing.set(shape,{strokeDasharray:length+' '+length,strokeDashoffset:length,opacity:0},0);
 drawing.to(shape,{strokeDashoffset:0,opacity:1,duration,ease:'none'},time);
 time+=duration*.8;
});
const palette=['--flower-red','--flower-blue','--flower-purple','--flower-orange'];
let colorIndex=0;
drawing.call(()=>{const color=getComputedStyle(document.documentElement).getPropertyValue(palette[colorIndex++%palette.length]).trim();gsap.to(flower,{color,duration:.6,ease:'sine.inOut'});});
drawing.to(flower,{opacity:1,duration:2}).to(flower,{opacity:0,duration:.25,ease:'sine.inOut'});
drawing.timeScale(.65);
function sync(){drawing.paused(paused||!visible||document.hidden);}
function rest(){drawing.pause();gsap.set(flower,{opacity:1});gsap.set(shapes,{strokeDashoffset:0,opacity:1});}
reduced.addEventListener('change',event=>{paused=event.matches;if(paused)rest();else{drawing.restart();sync();}});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)rest();else if(!paused)drawing.restart();sync();},{threshold:.01}).observe(opening);
document.addEventListener('visibilitychange',sync);
document.querySelectorAll('a[href="#main"]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 const main=document.querySelector('#main');
 main.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
 main.focus({preventScroll:true});
 cleanHomeAddress();
}));
if(paused)rest();else drawing.play();
gsap.registerPlugin(ScrollTrigger);
const heading=document.querySelector('.enter');
const headingSlot=document.querySelector('.heading-slot');
function dock(progress){const settled=progress>=.9999;if(settled&&!opening.classList.contains('docked')){headingSlot.append(opening);opening.classList.add('docked');}else if(!settled&&opening.classList.contains('docked')){introSpace.before(opening);opening.classList.remove('docked');}}
let coverTween;
function layoutHeading(){
 coverTween?.scrollTrigger?.kill();coverTween?.kill();
 const headerHeight=opening.offsetHeight;
 const end=Math.max(1,innerHeight);
 dock(0);gsap.set(heading,{clearProps:'transform'});gsap.set(opening,{clearProps:'transform'});
 const box=heading.getBoundingClientRect();
 const x=innerWidth/2-box.left-box.width/2;
 const y=innerHeight/2-(box.top+scrollY)-box.height/2;
 if(reduced.matches){gsap.set(opening,{y:end});gsap.set(heading,{x:0,y:0,scale:1});dock(1);opening.style.setProperty('--header-paper',1);return;}
 coverTween=gsap.timeline({scrollTrigger:{trigger:document.body,start:'top top',end:()=>'+='+end,scrub:true,invalidateOnRefresh:true,onUpdate:self=>dock(self.progress)}})
 .fromTo(opening,{y},{y:end,ease:'none'},0)
 .fromTo(heading,{x,scale:1},{x,scale:1,ease:'none'},0);
}
document.fonts.ready.then(()=>{layoutHeading();ScrollTrigger.refresh();if(initialAnchor)document.querySelector(initialAnchor)?.scrollIntoView({behavior:'instant'});});
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(layoutHeading,100);});
reduced.addEventListener('change',layoutHeading);

// Small, interruptible product-row feedback using the existing GSAP engine.
const productRows=[...document.querySelectorAll('.product a')];
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
productRows.forEach(row=>{
 const icon=row.querySelector('.product-icon');
 row.addEventListener('pointerenter',()=>{
  if(reduced.matches||!finePointer.matches)return;
  gsap.to(row,{x:4,y:-1,duration:.2,ease:'power2.out',overwrite:'auto'});
  gsap.to(icon,{rotation:-7,scale:1.08,duration:.24,ease:'power2.out',overwrite:'auto'});
 });
 row.addEventListener('pointerleave',()=>{
  gsap.to(row,{x:0,y:0,duration:reduced.matches?0:.2,ease:'power2.out',overwrite:'auto'});
  gsap.to(icon,{rotation:0,scale:1,duration:reduced.matches?0:.25,ease:'power2.out',overwrite:'auto'});
 });
});
reduced.addEventListener('change',event=>{if(event.matches){gsap.killTweensOf(productRows);gsap.set(productRows,{clearProps:'transform'});productRows.forEach(row=>{const icon=row.querySelector('.product-icon');gsap.killTweensOf(icon);gsap.set(icon,{clearProps:'transform'});});}});
