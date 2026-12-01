import React, { useRef, useState } from 'react';
import {
  Copy,
  Download,
  FilePlus2,
  FolderOpen,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { RencanaMelatih } from '../types/rencana';

interface ArchiveViewProps {
  items: RencanaMelatih[];
  activeId: string;
  onLoad: (item: RencanaMelatih) => void;
  onDuplicate: (item: RencanaMelatih) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
  onImportAll: (items: RencanaMelatih[]) => void;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  items,
  activeId,
  onLoad,
  onDuplicate,
  onDelete,
  onCreateNew,
  onImportAll,
}) => {
  const [query, setQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.topik.toLowerCase().includes(q) ||
      item.namaKegiatan.toLowerCase().includes(q) ||
      item.nama.toLowerCase().includes(q)
    );
  });

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arsip-rencana-melatih-pusdiklatcab-bogor.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          setImportError('Format berkas JSON tidak valid (harus berupa daftar arsip).');
          return;
        }
        const validItems = parsed.filter(
          (entry) =>
            entry &&
            typeof entry === 'object' &&
            typeof entry.id === 'string' &&
            typeof entry.topik === 'string'
        ) as RencanaMelatih[];
        if (validItems.length === 0) {
          setImportError('Tidak ditemukan data Rencana Melatih yang valid dalam berkas.');
          return;
        }
        onImportAll(validItems);
      } catch {
        setImportError('Gagal membaca berkas JSON. Pastikan berkas tidak rusak.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const formatTanggal = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900">
            Arsip Rencana Melatih
          </h1>
          <p className="mt-1.5 text-sm text-stone-600">
            Dokumen tersimpan di peramban perangkat ini. Anda juga dapat mencadangkan atau memulihkan arsip melalui berkas JSON.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5" />
            Impor JSON
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            disabled={items.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            Cadangkan JSON
          </button>
          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5C2D16] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#462110] whitespace-nowrap shrink-0"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Buat Baru
          </button>
        </div>
      </div>

      {importError && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {importError}
        </div>
      )}

      {/* Search bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik, nama kegiatan, atau pelatih..."
            className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#5C2D16] focus:outline-none focus:ring-2 focus:ring-[#5C2D16]/15"
          />
        </div>
        <p className="font-mono-num text-xs text-stone-500">
          {filtered.length} dari {items.length} dokumen tersimpan
        </p>
      </div>

      {/* Empty state or list */}
      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-stone-200 bg-white px-6 py-16 text-center">
          <p className="font-display text-base font-semibold text-stone-900">
            Belum ada Rencana Melatih di arsip
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-stone-600">
            Simpan dokumen dari halaman Editor untuk mengaksesnya kembali kapan saja saat melatih di Pusdiklatcab Kabupaten Bogor.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#5C2D16] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#462110]"
          >
            <FilePlus2 className="h-4 w-4" />
            Buat Rencana Melatih Pertama
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-stone-200 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-stone-700">
            Tidak ada dokumen yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="divide-y divide-stone-200">
            {filtered.map((item) => {
              const isCurrent = item.id === activeId;
              const isConfirming = confirmDeleteId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-stone-50/70 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span>{item.namaKegiatan || 'Kegiatan belum diisi'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">
                        {item.durasi || 'Durasi belum diisi'}
                      </span>
                      {isCurrent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#78350F]">
                            Sedang dibuka di Editor
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-1 truncate font-display text-base font-semibold text-stone-900">
                      {item.topik || 'Tanpa Judul Topik'}
                    </h2>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span>Pelatih: {item.nama || 'Belum diisi'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">
                        Diperbarui {formatTanggal(item.updatedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLoad(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-800 transition-colors hover:border-[#5C2D16] hover:bg-[#5C2D16] hover:text-white whitespace-nowrap"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      Buka
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicate(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 whitespace-nowrap"
                      title="Duplikasi dokumen"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Duplikat
                    </button>

                    {isConfirming ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-700 whitespace-nowrap"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-stone-200 px-2.5 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 whitespace-nowrap"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="inline-flex items-center justify-center rounded-lg border border-stone-200 bg-white p-2 text-stone-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        title="Hapus dari arsip"
                        aria-label="Hapus dari arsip"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
