import { PresetTemplate, RencanaMelatih } from '../types/rencana';

export const JENIS_KEGIATAN_SUGGESTIONS = [
  'Kursus Pembina Pramuka Mahir Tingkat Dasar (KMD)',
  'Kursus Pembina Pramuka Mahir Tingkat Lanjutan (KML)',
  'Kursus Pelatih Pembina Pramuka Tingkat Dasar (KPD)',
  'Kursus Pelatih Pembina Pramuka Tingkat Lanjutan (KPL)',
  'Karang Pamitran Cabang Kabupaten Bogor',
  'Gelang Ajar Pembina Pramuka',
  'Gladian Pemimpin Satuan (Dianpinsat)',
  'Gladian Pemimpin Regu (Dianpinru)',
];

export const METODE_SUGGESTIONS = [
  'Ceramah Interaktif',
  'Curah Pendapat',
  'Diskusi Kelompok',
  'Demonstrasi',
  'Simulasi / Bermain Peran',
  'Praktik Lapangan',
  'Penugasan Mandiri',
  'Permainan Edukatif',
  'Tanya Jawab',
  'Studi Kasus',
];

export const SUMBER_MEDIA_SUGGESTIONS = [
  'UU RI No. 12 Tahun 2010 tentang Gerakan Pramuka',
  'AD/ART Gerakan Pramuka',
  'SK Kwarnas tentang Sisdiklat Gerakan Pramuka',
  'Modul Kursus Pusdiklatcab Kabupaten Bogor',
  'Laptop & Proyektor LCD',
  'Papan Tulis / Flipchart & Spidol',
  'Lembar Kerja Peserta (LKPD)',
  'Perlengkapan Pionering / Tali & Tongkat',
  'Peluit & Kartu Tugas',
];

export function createBlankRencana(): RencanaMelatih {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `rm-${Date.now()}`,
    nama: '',
    nta: '',
    namaKegiatan: '',
    topik: '',
    durasi: '',
    tujuan: '',
    materi: '',
    metode: '',
    pengantar: '',
    durasiPengantar: '',
    inti: '',
    durasiInti: '',
    evaluasi: '',
    durasiEvaluasi: '',
    sumberBelajar: '',
    penilaian: '',
    tempatTanggal: 'Cibinong, ',
    pakaiKop: false,
    tandaTanganDataUrl: null,
    updatedAt: new Date().toISOString(),
  };
}

