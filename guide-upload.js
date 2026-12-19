/* Mini uploader for guide pages.
   Replaces the "Open the free tool" button with a drop zone. The chosen file is kept on the
   visitor's own device (IndexedDB) and the main tool opens it straight away. Nothing is uploaded. */
(function(){
  var main=document.querySelector('main');if(!main)return;
  var btn=main.querySelector('a.btn[href="index.html"],a.btn[href="video.html"]');if(!btn)return;
  var video=btn.getAttribute('href')==='video.html';
  var target=video?'video.html':'index.html';
  var page=location.pathname.split('/').pop()||'';
  var focus=/face/.test(page)?'face':/links/.test(page)?'url':'';

  var css=document.createElement('style');
  css.textContent='.gu{display:block;text-align:center;padding:34px 16px;border:2px dashed #12181b;border-radius:12px;cursor:pointer;font-weight:600;background:#f4f7f5;margin:14px 0}'+
    '.gu:hover,.gu.over{background:#fff3b0}.gu small{display:block;font-weight:400;color:#5d6a70;margin-top:6px}'+
    '.gu-alt{font-size:.92rem;color:#5d6a70;margin:-6px 0 14px}.gu-alt a{color:inherit}';
  document.head.appendChild(css);

  var lab=document.createElement('label');lab.className='gu';
  var inp=document.createElement('input');inp.type='file';inp.hidden=true;
  inp.accept=video?'video/*,.mp4,.mov,.m4v,.webm,.mkv,.3gp':'image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif,.heic,.heif';
  var msg=document.createElement('span');
  var sub=document.createElement('small');
  function idle(){msg.textContent=video?'Choose a video or drop it here':'Choose a screenshot, drop it here, or paste it';
    sub.textContent=video?'MP4, MOV or WebM. Free for clips up to 15 seconds. Stays on your device.':'PNG, JPG or WebP. Free, no account needed. Stays on your device.'}
  idle();lab.append(msg,sub,inp);
  var alt=document.createElement('p');alt.className='gu-alt';
  alt.innerHTML='Or <a href="'+target+'">open the full tool</a>.';
  btn.replaceWith(lab);lab.after(alt);

  function go(){location.href=target+'?from=guide'+(focus?'&focus='+focus:'')+'&t='+Date.now()}
  function put(f){
    msg.textContent='Opening your '+(video?'video':'image')+'…';sub.textContent='';
    try{
      var o=indexedDB.open('spc-handoff',1);
      o.onupgradeneeded=function(){o.result.createObjectStore('h')};
      o.onerror=go;
      o.onsuccess=function(){
        try{
          var tx=o.result.transaction('h','readwrite');
          tx.objectStore('h').put({blob:f,name:f.name,type:f.type,t:Date.now()},'file');
          tx.oncomplete=go;tx.onerror=tx.onabort=go;
        }catch(e){go()}
      };
    }catch(e){go()}
  }
  function pick(f){if(!f)return;
    if(!video&&f.type&&f.type.indexOf('image/')!==0&&!/\.(heic|heif)$/i.test(f.name)){msg.textContent='That is not an image.';sub.textContent='Choose a PNG, JPG or WebP file.';return}
    if(video&&f.type&&f.type.indexOf('video/')!==0){msg.textContent='That is not a video.';sub.textContent='Choose an MP4, MOV or WebM file.';return}
    put(f)}
  inp.onchange=function(){pick(inp.files[0]);inp.value=''};
  lab.ondragover=function(e){e.preventDefault();lab.classList.add('over')};
  lab.ondragleave=function(){lab.classList.remove('over')};
  lab.ondrop=function(e){e.preventDefault();lab.classList.remove('over');pick(e.dataTransfer.files[0])};
  if(!video)document.addEventListener('paste',function(e){var f=e.clipboardData&&[].slice.call(e.clipboardData.files)[0];if(f)pick(f)});
})();
