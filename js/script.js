const modalData = {
    pertanian: {
      icon: '🌾', title: 'Pertanian & Botani',
      body: `
        <p>Kolonialisme membawa dampak besar dan kontradiktif bagi pertanian Nusantara. Belanda memperkenalkan metode ilmiah sekaligus mengeksploitasi sistem agraria secara masif.</p>
        <h3>Cultuurstelsel (1830–1870)</h3>
        <p>Petani diwajibkan menyerahkan 1/5 lahan untuk tanaman ekspor seperti kopi, tebu, dan teh. Gagal panen bahan pangan berujung pada kelaparan massal di Jawa pada 1840-an.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Kebun Raya Bogor sebagai pusat riset botani tropis. Pengenalan varietas baru seperti kina dan karet.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Kelaparan akibat alih fungsi lahan pangan. Hilangnya varietas lokal asli. Petani tidak mendapat transfer ilmu modern.
          </div>
        </div>
        <h3>Warisan</h3>
        <ul>
          <li>Kebun Raya Bogor kini menjadi lembaga botani terkemuka di Asia Tenggara</li>
          <li>Tanaman ekspor seperti karet masih menjadi komoditas utama Indonesia</li>
          <li>Kesenjangan teknologi pertanian antara petani besar dan kecil masih terasa</li>
        </ul>`
    },
    kedokteran: {
      icon: '⚕️', title: 'Kedokteran & Kesehatan',
      body: `
        <p>Sistem kesehatan kolonial didesain dengan logika pragmatis: rakyat sehat berarti tenaga kerja produktif. Namun lembaga medis yang dibentuk justru melahirkan pelopor pergerakan nasional.</p>
        <h3>STOVIA (1851)</h3>
        <p>Sekolah dokter Jawa melatih dokter pribumi dengan kurikulum terbatas, gelarnya tidak diakui setara dokter Belanda. Dari STOVIA lahir dr. Sutomo, pendiri Budi Utomo.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Pendidikan kedokteran formal pertama. Pengenalan vaksinasi cacar. Pembangunan rumah sakit di kota-kota besar.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Diskriminasi ras dalam layanan kesehatan. Pengetahuan medis tradisional (jamu) diabaikan dan tidak dikembangkan secara ilmiah.
          </div>
        </div>
        <h3>Fakta Menarik</h3>
        <ul>
          <li>Kina dari Jawa digunakan mengobati malaria di seluruh dunia</li>
          <li>Malaria diberantas agar tenaga kerja di perkebunan tetap produktif</li>
          <li>STOVIA adalah cikal bakal Fakultas Kedokteran Universitas Indonesia</li>
        </ul>`
    },
    infrastruktur: {
      icon: '🚂', title: 'Infrastruktur & Teknik',
      body: `
        <p>Belanda memperkenalkan teknologi teknik sipil modern ke Nusantara. Semua dibangun dengan satu tujuan: memperlancar eksploitasi sumber daya alam.</p>
        <h3>Jaringan Kereta Api (1867–1930)</h3>
        <p>Jalur kereta pertama dibangun antara Semarang dan Tanggung. Pada 1930-an, Jawa memiliki jaringan kereta terpadat di Asia—namun sepenuhnya untuk pengangkutan hasil bumi.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Fondasi jaringan transportasi modern. Sistem irigasi yang meningkatkan produktivitas. Pengenalan teknologi mesin uap.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Dibangun dengan kerja paksa (rodi). Teknisi lokal tidak mendapat transfer ilmu. Dirancang untuk kepentingan kolonial, bukan rakyat.
          </div>
        </div>
        <h3>Warisan</h3>
        <ul>
          <li>Sistem kanal Batavia meniru Amsterdam namun jadi sarang malaria di iklim tropis</li>
          <li>Pelabuhan Tanjung Priok (1883) dibangun untuk memperlancar ekspor komoditas</li>
          <li>Jaringan irigasi kolonial di Jawa masih berfungsi hingga kini</li>
        </ul>`
    },
    pendidikan: {
      icon: '🎓', title: 'Pendidikan & Literasi',
      body: `
        <p>Pendidikan kolonial adalah pedang bermata dua: membuka akses pengetahuan bagi segelintir pribumi, sekaligus melahirkan intelektual yang memimpin pergerakan kemerdekaan.</p>
        <h3>Sistem Pendidikan Bertingkat</h3>
        <p>Belanda menciptakan sistem sekolah berbasis ras: ELS untuk Eropa, HIS untuk pribumi kalangan atas, dan Volkschool dengan pendidikan sangat terbatas untuk rakyat biasa.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Pengenalan literasi dan pendidikan formal. Lahirnya intelektual pribumi (Soekarno, Hatta). Pendirian sekolah teknik dan sains.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Hanya 6% pribumi bisa bersekolah dasar pada 1900. Diskriminasi ras dalam akses pendidikan tinggi. Bahasa Belanda mencabut identitas budaya lokal.
          </div>
        </div>
        <h3>Tokoh Penting</h3>
        <ul>
          <li>Ki Hajar Dewantara mendirikan Taman Siswa (1922) sebagai alternatif pendidikan nasional</li>
          <li>R.A. Kartini memperjuangkan hak pendidikan perempuan pribumi</li>
          <li>Mohammad Hatta menempuh pendidikan ekonomi di Rotterdam, terbuka bagi segelintir pribumi terpilih.</li>
        </ul>`
    },
    pertambangan: {
      icon: '⛏️', title: 'Pertambangan & Geologi',
      body: `
        <p>Kepentingan eksploitasi mineral mendorong Belanda mengembangkan ilmu geologi di Nusantara. Hasilnya: peta geologi detail yang diwariskan ke Indonesia, namun keuntungannya mengalir ke Eropa.</p>
        <h3>Eksplorasi Mineral</h3>
        <p>Survei geologi sistematis dilakukan sejak awal abad ke-19. Cadangan minyak ditemukan di Sumatera (1883), batu bara di Kalimantan, dan timah di Belitung, semuanya dieksploitasi besar-besaran.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Pemetaan geologi yang menjadi dasar eksplorasi modern. Pengenalan teknologi pertambangan. Penemuan cadangan mineral yang kini jadi aset nasional.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Seluruh keuntungan dikirim ke Belanda. Kerusakan lingkungan tanpa regulasi. Pekerja tambang diperlakukan seperti budak.
          </div>
        </div>
        <h3>Warisan</h3>
        <ul>
          <li>Shell Royal Dutch bermula dari eksplorasi minyak di Sumatera</li>
          <li>Tambang timah Bangka Belitung masih penghasil timah terbesar kedua di dunia</li>
          <li>Warisan "ekonomi ekstraktif" mempengaruhi model pembangunan Indonesia pasca-kemerdekaan</li>
        </ul>`
    },
    komunikasi: {
      icon: '📡', title: 'Komunikasi & Teknologi',
      body: `
        <p>Telegraf, telepon, dan radio diperkenalkan oleh Belanda untuk kepentingan militer, namun teknologi ini membuka era komunikasi modern bagi Indonesia.</p>
        <h3>Telegraf Elektrik (1856)</h3>
        <p>Jaringan telegraf pertama dibangun antara Batavia dan Buitenzorg pada 1856, hanya 14 tahun setelah telegraf beroperasi di Amerika. Belanda bergerak cepat demi kebutuhan koordinasi militer.</p>
        <div class="impact-row">
          <div class="impact-box pos">
            <div class="label">✅ Positif</div>
            Infrastruktur telekomunikasi pertama di Asia Tenggara. Percetakan berkembang. Koran-koran Melayu bermunculan mendorong literasi.
          </div>
          <div class="impact-box neg">
            <div class="label">❌ Negatif</div>
            Teknologi dikuasai untuk pengawasan penduduk. Sensor ketat terhadap media berbahasa Melayu. Teknisi lokal tidak diizinkan menguasai sistem secara penuh.
          </div>
        </div>
        <h3>Media & Perlawanan</h3>
        <ul>
          <li>Koran Medan Prijaji (1907) oleh Tirto Adhi Soerjo — koran pertama milik sepenuhnya pribumi</li>
          <li>Radio Republik Indonesia (RRI) didirikan 11 September 1945 mewarisi infrastruktur radio kolonial</li>
          <li>Sumpah Pemuda 1928 memilih bahasa Indonesia — perlawanan simbolik terhadap dominasi kolonial</li>
        </ul>`
    }
  };

  function openModal(key) {
    const d = modalData[key];
    document.getElementById('modalIcon').textContent = d.icon;
    document.getElementById('modalTitle').textContent = d.title;
    document.getElementById('modalBody').innerHTML = d.body;
    document.getElementById('overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function closeBg(e) {
    if (e.target === document.getElementById('overlay')) closeModal();
  }

  // ── GLOSARIUM ──
  const terms = [
    { term: 'Cultuurstelsel',         def: 'Sistem tanam paksa (1830–1870) yang mewajibkan petani menyerahkan 1/5 lahan atau 60 hari kerja per tahun untuk tanaman ekspor kolonial.' },
    { term: 'STOVIA',                 def: 'School tot Opleiding van Inlandsche Artsen — sekolah dokter pribumi yang didirikan Belanda tahun 1851, cikal bakal FK Universitas Indonesia.' },
    { term: 'VOC',                    def: 'Vereenigde Oost-Indische Compagnie — kongsi dagang Belanda yang menguasai perdagangan di Nusantara sejak 1602 hingga 1799.' },
    { term: 'Kebun Raya Bogor',       def: 'Lembaga botani didirikan Belanda tahun 1744 untuk meneliti tanaman tropika; kini menjadi lembaga riset botani terkemuka di Asia Tenggara.' },
    { term: 'Politik Etis',           def: 'Kebijakan kolonial Belanda (1901) mencakup irigasi, transmigrasi, dan edukasi—bertujuan "membalas budi" namun sesungguhnya mempertahankan produktivitas koloni.' },
    { term: 'Rodi',                   def: 'Sistem kerja paksa tanpa upah yang dikenakan kepada penduduk pribumi untuk membangun jalan, jembatan, dan infrastruktur kolonial.' },
    { term: 'Technische Hoogeschool', def: 'Sekolah tinggi teknik didirikan di Bandung tahun 1920, kini menjadi Institut Teknologi Bandung (ITB).' },
    { term: 'Agronomi',               def: 'Ilmu pertanian terapan mencakup teknik bercocok tanam dan pengelolaan lahan. Dikembangkan Belanda untuk mengoptimalkan hasil perkebunan kolonial.' },
    { term: 'Telegraf',               def: 'Teknologi komunikasi listrik yang diperkenalkan Belanda ke Hindia Belanda pada 1856 untuk koordinasi militer dan administrasi kolonial.' },
    { term: 'Geologi Kolonial',       def: 'Survei dan pemetaan geologis Kepulauan Indonesia yang dilakukan Belanda sejak abad ke-19 untuk menemukan cadangan mineral berharga.' },
    { term: 'Taman Siswa',            def: 'Lembaga pendidikan nasional didirikan Ki Hajar Dewantara pada 1922 sebagai alternatif terhadap sistem pendidikan kolonial yang diskriminatif.' },
    { term: 'Vaksinasi Cacar',        def: 'Program imunisasi cacar yang diperkenalkan Belanda di Jawa sejak awal abad ke-19—salah satu program kesehatan publik modern pertama di Asia Tenggara.' },
  ];

  const grid = document.getElementById('glossGrid');
  terms.forEach(({ term, def }) => {
    const el = document.createElement('div');
    el.className = 'gloss-card';
    el.dataset.q = (term + ' ' + def).toLowerCase();
    el.innerHTML = `<div class="gloss-term">${term}</div><div class="gloss-def">${def}</div>`;
    grid.appendChild(el);
  });

  function filterGloss(val) {
    const q = val.toLowerCase();
    document.querySelectorAll('.gloss-card').forEach(c => {
      c.classList.toggle('hidden', q !== '' && !c.dataset.q.includes(q));
    });
  }