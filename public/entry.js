(()=>{
const body=document.body,camera=document.querySelector('.entry-camera');
const skip=document.querySelector('#skip'),replay=document.querySelector('#replay'),motion=document.querySelector('#motion');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let still=false;
function finish(){body.classList.remove('intro');skip.hidden=true;replay.hidden=false}
function start(){if(calm.matches||still){finish();return}replay.hidden=true;skip.hidden=false;body.classList.remove('intro');void camera.offsetWidth;body.classList.add('intro')}
camera.addEventListener('animationend',e=>{if(e.animationName==='entry-camera')finish()});
skip.onclick=finish;
replay.onclick=start;
motion.hidden=false;
motion.onclick=()=>{still=!still;body.classList.toggle('still',still);motion.setAttribute('aria-pressed',String(still));motion.textContent=still?'Play motion':'Pause motion'};
calm.addEventListener('change',()=>{if(calm.matches)finish()});
let seen=false;try{const key='nx-entry-intro-v1:'+location.pathname;seen=sessionStorage.getItem(key)==='1';sessionStorage.setItem(key,'1')}catch(e){}
if(seen||calm.matches)finish();else start();
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
})();
