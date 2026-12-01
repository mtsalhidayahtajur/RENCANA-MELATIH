export interface RencanaMelatih {
  id: string;
  nama: string;
  nta: string;
  namaKegiatan: string;
  topik: string;
  durasi: string;
  tujuan: string;
  materi: string;
  metode: string;
  pengantar: string;
  durasiPengantar: string;
  inti: string;
  durasiInti: string;
  evaluasi: string;
  durasiEvaluasi: string;
  sumberBelajar: string;
  penilaian: string;
  tempatTanggal: string;
  pakaiKop: boolean;
  tandaTanganDataUrl: string | null;
  updatedAt: string;
}

export interface PresetTemplate {
  id: string;
  kategori: 'Standar' | 'KMD' | 'KML' | 'KPD' | 'Karang Pamitran';
  judul: string;
  ringkasan: string;
  durasiLabel: string;
  data: Omit<RencanaMelatih, 'id' | 'updatedAt' | 'tandaTanganDataUrl'>;
}

export type ActiveTab = 'editor' | 'template' | 'arsip' | 'panduan';
