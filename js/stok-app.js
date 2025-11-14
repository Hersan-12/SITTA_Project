(function(){
  function clone(obj){ return JSON.parse(JSON.stringify(obj)); }
  new Vue({
    el: '#app',
    data: function(){
      const d = window.SITTA_DATA;
      return {
        upbjjList: d.upbjjList,
        kategoriList: d.kategoriList,
        stok: clone(d.stok),
        filters: { upbjj: '', kategori: '', warning: 'all' },
        sort: { key: 'judul', dir: 'asc' },
        editIndex: -1,
        editRow: {},
        editError: '',
        newItem: { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:null, qty:null, safety:null, catatanHTML:'' },
        addError: ''
      };
    },
    computed: {
      kategoriOptions(){
        if(!this.filters.upbjj) return this.kategoriList;
        const set = new Set(this.stok.filter(s => s.upbjj===this.filters.upbjj).map(s => s.kategori));
        return this.kategoriList.filter(k => set.has(k));
      },
      viewRows(){
        // filter
        let rows = this.stok.filter(s => {
          if(this.filters.upbjj && s.upbjj!==this.filters.upbjj) return false;
          if(this.filters.kategori && s.kategori!==this.filters.kategori) return false;
          if(this.filters.warning==='low' && !(s.qty < s.safety && s.qty>0)) return false;
          if(this.filters.warning==='zero' && s.qty!==0) return false;
          return true;
        });
        // sort
        const key=this.sort.key, dir=this.sort.dir==='asc'?1:-1;
        rows.sort((a,b)=>{
          let A=a[key], B=b[key];
          if(typeof A==='string') {A=A.toLowerCase(); B=B.toLowerCase();}
          if(A<B) return -1*dir;
          if(A>B) return 1*dir;
          return 0;
        });
        return rows;
      }
    },
    watch: {
      'filters.upbjj': function(){
        // dependent option: reset kategori saat upbjj berubah
        this.filters.kategori='';
      },
      'sort.key': function(){
        // watcher kedua: bila ganti kolom sort, set arah ke asc default
        this.sort.dir='asc';
      }
    },
    methods: {
      format(n){ return (n||0).toLocaleString('id-ID'); },
      statusClass(s){
        if(s.qty===0) return 'badge danger';
        if(s.qty < s.safety) return 'badge warn';
        return 'badge ok';
      },
      statusText(s){
        if(s.qty===0) return 'Kosong';
        if(s.qty < s.safety) return 'Menipis';
        return 'Aman';
      },
      resetFilters(){
        this.filters={upbjj:'', kategori:'', warning:'all'};
        this.sort={key:'judul', dir:'asc'};
      },
      startEdit(idx,row){
        this.editIndex=idx;
        this.editRow=JSON.parse(JSON.stringify(row));
        this.editError='';
      },
      saveEdit(idx){
        const before = JSON.parse(JSON.stringify(this.stok[idx]));
        // validasi sederhana
        const r=this.editRow;
        if(r.qty<0 || r.safety<0 || r.harga<0){ this.editError='Qty/Safety/Harga tidak boleh negatif.'; return; }
        if(!r.lokasiRak.trim()){ this.editError='Lokasi Rak wajib diisi.'; return; }
        Vue.set(this.stok, idx, JSON.parse(JSON.stringify(r)));
        if(window.SITTA_LOG){
          const changes = [];
          ['lokasiRak','harga','qty','safety','catatanHTML'].forEach(k=>{ if(before[k]!==r[k]) changes.push(k+': '+before[k]+' -> '+r[k]); });
          SITTA_LOG.push('stok','Edit item '+r.kode, changes.join('; '));
        }
        this.cancelEdit();
      },
      cancelEdit(){
        this.editIndex=-1;
        this.editRow={};
        this.editError='';
      },
      addItem(){
        const v=this.newItem;
        this.addError='';
        if(!v.kode || !v.judul || !v.kategori || !v.upbjj){ this.addError='Kode, Judul, Kategori, dan UT-Daerah wajib.'; return; }
        if([v.harga, v.qty, v.safety].some(x => x===null || x<0)){ this.addError='Harga/Qty/Safety wajib dan tidak boleh negatif.'; return; }
        if(this.stok.some(s => s.kode===v.kode)){ this.addError='Kode sudah ada.'; return; }
        this.stok.push(JSON.parse(JSON.stringify(v)));
        if(window.SITTA_LOG){ SITTA_LOG.push('stok','Tambah item '+v.kode, v.judul+' • '+v.upbjj+' • '+v.kategori); }
        this.newItem={ kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:null, qty:null, safety:null, catatanHTML:'' };
      }
    }
  });
})();