export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'preset-kmd-pdmk',
    kategori: 'KMD',
    judul: 'Prinsip Dasar dan Metode Kepramukaan (PDMK)',
    ringkasan: 'Rencana melatih sesi inti KMD membahas penerapan PDMK dalam kegiatan satuan di gugusdepan.',
    durasiLabel: '2 x 45 Menit (90 Menit)',
    data: {
      nama: 'Drs. H. Ahmad Fauzi, M.Pd.',
      nta: '0901.0042.1978',
      namaKegiatan: 'Kursus Pembina Pramuka Mahir Tingkat Dasar (KMD)',
      topik: 'Prinsip Dasar Kepramukaan dan Metode Kepramukaan (PDMK)',
      durasi: '2 x 45 Menit (90 Menit)',
      tujuan:
        '1. Peserta mampu menjelaskan kembali makna Prinsip Dasar Kepramukaan sebagai landasan moral pembinaan.\n2. Peserta mampu menguraikan 8 unsur Metode Kepramukaan secara runtut.\n3. Peserta mampu merancang contoh penerapan PDMK pada latihan rutin di gugusdepan masing-masing.',
      materi:
        '1. Hakikat dan fungsi Prinsip Dasar Kepramukaan (Iman & Takwa, Peduli, Taat Kode Kehormatan).\n2. Delapan unsur Metode Kepramukaan sebagai sistem belajar interaktif progresif.\n3. Integrasi sistem among dan kiasan dasar dalam kegiatan mingguan.',
      metode:
        'Ceramah Interaktif, Curah Pendapat, Diskusi Kelompok, Simulasi / Bermain Peran, Tanya Jawab',
      pengantar:
        '1. Salam Pramuka, doa pembuka, dan perkenalan singkat pelatih.\n2. Apersepsi melalui permainan singkat tepuk konsentrasi dan pertanyaan pemantik tentang pengalaman membina di gugusdepan.\n3. Penyampaian tujuan pembelajaran dan alur sesi.',
      durasiPengantar: '15',
      inti:
        '1. Eksplorasi konsep PDMK melalui tayangan slide dan curah pendapat peserta.\n2. Peserta dibagi menjadi 4 kelompok (Siaga, Penggalang, Penegak, Pandega) untuk membedah studi kasus penerapan 8 Metode Kepramukaan.\n3. Setiap kelompok mempresentasikan rancangan skenario latihan 15 menit yang memuat unsur PDMK.\n4. Pelatih memberikan penguatan, klarifikasi konsep, dan umpan balik konstruktif.',
      durasiInti: '60',
      evaluasi:
        '1. Kuis lisan cepat (3 pertanyaan kunci seputar unsur Metode Kepramukaan).\n2. Refleksi tertulis singkat mengenai komitmen penerapan PDMK di gugusdepan.\n3. Penutupan sesi dan Salam Pramuka.',
      durasiEvaluasi: '15',
      sumberBelajar:
        '1. UU RI No. 12 Tahun 2010 tentang Gerakan Pramuka\n2. AD/ART Gerakan Pramuka\n3. Modul KMD Pusdiklatcab Kabupaten Bogor\n4. Laptop, Proyektor LCD, Flipchart, Spidol, dan Kartu Kasus Kelompok',
      penilaian:
        '1. Penilaian Sikap: Keaktifan berdiskusi, kerja sama tim, dan kedisiplinan selama sesi (Observasi).\n2. Penilaian Pengetahuan: Ketepatan menjawab pertanyaan lisan dan analisis kasus PDMK.\n3. Penilaian Keterampilan: Kualitas rancangan simulasi penerapan PDMK dalam presentasi kelompok.',
      tempatTanggal: 'Cibinong, 1 Desember 2026',
      pakaiKop: true,
    },
  },
  {
    id: 'preset-kml-progja',
    kategori: 'KML',
    judul: 'Penyusunan Program Kerja Gugusdepan',
    ringkasan: 'Panduan penyusunan program semesteran dan tahunan berbasis SKU, SKK, dan SPG untuk pembina lanjutan.',
    durasiLabel: '3 x 45 Menit (135 Menit)',
    data: {
      nama: 'Rina Kusumawati, S.Pd.',
      nta: '0901.0118.1984',
      namaKegiatan: 'Kursus Pembina Pramuka Mahir Tingkat Lanjutan (KML)',
      topik: 'Penyusunan Program Kerja Gugusdepan Berbasis SKU, SKK, dan SPG',
      durasi: '3 x 45 Menit (135 Menit)',
      tujuan:
        '1. Peserta memahami alur penyusunan Program Kerja Tahunan dan Program Latihan Mingguan Gugusdepan.\n2. Peserta mampu menyelaraskan pencapaian SKU, SKK, dan Pramuka Garuda ke dalam kalender latihan.\n3. Peserta menghasilkan draf matriks program kerja gugusdepan siap pakai.',
      materi:
        '1. Prinsip perencanaan program gugusdepan (melibatkan Dewan Satuan).\n2. Pemetaan butir SKU/SKK ke dalam jadwal latihan semester.\n3. Teknik penyusunan matriks program latihan mingguan dan instrumen monitoring.',
      metode:
        'Ceramah Interaktif, Diskusi Kelompok, Penugasan Mandiri, Demonstrasi, Tanya Jawab',
      pengantar:
        '1. Pembukaan dengan Salam Pramuka dan pengecekan kesiapan peserta.\n2. Diskusi pemantik mengenai kendala umum penyusunan program latihan di gugusdepan.\n3. Penjelasan kompetensi akhir yang harus dicapai pada sesi ini.',
      durasiPengantar: '20',
      inti:
        '1. Pemaparan struktur program gugusdepan (Program Tahunan, Semesteran, dan Rencana Latihan Mingguan).\n2. Demonstrasi pengisian matriks pemetaan SKU/SKK oleh pelatih.\n3. Praktik penyusunan draf program kerja semesteran dalam kelompok golongan masing-masing.\n4. Gallery walk dan telaah sejawat antar kelompok dengan bimbingan pelatih.',
      durasiInti: '95',
      evaluasi:
        '1. Review hasil matriks program kerja 2 kelompok perwakilan.\n2. Umpan balik perbaikan format dan kesesuaian alokasi waktu latihan.\n3. Pengumpulan lembar kerja dan penutup.',
      durasiEvaluasi: '20',
      sumberBelajar:
        '1. Panduan Penyelenggaraan Gugusdepan (Kwarnas)\n2. Buku SKU dan SKK sesuai golongan\n3. Modul KML Pusdiklatcab Kabupaten Bogor\n4. Laptop, LCD Proyektor, Format Matriks Program Kerja (LKPD)',
      penilaian:
        '1. Penilaian Produk: Kelengkapan dan keterukuran draf matriks program kerja gugusdepan (Rubrik Unjuk Kerja).\n2. Penilaian Proses: Partisipasi dalam telaah sejawat dan ketepatan waktu penyelesaian tugas.',
      tempatTanggal: 'Cimandala, 1 Desember 2026',
      pakaiKop: true,
    },
  },
  {
    id: 'preset-kpd-kepemimpinan',
    kategori: 'KPD',
    judul: 'Teknik Mengajar Orang Dewasa (Andragogi) bagi Pelatih',
    ringkasan: 'Rencana melatih calon pelatih KPD mengenai pendekatan andragogi dalam forum kursus pembina.',
    durasiLabel: '2 x 45 Menit (90 Menit)',
    data: {
      nama: 'H. Deden Supriyadi, M.M.',
      nta: '0901.0019.1972',
      namaKegiatan: 'Kursus Pelatih Pembina Pramuka Tingkat Dasar (KPD)',
      topik: 'Pendekatan Andragogi dalam Pendidikan Orang Dewasa',
      durasi: '2 x 45 Menit (90 Menit)',
      tujuan:
        '1. Peserta mampu membedakan karakteristik belajar pedagogi dan andragogi.\n2. Peserta mampu memilih teknik fasilitasi yang menghargai pengalaman pembina peserta kursus.\n3. Peserta mampu mempraktikkan pembukaan sesi pelatihan yang partisipatif.',
      materi:
        '1. Konsep dasar andragogi menurut Malcolm Knowles dalam konteks kepramukaan.\n2. Empat asumsi utama pembelajar dewasa dan implikasinya bagi pelatih.\n3. Teknik fasilitasi dialogis, manajemen dinamika kelas, dan pemberian umpan balik efektif.',
      metode:
        'Curah Pendapat, Diskusi Kelompok, Simulasi / Bermain Peran, Studi Kasus',
      pengantar:
        '1. Ice breaking reflektif: peserta menuliskan satu pengalaman terbaik saat mengikuti pelatihan.\n2. Menghubungkan pengalaman peserta dengan prinsip belajar orang dewasa.\n3. Menyampaikan tujuan dan indikator keberhasilan sesi.',
      durasiPengantar: '15',
      inti:
        '1. Pemetaan perbedaan pedagogi vs andragogi bersama peserta di papan flipchart.\n2. Analisis studi kasus: menghadapi peserta kursus yang pasif atau terlalu dominan.\n3. Simulasi mikro (micro-training): 3 peserta mempraktikkan teknik fasilitasi selama 7 menit, diikuti observasi rekan sejawat.',
      durasiInti: '60',
      evaluasi:
        '1. Debriefing hasil micro-training oleh pelatih.\n2. Setiap peserta merumuskan 2 prinsip andragogi yang akan diterapkan saat praktik melatih.\n3. Penutupan sesi.',
      durasiEvaluasi: '15',
      sumberBelajar:
        '1. SK Kwarnas tentang Sisdiklat Gerakan Pramuka\n2. Buku Pedoman Pelatih Pembina Pramuka\n3. Bahan Ajar KPD Pusdiklatcab Kabupaten Bogor\n4. Proyektor LCD, Flipchart, Lembar Observasi Micro-Training',
      penilaian:
        '1. Observasi Sikap: Keterbukaan menerima umpan balik dan etika berkomunikasi sebagai calon pelatih.\n2. Unjuk Kerja: Keterampilan memfasilitasi diskusi dan mengelola respons peserta saat simulasi.',
      tempatTanggal: 'Cibinong, 1 Desember 2026',
      pakaiKop: true,
    },
  },
  {
    id: 'preset-karang-pamitran',
    kategori: 'Karang Pamitran',
    judul: 'Inovasi Permainan Edukatif di Alam Terbuka',
    ringkasan: 'Sesi praktis Karang Pamitran untuk memperkaya variasi permainan bermakna bagi pembina Kwarran.',
    durasiLabel: '2 x 45 Menit (90 Menit)',
    data: {
      nama: 'Siti Nurjanah, S.Pd.SD.',
      nta: '0901.0205.1987',
      namaKegiatan: 'Karang Pamitran Cabang Kabupaten Bogor',
      topik: 'Merancang Permainan Edukatif Bermakna di Alam Terbuka',
      durasi: '2 x 45 Menit (90 Menit)',
      tujuan:
        '1. Pembina mampu membedakan permainan hiburan semata dengan permainan edukatif bermuatan SKU.\n2. Pembina mampu memodifikasi permainan tradisional menjadi media pembinaan karakter.\n3. Pembina mampu memandu satu permainan lapangan lengkap dengan refleksi maknanya.',
      materi:
        '1. Kriteria permainan edukatif kepramukaan (aman, menggembirakan, mendidik, inklusif).\n2. Anatomi permainan: instruksi, aturan, tantangan, dan sesi refleksi (debriefing).\n3. Bank permainan lapangan dengan alat sederhana (tali, tongkat, peluit).',
      metode:
        'Permainan Edukatif, Demonstrasi, Praktik Lapangan, Diskusi Kelompok',
      pengantar:
        '1. Salam Pramuka dan yel-yel semangat pembina Kabupaten Bogor.\n2. Demonstrasi singkat 1 permainan pembuka (Estafet Simpul Cepat).\n3. Diskusi singkat tentang makna di balik permainan pembuka tersebut.',
      durasiPengantar: '15',
      inti:
        '1. Penjelasan singkat kriteria keamanan dan nilai edukatif dalam permainan kepramukaan.\n2. Peserta dibagi per kelompok kerja untuk merancang 1 permainan lapangan berdurasi 10 menit.\n3. Praktik lapangan langsung: masing-masing kelompok memandu permainan yang diikuti oleh kelompok lain sebagai peserta didik.\n4. Pelatih memandu sesi refleksi makna setelah setiap simulasi permainan.',
      durasiInti: '60',
      evaluasi:
        '1. Evaluasi aspek keamanan, kejelasan instruksi, dan kedalaman refleksi tiap kelompok.\n2. Berbagi catatan ide permainan antar pembina.\n3. Penutupan dengan Salam Pramuka.',
      durasiEvaluasi: '15',
      sumberBelajar:
        '1. Panduan Permainan Kepramukaan di Alam Terbuka\n2. Tali pramuka, tongkat, peluit, dan kartu misi\n3. Lapangan / Bumi Perkemahan Cimandala Kabupaten Bogor',
      penilaian:
        '1. Observasi Lapangan: Kejelasan instruksi, penerapan prosedur keselamatan, dan kemampuan memimpin refleksi makna permainan.\n2. Antusiasme dan kolaborasi antar pembina.',
      tempatTanggal: 'Cimandala, 1 Desember 2026',
      pakaiKop: true,
    },
  },
  {
    id: 'preset-kosong',
    kategori: 'Standar',
    judul: 'Formulir Kosong Resmi (Sesuai PDF)',
    ringkasan: 'Lembar kosong Rencana Melatih sesuai format standar PDF Pusdiklatcab untuk diisi dari awal.',
    durasiLabel: 'Fleksibel',
    data: {
      nama: '',
      nta: '',
      namaKegiatan: '',
      topik: '',
      durasi: '',
      tujuan: '',
      materi: '',
      metode: '',
      pengantar: '',
      durasiPengantar: '',
      inti: '',
      durasiInti: '',
      evaluasi: '',
      durasiEvaluasi: '',
      sumberBelajar: '',
      penilaian: '',
      tempatTanggal: 'Cibinong, ',
      pakaiKop: false,
    },
  },
];
