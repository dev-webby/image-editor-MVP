(function(){
var css=".ba{position:relative;max-width:340px;margin:16px auto;border:1px solid #e3e7e5;border-radius:14px;overflow:hidden;touch-action:pan-y;user-select:none;background:#fff;--p:50%;line-height:0;box-shadow:0 6px 24px rgba(0,0,0,.12)}.ba img{width:100%;height:auto;display:block;-webkit-user-drag:none}.ba .after{position:absolute;inset:0;clip-path:inset(0 0 0 var(--p))}.ba .tag{position:absolute;top:10px;font:700 .72rem system-ui;background:rgba(18,24,27,.85);color:#fff;padding:3px 10px;border-radius:99px;z-index:2;line-height:1.4}.ba .tag.l{left:10px}.ba .tag.r{right:10px}.ba .knob{position:absolute;top:0;bottom:0;left:var(--p);width:2px;background:#fff;box-shadow:0 0 4px rgba(0,0,0,.5);transform:translateX(-1px);pointer-events:none;z-index:2}.ba .knob::after{content:'\\2039 \\203A';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#12181b;color:#fff;border-radius:99px;padding:7px 11px;font:800 1rem/1 system-ui;white-space:nowrap}.ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;z-index:3}.ba .vid{position:absolute;left:0;right:0;bottom:0;height:28px;background:rgba(18,24,27,.92);color:#fff;font:600 .72rem system-ui;display:flex;align-items:center;gap:8px;padding:0 10px;z-index:1;line-height:1}.ba .vid i{flex:1;height:3px;background:#666;position:relative}.ba .vid i::after{content:'';position:absolute;left:0;top:0;height:3px;width:40%;background:#fff}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var M={account:'account',email:'email',phone:'contact',whatsapp:'whatsapp',nin:'nin',card:'card',link:'whatsapp',qr:'qr',face:'face'};
var base=(function(){var s=document.currentScript;return s&&s.src?s.src.replace(/[^\/]*$/,''):''})();
document.querySelectorAll('.demo').forEach(function(el){
var k=el.getAttribute('data-img')||M[el.getAttribute('data-kind')],v=el.getAttribute('data-video')==='1';if(!k)return;
var b=document.createElement('div');b.className='ba';
var a=new Image(),c=new Image();a.alt='After: private details hidden';c.alt='Before: private details visible';
a.src=base+'demo-'+k+'-after.jpg';c.src=base+'demo-'+k+'-before.jpg';
var bad=function(){b.remove()};a.onerror=bad;c.onerror=bad;
var af=document.createElement('div');af.className='after';af.setAttribute('aria-hidden','true');af.appendChild(a);
b.appendChild(c);b.appendChild(af);
b.insertAdjacentHTML('beforeend','<span class="tag l">Before</span><span class="tag r">After</span><div class="knob"></div>'+(v?'<div class="vid">&#9654; 0:07<i></i></div>':'')+'<input type="range" min="0" max="100" value="50" aria-label="Compare before and after">');
el.appendChild(b);
var r=b.querySelector('input');function u(){b.style.setProperty('--p',r.value+'%')}r.addEventListener('input',u);var t=0,d=0;
r.addEventListener('pointerdown',function(){t=1});
function nudge(){if(t||d>=100)return;d+=2;r.value=50+Math.sin(d/100*Math.PI*2)*38;u();requestAnimationFrame(nudge)}
if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){requestAnimationFrame(nudge)},500)}}).observe(b)}
})})();
