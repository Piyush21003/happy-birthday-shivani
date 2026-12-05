const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
document.getElementById('replay').addEventListener('click',()=>show('welcome'));
const candles=[...document.querySelectorAll('.candle')];
candles.forEach(c=>c.addEventListener('click',()=>{c.classList.add('off');if(candles.every(x=>x.classList.contains('off'))){document.getElementById('wish-hint').textContent='Wish sent! May it come true. 💫';document.getElementById('cake-next').disabled=false;}}));
document.getElementById('cake-next').addEventListener('click',()=>show('memories'));
const audio=document.getElementById('bg-music'), musicBtn=document.getElementById('music-toggle'), tip=document.getElementById('music-tip');
let playing=false;
musicBtn.addEventListener('click',async()=>{try{if(!playing){await audio.play();playing=true;musicBtn.innerHTML='♫ <span>Music on</span>';tip.style.display='none';}else{audio.pause();playing=false;musicBtn.innerHTML='♫ <span>Music off</span>';}}catch(e){tip.textContent='Add romantic-music.mp3 to the assets folder, then try again.';}});
const hearts=document.querySelector('.floating-hearts');
function makeHeart(){const h=document.createElement('span');h.className='float-heart';h.textContent=Math.random()>.5?'♥':'♡';h.style.left=Math.random()*100+'%';h.style.fontSize=(12+Math.random()*18)+'px';h.style.animationDuration=(8+Math.random()*7)+'s';hearts.appendChild(h);setTimeout(()=>h.remove(),16000);}
setInterval(makeHeart,850);