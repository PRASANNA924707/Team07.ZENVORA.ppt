(() => {
 const slides = [...document.querySelectorAll('.slide')];
 const counter = document.getElementById('counter');
 const progress = document.getElementById('progress');
 let current = 0;
 function show(index){
   current = Math.max(0, Math.min(slides.length - 1, index));
   slides.forEach((slide,i)=>slide.classList.toggle('active', i===current));
   counter.textContent = ${current+1} / ${slides.length};
   progress.style.width = ${((current+1)/slides.length)*100}%;
   document.getElementById('prev').disabled = current===0;
   document.getElementById('next').disabled = current===slides.length-1;
 }
 document.getElementById('prev').addEventListener('click',()=>show(current-1));
 document.getElementById('next').addEventListener('click',()=>show(current+1));
 document.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();show(current+1)}
   if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();show(current-1)}
   if(e.key==='Home')show(0);
   if(e.key==='End')show(slides.length-1);
 });
 let startX=0;
 document.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});
 document.addEventListener('touchend',e=>{
   const dx=e.changedTouches[0].screenX-startX;
   if(Math.abs(dx)>55)show(current+(dx<0?1:-1));
 },{passive:true});
 show(0);
})();
