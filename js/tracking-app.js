(function(){
  function clone(obj){ return JSON.parse(JSON.stringify(obj)); }
  new Vue({
    el: '#app',
    data: function(){
      const d = window.SITTA_DATA;
      return {
        pengirimanList: d.pengirimanList,
        paket: d.paket,
        store: clone(d.tracking),
        form: { nim:'', nama:'', ekspedisi:'', paket:'', tanggalKirim:'' },
        error: ''
      };
    },
    computed: {
      doList(){
        // convert object -> sorted array by DO number
        const arr = Object.keys(this.store).map(no => Object.assign({no}, this.store[no]));
        arr.sort((a,b)=> a.no.localeCompare(b.no));
        return arr;
      },
      currentYear(){ return new Date().getFullYear(); },
      nextDO(){
        const prefix = 'DO'+this.currentYear+'-';
        const seqs = Object.keys(this.store)
          .filter(k => k.startsWith(prefix))
          .map(k => parseInt(k.split('-')[1],10))
          .filter(n => !isNaN(n));
        const next = (seqs.length? Math.max(...seqs) : 0) + 1;
        return prefix + String(next).padStart(4,'0');
      },
      paketDetail(){
        return this.paket.find(p => p.kode===this.form.paket) || null;
      },
      totalHarga(){
        return this.paketDetail ? this.paketDetail.harga : 0;
      }
    },
    watch: {
      'form.paket': function(){
        // set tanggalKirim default hari ini saat paket dipilih
        if(!this.form.tanggalKirim){
          const t=new Date();
          this.form.tanggalKirim = t.toISOString().slice(0,10);
        }
      }
    },
    methods: {
      format(n){ return (n||0).toLocaleString('id-ID'); },
      addDO(){
        this.error='';
        const f=this.form;
        if(!f.nim || !f.nama || !f.ekspedisi || !f.paket){ this.error='Semua field wajib diisi.'; return; }
        const no = this.nextDO;
        this.$set(this.store, no, {
          nim: f.nim,
          nama: f.nama,
          status: 'Dalam Proses',
          ekspedisi: f.ekspedisi,
          tanggalKirim: f.tanggalKirim || new Date().toISOString().slice(0,10),
          paket: f.paket,
          total: this.totalHarga,
          perjalanan: [{waktu: new Date().toISOString().replace('T',' ').slice(0,19), keterangan:'Order dibuat'}]
        });
        if(window.SITTA_LOG){ SITTA_LOG.push('pengiriman','Buat DO '+no, f.nim+' • '+f.nama+' • '+f.ekspedisi+' • '+this.paketDetail?.nama); }
        // reset form
        this.form={ nim:'', nama:'', ekspedisi:'', paket:'', tanggalKirim:'' };
      }
    }
  });
})();