/* Receives a file chosen on a guide page (see guide-upload.js) and opens it in the tool.
   The file only passes through this browser's own storage. Nothing is sent anywhere. */
(function(){
  var q=new URLSearchParams(location.search);
  if(q.get('from')!=='guide')return;
  var isVideo=/video\.html$/.test(location.pathname);
  // keep the address clean so a refresh does not try again
  try{history.replaceState(null,'',location.pathname)}catch(e){}

  // tick Faces or Links when the guide is about them
  var focus=q.get('focus');
  if(focus){var c=document.querySelector('.cat[value="'+focus+'"]');if(c)c.checked=true}

  var o;try{o=indexedDB.open('spc-handoff',1)}catch(e){return}
  o.onupgradeneeded=function(){o.result.createObjectStore('h')};
  o.onerror=function(){};
  o.onsuccess=function(){
    var db=o.result,store;
    try{store=db.transaction('h','readwrite').objectStore('h')}catch(e){return}
    var g=store.get('file');
    g.onsuccess=function(){
      var r=g.result;if(!r||!r.blob)return;
      try{db.transaction('h','readwrite').objectStore('h').delete('file')}catch(e){}
      if(Date.now()-r.t>10*60*1000)return;           // ignore a stale hand-off
      var f=r.blob;
      try{f=new File([r.blob],r.name||(isVideo?'video':'image'),{type:r.type||r.blob.type||''})}catch(e){}
      if(isVideo){openVideo(f);return}
      Promise.resolve(load(f)).then(function(){
        var ed=document.querySelector('#editor');
        if(ed&&!ed.hidden)document.querySelector('#scan').click();   // start finding private details
      });
    };
  };
})();
