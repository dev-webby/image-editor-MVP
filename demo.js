(function(){
var css=".ba{position:relative;max-width:360px;margin:16px auto;border:1px solid #e3e7e5;border-radius:12px;overflow:hidden;touch-action:pan-y;user-select:none;background:#fff;--p:45%}.rc{padding:36px 18px 16px;text-align:left;font:.9rem/1.35 system-ui,sans-serif;background:#fff;color:#12181b;min-height:300px}.rc .ok{font-weight:800;color:#0a7a3d}.rc .am{font:800 1.4rem Georgia,serif;margin:2px 0 8px}.rc dl{margin:0}.rc dt{color:#5d6a70;font-size:.75rem;margin-top:8px}.rc dd{margin:3px 0 0;font-weight:600;background:#f5f7f6;border-radius:6px;padding:7px 10px;text-align:center}.px{display:block;margin:-7px -10px;padding:7px 10px;background:repeating-linear-gradient(90deg,#2b3236 0 6px,#3d454a 6px 12px);color:transparent;border-radius:2px}.ba .after{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--p)) 0 0)}.ba .tag{position:absolute;top:8px;font:700 .7rem system-ui;background:#12181b;color:#fff;padding:2px 8px;border-radius:99px;opacity:.85;z-index:2}.ba .tag.l{left:8px}.ba .tag.r{right:8px}.ba .knob{position:absolute;top:0;bottom:0;left:var(--p);width:2px;background:#12181b;transform:translateX(-1px);pointer-events:none;z-index:2}.ba .knob::after{content:'\\2039 \\203A';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#12181b;color:#fff;border-radius:99px;padding:6px 10px;font-weight:800;white-space:nowrap}.ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;z-index:3}.ba .vid{position:absolute;left:0;right:0;bottom:0;height:26px;background:#12181b;color:#fff;font:600 .72rem system-ui;display:flex;align-items:center;gap:8px;padding:0 10px;z-index:1}.ba .vid i{flex:1;height:3px;background:#555;position:relative}.ba .vid i::after{content:'';position:absolute;left:0;top:0;height:3px;width:40%;background:#fff}.dnote{text-align:center;color:#5d6a70;font-size:.85rem;margin:0}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function bar(t,r){return r?'<span class="px">'+t+'</span>':t}
function qr(r){var s='<svg viewBox="0 0 25 25" width="150" height="150" style="display:block;margin:6px auto">';if(r)return '<svg viewBox="0 0 25 25" width="150" height="150" style="display:block;margin:6px auto"><defs><pattern id="qp" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="#2b3236"/><rect x="1" y="1" width="1" height="1" fill="#2b3236"/><rect x="1" width="1" height="1" fill="#3d454a"/><rect y="1" width="1" height="1" fill="#3d454a"/></pattern></defs><rect width="25" height="25" fill="url(#qp)"/></svg>';var x=7;for(var i=0;i<25;i++)for(var j=0;j<25;j++){x=(x*1103515245+12345)&0x7fffffff;var on=(x>>8)%2;var f=(i<7&&j<7)||(i<7&&j>17)||(i>17&&j<7);if(f){var a=i<7?i:i-18,b=j<7?j:j-18;on=(a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5))?1:0}
if(on)s+='<rect x="'+j+'" y="'+i+'" width="1" height="1" fill="'+(r?'#2b3236':'#000')+'"/>'}return s+'</svg>'}
function face(r){if(!r)return '<svg viewBox="0 0 120 120" width="150" height="150" style="display:block;margin:6px auto"><rect width="120" height="120" fill="#cfe3ef" rx="8"/><circle cx="60" cy="48" r="26" fill="#a0673f"/><path d="M32 46c0-24 56-24 56 0c-8-12-48-12-56 0z" fill="#1d1410"/><circle cx="50" cy="48" r="3" fill="#1d1410"/><circle cx="70" cy="48" r="3" fill="#1d1410"/><path d="M50 60q10 8 20 0" stroke="#1d1410" fill="none" stroke-width="2.5"/><path d="M14 120c0-30 22-40 46-40s46 10 46 40z" fill="#3a5a8c"/></svg>';
var cols=['#a0673f','#8f5a37','#b0734a','#1d1410','#6b4429'],s='<svg viewBox="0 0 120 120" width="150" height="150" style="display:block;margin:6px auto"><rect width="120" height="120" fill="#cfe3ef" rx="8"/>';for(var i=0;i<6;i++)for(var j=0;j<6;j++){s+='<rect x="'+(30+j*10)+'" y="'+(18+i*10)+'" width="10" height="10" fill="'+cols[(i*3+j*5+(i>>1))%5]+'"/>'}s+='<path d="M14 120c0-30 22-40 46-40s46 10 46 40z" fill="#3a5a8c"/></svg>';return s}
var K={
account:['Transfer successful','₦25,000.00',[['To','Ada Obi',1],['Account number','0123456789',1],['Phone','0803 123 4567',1],['Reference','2026112900123',0]]],
email:['Account details','',[['Name','Ada Obi',1],['Email','ada.obi@example.com',1],['Plan','Free',0]]],
phone:['Contact','',[['Name','Ada Obi',1],['Phone','0803 123 4567',1],['Address','Lagos',0]]],
whatsapp:['WhatsApp chat','',[['Ada Obi','Send me your number',1],['You','0803 123 4567',1],['Link','example.com/invite/x9Kq2',1]]],
nin:['NIN slip','',[['Name','Ada Obi',1],['NIN','12345678901',1],['Date of birth','01-01-1995',1]]],
card:['Bank card','',[['Card number','4111 1111 1111 1111',1],['Name','ADA OBI',0],['Expiry / CVV','09/29 · 123',1]]],
link:['Shared page','',[['Title','My private page',0],['Link','example.com/s/9f3k2-private-token',1]]],
qr:['Event ticket','',[['Name','Ada Obi',0],['Entry code','scan at the gate',0]],'qr'],
face:['Group photo','',[],'face']};
document.querySelectorAll('.demo').forEach(function(el){
var k=el.getAttribute('data-kind'),v=el.getAttribute('data-video')==='1',d=K[k];if(!d)return;
function rc(r){var h='<div class="rc"><div class="ok">'+d[0]+'</div>'+(d[1]?'<div class="am">'+d[1]+'</div>':'');
if(d[3]==='qr')h+=qr(r);if(d[3]==='face')h+=face(r);
h+='<dl>'+d[2].map(function(x){return '<dt>'+x[0]+'</dt><dd>'+bar(x[1],r&&x[2])+'</dd>'}).join('')+'</dl></div>';return h}
var b=document.createElement('div');b.className='ba';
b.innerHTML=rc(0)+'<div class="after" aria-hidden="true">'+rc(1)+'</div><span class="tag l">After</span><span class="tag r">Before</span><div class="knob"></div>'+(v?'<div class="vid">&#9654; 0:07<i></i></div>':'')+'<input type="range" min="0" max="100" value="45" aria-label="Compare before and after">';
var n=document.createElement('p');n.className='dnote';n.textContent='Drag the line. Sample data, not real.';
el.appendChild(b);el.appendChild(n);
var r=b.querySelector('input');function u(){b.style.setProperty('--p',r.value+'%')}r.addEventListener('input',u);var t=0,d2=0;
r.addEventListener('pointerdown',function(){t=1});
function nudge(){if(t||d2>=100)return;d2+=2;r.value=45+Math.sin(d2/100*Math.PI*2)*30;u();requestAnimationFrame(nudge)}
if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){requestAnimationFrame(nudge)},500)}}).observe(b)}
})})();
