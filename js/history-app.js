(function(){
  new Vue({
    el: '#app',
    data(){
      return {
        filter: { type:'', q:'' },
        sort: { dir:'desc' }
      }
    },
    computed: {
      rows(){
        let arr = (window.SITTA_LOG? SITTA_LOG.list(): []).slice();
        if(this.filter.type){
          arr = arr.filter(x => x.type===this.filter.type);
        }
        if(this.filter.q){
          const q = this.filter.q.toLowerCase();
          arr = arr.filter(x => (x.title||'').toLowerCase().includes(q) || (x.detail||'').toLowerCase().includes(q));
        }
        arr.sort((a,b)=> (this.sort.dir==='asc'? a.t.localeCompare(b.t) : b.t.localeCompare(a.t)));
        return arr;
      }
    },
    methods: {
      clearAll(){
        if(confirm('Hapus semua histori ?')){
          if(window.SITTA_LOG) SITTA_LOG.clear();
        }
      }
    }
  });
})();