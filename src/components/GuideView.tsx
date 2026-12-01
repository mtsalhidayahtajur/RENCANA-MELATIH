import React from 'react';
import { ArrowRight } from 'lucide-react';

interface GuideViewProps {
  onBackToEditor: () => void;
}

const GUIDE_SECTIONS = [
  {
    code: 'A',
    title: 'Tujuan',
    desc: 'Rumuskan kompetensi atau perubahan perilaku terukur yang diharapkan dikuasai peserta setelah sesi berakhir. Gunakan kata kerja operasional (menjelaskan, menguraikan, mempraktikkan, menyusun).',
  },
  {
    code: 'B',
    title: 'Materi',
    desc: 'Cantumkan pokok-pokok bahasan inti sesuai silabus kursus (KMD, KML, KPD, KPL, atau Karang Pamitran) secara ringkas dan sistematis.',
  },
  {
    code: 'C',
    title: 'Metode',
    desc: 'Sesuaikan pendekatan andragogi orang dewasa dengan karakter materi, seperti ceramah interaktif, curah pendapat, diskusi kelompok, demonstrasi, simulasi, atau praktik lapangan.',
  },
  {
    code: 'D',
    title: 'Langkah-Langkah Melatih',
    desc: 'Bagi alokasi waktu secara proporsional ke dalam tiga tahap utama: Pengantar (±15% untuk salam, doa, apersepsi, dan tujuan), Inti (±70% untuk eksplorasi dan praktik), serta Evaluasi (±15% untuk umpan balik dan refleksi).',
  },
  {
    code: 'E',
    title: 'Sumber Belajar dan Media',
    desc: 'Sebutkan rujukan resmi (UU No. 12/2010, AD/ART, SK Kwarnas Sisdiklat, Modul Pusdiklatcab Kabupaten Bogor) beserta alat peraga atau perlengkapan praktik yang digunakan.',
  },
  {
    code: 'F',
    title: 'Penilaian',
    desc: 'Jelaskan instrumen penilaian selama proses melatih yang mencakup ranah sikap (observasi keaktifan), pengetahuan (kuis lisan/tulis), dan keterampilan (unjuk kerja/produk).',
  },
];

export const GuideView: React.FC<GuideViewProps> = ({ onBackToEditor }) => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center sm:gap-5">
        <img
          src="/assets/aistudio/logoikhlasbhaktibb_d3df46db.png"
          alt="Logo Korps Pelatih Gerakan Pramuka"
          className="h-16 w-16 shrink-0 object-contain"
          referrerPolicy="no-referrer"
        />
        <div>
          <p className="text-xs font-medium tracking-wide text-[#78350F] uppercase">
            Pusdiklatcab Kabupaten Bogor
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-stone-900">
            Panduan Penyusunan & Pencetakan Rencana Melatih
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-stone-600">
            Struktur formulir pada aplikasi ini disesuaikan langsung dengan format resmi Rencana Melatih Pusdiklatcab Kabupaten Bogor sehingga siap dicetak ke kertas A4 maupun diekspor ke dokumen Word.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {GUIDE_SECTIONS.map((sec) => (
          <div
            key={sec.code}
            className="grid grid-cols-1 gap-3 rounded-xl border border-stone-200 bg-white p-5 sm:grid-cols-[56px_1fr] sm:items-start"
          >
            <div className="font-display text-xl font-bold text-[#5C2D16]">
              {sec.code}.
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-stone-900">
                {sec.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                {sec.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="font-display text-base font-semibold text-stone-900">
          Tips Cetak A4 & Simpan PDF yang Rapi
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-600">
          <li>
            Klik tombol <strong>Cetak / PDF</strong> di pojok kanan atas, lalu pilih tujuan <strong>Simpan sebagai PDF (Save as PDF)</strong> dan ukuran kertas <strong>A4</strong>.
          </li>
          <li>
            Pastikan opsi <em>Headers and footers</em> pada dialog cetak peramban dinonaktifkan agar bagian tepi kertas A4 bersih seperti dokumen resmi.
          </li>
          <li>
            Aktifkan centang <strong>Sertakan Kop Pusdiklatcab Kab. Bogor</strong> pada Editor apabila kursus membutuhkan kop surat resmi di bagian atas halaman.
          </li>
          <li>
            Gunakan tombol <strong>Unduh Word (.doc)</strong> apabila Anda perlu menyunting dokumen lebih lanjut di Microsoft Word atau Google Docs.
          </li>
        </ul>

        <div className="mt-6">
          <button
            type="button"
            onClick={onBackToEditor}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5C2D16] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#462110]"
          >
            <span>Kembali ke Editor Formulir</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
