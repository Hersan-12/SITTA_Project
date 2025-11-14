// js/log.js — H3 (Histori) + T2 (2 tipe utama: pengiriman, stok)
(function(){
  const KEY = 'SITTA_LOG';
  function read(){
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
    catch(e){ return []; }
  }
  function write(arr){
    localStorage.setItem(KEY, JSON.stringify(arr));
  }
  function now(){
    const d = new Date();
    return d.toISOString().replace('T',' ').slice(0,19);
  }
  window.SITTA_LOG = {
    push(type, title, detail){
      const arr = read();
      arr.unshift({ t: now(), type, title, detail: detail||null, actor: sessionStorage.getItem('user')||'admin' });
      // keep last 500
      if(arr.length>500) arr.length=500;
      write(arr);
    },
    list(){ return read(); },
    clear(){ write([]); }
  };
})();