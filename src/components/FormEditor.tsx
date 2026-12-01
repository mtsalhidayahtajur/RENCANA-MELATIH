import React from 'react';
import { PenTool, Plus, Trash2 } from 'lucide-react';
import {
  JENIS_KEGIATAN_SUGGESTIONS,
  METODE_SUGGESTIONS,
  SUMBER_MEDIA_SUGGESTIONS,
} from '../data/presets';
import { RencanaMelatih } from '../types/rencana';

interface FormEditorProps {
  data: RencanaMelatih;
  onChange: <K extends keyof RencanaMelatih>(
    field: K,
    value: RencanaMelatih[K]
  ) => void;
  onOpenSignature: () => void;
}

export const FormEditor: React.FC<FormEditorProps> = ({
  data,
  onChange,
  onOpenSignature,
}) => {
  const toggleMetodeChip = (methodName: string) => {
    const currentList = data.metode
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const exists = currentList.some(
      (item) => item.toLowerCase() === methodName.toLowerCase()
    );

    let nextList: string[];
    if (exists) {
      nextList = currentList.filter(
        (item) => item.toLowerCase() !== methodName.toLowerCase()
      );
    } else {
      nextList = [...currentList, methodName];
    }
    onChange('metode', nextList.join(', '));
  };

  const appendSumberMedia = (item: string) => {
    const lines = data.sumberBelajar
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const alreadyExists = lines.some((l) =>
      l.toLowerCase().includes(item.toLowerCase())
    );
    if (alreadyExists) return;
    const nextNumber = lines.length + 1;
    const nextContent =
      lines.length > 0
        ? `${data.sumberBelajar.trimEnd()}\n${nextNumber}. ${item}`
        : `1. ${item}`;
    onChange('sumberBelajar', nextContent);
  };

  const totalMenit =
    (parseInt(data.durasiPengantar, 10) || 0) +
    (parseInt(data.durasiInti, 10) || 0) +
    (parseInt(data.durasiEvaluasi, 10) || 0);

  return (
    <div className="space-y-7 pb-10">
      {/* Section 0: Pengaturan Kop & Identitas Pelatih */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-stone-900">
              Identitas Pelatih & Kegiatan
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              Data utama yang tercetak pada bagian atas dan pengesahan formulir.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-stone-700 select-none">
            <input
              type="checkbox"
              checked={data.pakaiKop}
              onChange={(e) => onChange('pakaiKop', e.target.checked)}
              className="h-4 w-4 rounded border-stone-300 accent-[#5C2D16]"
            />
            <span>Sertakan Kop Pusdiklatcab Kab. Bogor</span>
          </label>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="field-nama"
              className="mb-1.5 block text-xs font-medium text-stone-700"
            >
              Nama Pelatih
            </label>
            <input
              id="field-nama"
              type="text"
              value={data.nama}
              onChange={(e) => onChange('nama', e.target.value)}
              placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Pd."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-nta"
              className="mb-1.5 block text-xs font-medium text-stone-700"
            >
              Nomor Tanda Anggota (NTA)
            </label>
            <input
              id="field-nta"
              type="text"
              value={data.nta}
              onChange={(e) => onChange('nta', e.target.value)}
              placeholder="Contoh: 0901.0042.1978"
              className="font-mono-num w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div className="sm:col-span-2">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="field-kegiatan"
                className="block text-xs font-medium text-stone-700"
              >
                Nama Kegiatan / Kursus
              </label>
              <select
                aria-label="Pilih cepat nama kegiatan"
                value=""
                onChange={(e) => {
                  if (e.target.value) onChange('namaKegiatan', e.target.value);
                }}
                className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs text-stone-700 focus:border-[#5C2D16] focus:outline-none"
              >
                <option value="">Isi cepat jenis kursus...</option>
                {JENIS_KEGIATAN_SUGGESTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <input
              id="field-kegiatan"
              type="text"
              value={data.namaKegiatan}
              onChange={(e) => onChange('namaKegiatan', e.target.value)}
              placeholder="Contoh: Kursus Pembina Pramuka Mahir Tingkat Dasar (KMD)"
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-topik"
              className="mb-1.5 block text-xs font-medium text-stone-700"
            >
              Topik / Pokok Bahasan
            </label>
            <input
              id="field-topik"
              type="text"
              value={data.topik}
              onChange={(e) => onChange('topik', e.target.value)}
              placeholder="Contoh: Prinsip Dasar & Metode Kepramukaan"
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-durasi"
              className="mb-1.5 block text-xs font-medium text-stone-700"
            >
              Durasi Pertemuan
            </label>
            <input
              id="field-durasi"
              type="text"
              value={data.durasi}
              onChange={(e) => onChange('durasi', e.target.value)}
              placeholder="Contoh: 2 x 45 Menit (90 Menit)"
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-tempat-tanggal"
              className="mb-1.5 block text-xs font-medium text-stone-700"
            >
              Tempat & Tanggal Pengesahan
            </label>
            <input
              id="field-tempat-tanggal"
              type="text"
              value={data.tempatTanggal}
              onChange={(e) => onChange('tempatTanggal', e.target.value)}
              placeholder="Contoh: Cibinong, 1 Desember 2026"
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-medium text-stone-700">
              Tanda Tangan Pelatih
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenSignature}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap"
              >
                <PenTool className="h-4 w-4 text-[#5C2D16]" />
                {data.tandaTanganDataUrl ? 'Ubah Tanda Tangan' : 'Bubuhkan Tanda Tangan'}
              </button>
              {data.tandaTanganDataUrl && (
                <button
                  type="button"
                  onClick={() => onChange('tandaTanganDataUrl', null)}
                  className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2.5 text-stone-600 transition-colors hover:bg-red-50 hover:text-red-700"
                  title="Hapus tanda tangan"
                  aria-label="Hapus tanda tangan"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section A, B, C */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <h2 className="border-b border-stone-200 pb-3 font-display text-base font-semibold text-stone-900">
          Komponen Perencanaan (A – C)
        </h2>

        <div className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="field-tujuan"
              className="mb-1.5 block text-sm font-semibold text-stone-900"
            >
              A. Tujuan
            </label>
            <textarea
              id="field-tujuan"
              rows={3}
              value={data.tujuan}
              onChange={(e) => onChange('tujuan', e.target.value)}
              placeholder="Rumuskan tujuan pembelajaran yang terukur (contoh: 1. Peserta mampu menjelaskan...)"
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-materi"
              className="mb-1.5 block text-sm font-semibold text-stone-900"
            >
              B. Materi
            </label>
            <textarea
              id="field-materi"
              rows={3}
              value={data.materi}
              onChange={(e) => onChange('materi', e.target.value)}
              placeholder="Tuliskan pokok-pokok materi yang akan disampaikan..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          <div>
            <label
              htmlFor="field-metode"
              className="mb-1.5 block text-sm font-semibold text-stone-900"
            >
              C. Metode
            </label>
            <textarea
              id="field-metode"
              rows={2}
              value={data.metode}
              onChange={(e) => onChange('metode', e.target.value)}
              placeholder="Pilih metode di bawah atau ketik langsung metode melatih..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {METODE_SUGGESTIONS.map((method) => {
                const isActive = data.metode
                  .toLowerCase()
                  .includes(method.toLowerCase());
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => toggleMetodeChip(method)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-[#5C2D16] bg-[#5C2D16] text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Langkah-Langkah Melatih */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <h2 className="font-display text-base font-semibold text-stone-900">
              D. Langkah-Langkah Melatih
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              Susun tahapan Pengantar, Inti, dan Evaluasi secara sistematis.
            </p>
          </div>
          {totalMenit > 0 && (
            <div className="font-mono-num text-xs font-medium text-stone-700">
              Total Alokasi: {totalMenit} Menit
            </div>
          )}
        </div>

        <div className="mt-5 space-y-5">
          {/* Pengantar */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <label
                htmlFor="field-pengantar"
                className="text-sm font-semibold text-stone-900"
              >
                1. Pengantar
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Alokasi waktu pengantar dalam menit"
                  type="number"
                  min={0}
                  max={600}
                  value={data.durasiPengantar}
                  onChange={(e) => onChange('durasiPengantar', e.target.value)}
                  placeholder="15"
                  className="font-mono-num w-16 rounded-md border border-stone-300 px-2 py-1 text-right text-xs text-stone-900 focus:border-[#5C2D16] focus:outline-none"
                />
                <span className="text-xs text-stone-500">menit</span>
              </div>
            </div>
            <textarea
              id="field-pengantar"
              rows={3}
              value={data.pengantar}
              onChange={(e) => onChange('pengantar', e.target.value)}
              placeholder="Salam Pramuka, doa, ice breaking, apersepsi, penyampaian tujuan sesi..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          {/* Inti */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <label
                htmlFor="field-inti"
                className="text-sm font-semibold text-stone-900"
              >
                2. Inti
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Alokasi waktu inti dalam menit"
                  type="number"
                  min={0}
                  max={600}
                  value={data.durasiInti}
                  onChange={(e) => onChange('durasiInti', e.target.value)}
                  placeholder="60"
                  className="font-mono-num w-16 rounded-md border border-stone-300 px-2 py-1 text-right text-xs text-stone-900 focus:border-[#5C2D16] focus:outline-none"
                />
                <span className="text-xs text-stone-500">menit</span>
              </div>
            </div>
            <textarea
              id="field-inti"
              rows={5}
              value={data.inti}
              onChange={(e) => onChange('inti', e.target.value)}
              placeholder="Eksplorasi materi, kerja kelompok, simulasi/praktik, presentasi, dan penguatan pelatih..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>

          {/* Evaluasi */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <label
                htmlFor="field-evaluasi"
                className="text-sm font-semibold text-stone-900"
              >
                3. Evaluasi
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Alokasi waktu evaluasi dalam menit"
                  type="number"
                  min={0}
                  max={600}
                  value={data.durasiEvaluasi}
                  onChange={(e) => onChange('durasiEvaluasi', e.target.value)}
                  placeholder="15"
                  className="font-mono-num w-16 rounded-md border border-stone-300 px-2 py-1 text-right text-xs text-stone-900 focus:border-[#5C2D16] focus:outline-none"
                />
                <span className="text-xs text-stone-500">menit</span>
              </div>
            </div>
            <textarea
              id="field-evaluasi"
              rows={3}
              value={data.evaluasi}
              onChange={(e) => onChange('evaluasi', e.target.value)}
              placeholder="Kuis/tanya jawab penguatan, refleksi peserta, kesimpulan, dan penutupan sesi..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>
        </div>
      </section>

      {/* Section E & F */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <h2 className="border-b border-stone-200 pb-3 font-display text-base font-semibold text-stone-900">
          Sumber Belajar, Media & Penilaian (E – F)
        </h2>

        <div className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="field-sumber"
              className="mb-1.5 block text-sm font-semibold text-stone-900"
            >
              E. Sumber Belajar dan Media
            </label>
            <textarea
              id="field-sumber"
              rows={3}
              value={data.sumberBelajar}
              onChange={(e) => onChange('sumberBelajar', e.target.value)}
              placeholder="Tuliskan referensi regulasi/modul serta media dan alat bantu melatih..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SUMBER_MEDIA_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => appendSumberMedia(item)}
                  className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-100"
                >
                  <Plus className="h-3 w-3 text-[#5C2D16]" />
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="field-penilaian"
              className="mb-1.5 block text-sm font-semibold text-stone-900"
            >
              F. Penilaian
            </label>
            <textarea
              id="field-penilaian"
              rows={3}
              value={data.penilaian}
              onChange={(e) => onChange('penilaian', e.target.value)}
              placeholder="Jelaskan aspek penilaian sikap, pengetahuan, dan keterampilan serta teknik instrumennya..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
