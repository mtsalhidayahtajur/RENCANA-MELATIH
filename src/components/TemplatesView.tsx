import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRESET_TEMPLATES } from '../data/presets';
import { PresetTemplate } from '../types/rencana';

interface TemplatesViewProps {
  onUseTemplate: (template: PresetTemplate) => void;
}

const CATEGORIES: Array<'Semua' | PresetTemplate['kategori']> = [
  'Semua',
  'KMD',
  'KML',
  'KPD',
  'Karang Pamitran',
  'Standar',
];

export const TemplatesView: React.FC<TemplatesViewProps> = ({
  onUseTemplate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | PresetTemplate['kategori']
  >('Semua');

  const filtered =
    selectedCategory === 'Semua'
      ? PRESET_TEMPLATES
      : PRESET_TEMPLATES.filter((t) => t.kategori === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900">
            Template Rencana Melatih
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-stone-600">
            Pilih contoh rancangan sesi pelatihan Pusdiklatcab Kabupaten Bogor atau mulai dari formulir kosong sesuai format standar PDF.
          </p>
        </div>

        {/* Interactive segmented filter buttons */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-200 bg-white p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#5C2D16] text-white'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => (
          <article
            key={template.id}
            className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 transition-colors hover:border-stone-300"
          >
            <div>
              {/* Quiet unboxed metadata with typographic separator */}
              <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                <span className="text-[#78350F]">{template.kategori}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{template.durasiLabel}</span>
              </div>

              <h2 className="mt-2.5 font-display text-lg font-semibold leading-snug text-stone-900">
                {template.judul}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {template.ringkasan}
              </p>

              {template.data.metode && (
                <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                  <span className="font-medium text-stone-700">Metode: </span>
                  {template.data.metode}
                </p>
              )}
            </div>

            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onUseTemplate(template)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm font-medium text-stone-900 transition-colors hover:border-[#5C2D16] hover:bg-[#5C2D16] hover:text-white whitespace-nowrap"
              >
                <span>Gunakan Template Ini</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
