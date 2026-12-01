import React from 'react';
import { RencanaMelatih } from '../types/rencana';

interface DocumentPreviewProps {
  data: RencanaMelatih;
  zoom?: number;
}

const PlaceholderDots: React.FC<{ dots?: string }> = ({
  dots = '........................................',
}) => <span className="text-stone-400">{dots}</span>;

const MultilineContent: React.FC<{ value: string; minLines?: number }> = ({
  value,
  minLines = 2,
}) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return (
      <div
        className="text-stone-300 select-none"
        style={{ minHeight: `${minLines * 1.45}em` }}
        aria-hidden="true"
      >
        &nbsp;
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {value.split('\n').map((line, index) => (
        <p key={index} className="leading-[1.48] whitespace-pre-wrap break-words">
          {line || '\u00A0'}
        </p>
      ))}
    </div>
  );
};

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  data,
  zoom = 1,
}) => {
  return (
    <div className="print-only-container flex justify-center">
      <div
        className="print-sheet font-doc w-full max-w-[794px] bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.08),0_12px_32px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/90 transition-transform duration-150"
        style={{
          padding: '48px 56px 56px 56px',
          transform: zoom !== 1 ? `scale(${zoom})` : undefined,
          transformOrigin: 'top center',
        }}
      >
        {/* Optional Institutional Kop Surat Pusdiklatcab Kab. Bogor */}
        {data.pakaiKop && (
          <div className="mb-5 border-b-[3px] border-double border-black pb-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center">
                <img
                  src="/assets/aistudio/logoikhlasbhaktibb_d3df46db.png"
                  alt="Logo Korps Pelatih Gerakan Pramuka"
                  className="h-16 w-16 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 text-center">
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase">
                  Gerakan Pramuka
                </p>
                <p className="mt-0.5 text-[13px] font-bold tracking-wide uppercase">
                  Pusat Pendidikan dan Pelatihan Kepramukaan Tingkat Cabang
                </p>
                <p className="text-[12.5px] font-bold tracking-wide uppercase">
                  (Pusdiklatcab) Kabupaten Bogor
                </p>
                <p className="mt-0.5 text-[10px] text-stone-700">
                  Sekretariat: Kwartir Cabang Gerakan Pramuka Kabupaten Bogor, Cibinong
                </p>
              </div>
              <div className="h-16 w-16 shrink-0" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Document Main Title matching PDF */}
        <h1 className="mb-6 text-center text-[15px] font-bold tracking-[0.04em] text-black uppercase">
          RENCANA MELATIH
        </h1>

        {/* Metadata Block matching exact PDF alignment */}
        <div className="mb-5 space-y-1 text-[13.5px] leading-[1.45]">
          <div className="grid grid-cols-[120px_14px_1fr] items-baseline">
            <span>Nama</span>
            <span>:</span>
            <span className="font-medium">
              {data.nama.trim() || <PlaceholderDots dots="……………………………" />}
            </span>
          </div>
          <div className="grid grid-cols-[120px_14px_1fr] items-baseline">
            <span>Nama Kegiatan</span>
            <span>:</span>
            <span>
              {data.namaKegiatan.trim() || (
                <PlaceholderDots dots="…………………………………………………" />
              )}
            </span>
          </div>
          <div className="grid grid-cols-[120px_14px_1fr] items-baseline">
            <span>Topik</span>
            <span>:</span>
            <span>
              {data.topik.trim() || <PlaceholderDots dots="………………………………………" />}
            </span>
          </div>
          <div className="grid grid-cols-[120px_14px_1fr] items-baseline">
            <span>Durasi</span>
            <span>:</span>
            <span>
              {data.durasi.trim() || <PlaceholderDots dots="…………………………………" />}
            </span>
          </div>
        </div>

        {/* Section A. Tujuan */}
        <div className="mb-4 print-avoid-break">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            A. <span className="inline-block w-2" /> Tujuan
          </h2>
          <div className="border border-black px-3.5 py-2.5 text-[13px]">
            <MultilineContent value={data.tujuan} minLines={2} />
          </div>
        </div>

        {/* Section B. Materi */}
        <div className="mb-4 print-avoid-break">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            B. <span className="inline-block w-2" /> Materi
          </h2>
          <div className="border border-black px-3.5 py-2.5 text-[13px]">
            <MultilineContent value={data.materi} minLines={2} />
          </div>
        </div>

        {/* Section C. Metode */}
        <div className="mb-4 print-avoid-break">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            C. <span className="inline-block w-2" /> Metode
          </h2>
          <div className="border border-black px-3.5 py-2.5 text-[13px]">
            <MultilineContent value={data.metode} minLines={1} />
          </div>
        </div>

        {/* Section D. Langkah-Langkah Melatih */}
        <div className="mb-4">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            D. <span className="inline-block w-2" /> Langkah-Langkah Melatih
          </h2>
          <div className="border border-black px-3.5 py-3 text-[13px]">
            <div className="mb-3.5">
              <p className="mb-1 font-bold">
                Pengantar
                {data.durasiPengantar.trim() ? (
                  <span className="font-normal text-stone-700">
                    {' '}
                    ({data.durasiPengantar.trim()} Menit)
                  </span>
                ) : null}
              </p>
              <MultilineContent value={data.pengantar} minLines={2} />
            </div>

            <div className="mb-3.5">
              <p className="mb-1 font-bold">
                Inti
                {data.durasiInti.trim() ? (
                  <span className="font-normal text-stone-700">
                    {' '}
                    ({data.durasiInti.trim()} Menit)
                  </span>
                ) : null}
              </p>
              <MultilineContent value={data.inti} minLines={3} />
            </div>

            <div>
              <p className="mb-1 font-bold">
                Evaluasi
                {data.durasiEvaluasi.trim() ? (
                  <span className="font-normal text-stone-700">
                    {' '}
                    ({data.durasiEvaluasi.trim()} Menit)
                  </span>
                ) : null}
              </p>
              <MultilineContent value={data.evaluasi} minLines={2} />
            </div>
          </div>
        </div>

        {/* Section E. Sumber Belajar dan Media */}
        <div className="mb-4 print-avoid-break">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            E. <span className="inline-block w-2" /> Sumber Belajar dan Media
          </h2>
          <div className="border border-black px-3.5 py-2.5 text-[13px]">
            <MultilineContent value={data.sumberBelajar} minLines={2} />
          </div>
        </div>

        {/* Section F. Penilaian */}
        <div className="mb-6 print-avoid-break">
          <h2 className="mb-1.5 pl-4 text-[13.5px] font-bold">
            F. <span className="inline-block w-2" /> Penilaian
          </h2>
          <div className="border border-black px-3.5 py-2.5 text-[13px]">
            <MultilineContent value={data.penilaian} minLines={2} />
          </div>
        </div>

        {/* Signature Block matching PDF bottom right */}
        <div className="mt-7 flex justify-end print-avoid-break">
          <div className="w-[240px] text-[13.5px] leading-[1.45]">
            <p>
              {data.tempatTanggal.trim() || (
                <PlaceholderDots dots="…………………, …………….." />
              )}
            </p>
            <p>Pelatih,</p>
            <div className="my-1.5 flex h-16 items-center">
              {data.tandaTanganDataUrl ? (
                <img
                  src={data.tandaTanganDataUrl}
                  alt="Tanda tangan pelatih"
                  className="max-h-16 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : null}
            </div>
            <p className="font-bold">
              {data.nama.trim() || <PlaceholderDots dots="…………………………" />}
            </p>
            <p>
              NTA.{' '}
              {data.nta.trim() || <PlaceholderDots dots="…………………" />}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
