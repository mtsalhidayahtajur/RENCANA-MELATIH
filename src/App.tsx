import React, { useEffect, useState } from 'react';
import {
  Check,
  FileDown,
  Printer,
  RotateCcw,
  Save,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ArchiveView } from './components/ArchiveView';
import { DocumentPreview } from './components/DocumentPreview';
import { FormEditor } from './components/FormEditor';
import { GuideView } from './components/GuideView';
import { SignaturePadModal } from './components/SignaturePadModal';
import { TemplatesView } from './components/TemplatesView';
import { createBlankRencana, PRESET_TEMPLATES } from './data/presets';
import { ActiveTab, PresetTemplate, RencanaMelatih } from './types/rencana';
import { downloadRencanaAsWord } from './utils/exportDoc';

const STORAGE_DRAFT_KEY = 'pusdiklatcab_bogor_rencana_draft_v1';
const STORAGE_ARCHIVE_KEY = 'pusdiklatcab_bogor_rencana_archive_v1';

function createInitialDraft(): RencanaMelatih {
  try {
    const saved = localStorage.getItem(STORAGE_DRAFT_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as RencanaMelatih;
      if (parsed && typeof parsed.id === 'string') {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial preset if localStorage is unavailable or corrupt
  }

  const starter = PRESET_TEMPLATES[0];
  return {
    ...starter.data,
    id: `rm-initial-${Date.now()}`,
    tandaTanganDataUrl: null,
    updatedAt: new Date().toISOString(),
  };
}

function loadInitialArchive(): RencanaMelatih[] {
  try {
    const saved = localStorage.getItem(STORAGE_ARCHIVE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed as RencanaMelatih[];
      }
    }
  } catch {
    // Ignore storage parse failure
  }
  return [];
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('editor');
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');
  const [draft, setDraft] = useState<RencanaMelatih>(createInitialDraft);
  const [archive, setArchive] = useState<RencanaMelatih[]>(loadInitialArchive);
  const [previewZoom, setPreviewZoom] = useState<number>(0.88);
  const [isSignatureOpen, setIsSignatureOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Ignore quota errors silently
    }
  }, [draft]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ARCHIVE_KEY, JSON.stringify(archive));
    } catch {
      // Ignore quota errors silently
    }
  }, [archive]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleFieldChange = <K extends keyof RencanaMelatih>(
    field: K,
    value: RencanaMelatih[K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSaveToArchive = () => {
    const nowIso = new Date().toISOString();
    const record: RencanaMelatih = { ...draft, updatedAt: nowIso };
    setDraft(record);
    setArchive((prev) => {
      const idx = prev.findIndex((item) => item.id === record.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = record;
        return next;
      }
      return [record, ...prev];
    });
    showToast('Rencana Melatih tersimpan ke Arsip.');
  };

  const handleResetBlank = () => {
    const blank = createBlankRencana();
    setDraft(blank);
    showToast('Formulir dikosongkan ke lembar baru.');
  };

  const handleUseTemplate = (template: PresetTemplate) => {
    const nextDoc: RencanaMelatih = {
      ...template.data,
      id: crypto.randomUUID ? crypto.randomUUID() : `rm-${Date.now()}`,
      tandaTanganDataUrl: draft.tandaTanganDataUrl,
      updatedAt: new Date().toISOString(),
    };
    setDraft(nextDoc);
    setActiveTab('editor');
    setMobilePane('form');
    showToast(`Template "${template.judul}" dimuat ke Editor.`);
  };

  const handleLoadFromArchive = (item: RencanaMelatih) => {
    setDraft(item);
    setActiveTab('editor');
    setMobilePane('form');
    showToast('Dokumen dibuka di Editor.');
  };

  const handleDuplicateFromArchive = (item: RencanaMelatih) => {
    const copy: RencanaMelatih = {
      ...item,
      id: crypto.randomUUID ? crypto.randomUUID() : `rm-${Date.now()}`,
      topik: item.topik ? `${item.topik} (Salinan)` : 'Salinan Rencana Melatih',
      updatedAt: new Date().toISOString(),
    };
    setArchive((prev) => [copy, ...prev]);
    showToast('Salinan dokumen ditambahkan ke Arsip.');
  };

  const handleDeleteFromArchive = (id: string) => {
    setArchive((prev) => prev.filter((item) => item.id !== id));
    showToast('Dokumen dihapus dari Arsip.');
  };

  const handleImportArchive = (imported: RencanaMelatih[]) => {
    setArchive((prev) => {
      const existingIds = new Set(prev.map((i) => i.id));
      const merged = [...prev];
      for (const item of imported) {
        if (!existingIds.has(item.id)) {
          merged.push(item);
        }
      }
      return merged;
    });
    showToast(`${imported.length} dokumen berhasil diimpor ke Arsip.`);
  };

  const handlePrintPdf = () => {
    if (activeTab !== 'editor') {
      setActiveTab('editor');
      window.setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#1C1917]">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="no-print sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Brand mark + wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('editor')}
            className="inline-flex items-center gap-2.5 text-left font-display text-lg font-bold tracking-tight text-[#451A03] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78350F]"
          >
            <img
              src="/assets/aistudio/logoikhlasbhaktibb_d3df46db.png"
              alt="Logo Pusdiklatcab Kabupaten Bogor"
              className="h-8 w-8 shrink-0 object-contain"
              referrerPolicy="no-referrer"
            />
            <span>Pusdiklatcab Kab. Bogor</span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            {(
              [
                { id: 'editor', label: 'Editor' },
                { id: 'template', label: 'Template' },
                {
                  id: 'arsip',
                  label:
                    archive.length > 0 ? `Arsip (${archive.length})` : 'Arsip',
                },
                { id: 'panduan', label: 'Panduan' },
              ] as Array<{ id: ActiveTab; label: string }>
            ).map((nav) => {
              const active = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setActiveTab(nav.id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#451A03] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#5C2D16]'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-[#5C2D16] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#462110] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row (only below md) */}
        <div className="flex items-center gap-4 overflow-x-auto border-t border-stone-100 px-4 py-2 md:hidden">
          {(
            [
              { id: 'editor', label: 'Editor' },
              { id: 'template', label: 'Template' },
              {
                id: 'arsip',
                label:
                  archive.length > 0 ? `Arsip (${archive.length})` : 'Arsip',
              },
              { id: 'panduan', label: 'Panduan' },
            ] as Array<{ id: ActiveTab; label: string }>
          ).map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setActiveTab(nav.id)}
              className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                activeTab === nav.id
                  ? 'border-b-2 border-[#5C2D16] text-[#451A03]'
                  : 'text-stone-600'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      {activeTab === 'editor' && (
        <main className="mx-auto max-w-[1440px]">
          {/* Workspace Secondary Toolbar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 bg-[#F6F4EF] px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-stone-700">
                  Formulir Rencana Melatih
                </span>
                <span aria-hidden="true">·</span>
                <span>Format A4 Resmi</span>
                {draft.topik && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="max-w-[260px] truncate text-stone-700">
                      {draft.topik}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile/Tablet View Switcher */}
              <div className="flex items-center rounded-lg border border-stone-200 bg-white p-0.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobilePane('form')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    mobilePane === 'form'
                      ? 'bg-[#5C2D16] text-white'
                      : 'text-stone-600'
                  }`}
                >
                  Isi Formulir
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePane('preview')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    mobilePane === 'preview'
                      ? 'bg-[#5C2D16] text-white'
                      : 'text-stone-600'
                  }`}
                >
                  Pratinjau A4
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetBlank}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Kosongkan</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  await downloadRencanaAsWord(draft);
                  showToast('Berkas Word (.doc) sedang diunduh.');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Unduh Word</span>
              </button>

              <button
                type="button"
                onClick={handleSaveToArchive}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#5C2D16]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5C2D16] transition-colors hover:bg-[#5C2D16]/5 whitespace-nowrap shrink-0"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Simpan ke Arsip</span>
              </button>
            </div>
          </div>

          {/* 2-Column Split Workspace: Editor (Left) + Live A4 Document Preview (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(460px,5fr)_minmax(520px,6fr)]">
            {/* Left Pane: Form Editor */}
            <div
              className={`no-print px-4 py-6 sm:px-6 lg:max-h-[calc(100vh-116px)] lg:overflow-y-auto lg:border-r lg:border-stone-200 subtle-scroll ${
                mobilePane === 'form' ? 'block' : 'hidden lg:block'
              }`}
            >
              <FormEditor
                data={draft}
                onChange={handleFieldChange}
                onOpenSignature={() => setIsSignatureOpen(true)}
              />
            </div>

            {/* Right Pane: Live A4 Preview */}
            <div
              className={`bg-[#ECE8DF] px-4 py-6 sm:px-8 lg:max-h-[calc(100vh-116px)] lg:overflow-y-auto subtle-scroll print:block print:bg-white print:p-0 print:max-h-none print:overflow-visible ${
                mobilePane === 'preview' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="no-print mx-auto mb-4 flex max-w-[794px] items-center justify-between gap-4">
                <p className="text-xs font-medium text-stone-600">
                  Pratinjau Dokumen Resmi (A4)
                </p>
                <div className="flex items-center gap-1 rounded-lg border border-stone-300/80 bg-white/90 p-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewZoom((z) => Math.max(0.65, Number((z - 0.1).toFixed(2))))
                    }
                    className="rounded-md p-1.5 text-stone-600 transition-colors hover:bg-stone-100"
                    title="Perkecil pratinjau"
                    aria-label="Perkecil pratinjau"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num min-w-[44px] text-center text-xs font-medium text-stone-700">
                    {Math.round(previewZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewZoom((z) => Math.min(1.1, Number((z + 0.1).toFixed(2))))
                    }
                    className="rounded-md p-1.5 text-stone-600 transition-colors hover:bg-stone-100"
                    title="Perbesar pratinjau"
                    aria-label="Perbesar pratinjau"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <DocumentPreview data={draft} zoom={previewZoom} />
            </div>
          </div>
        </main>
      )}

      {activeTab === 'template' && (
        <main className="no-print">
          <TemplatesView onUseTemplate={handleUseTemplate} />
        </main>
      )}

      {activeTab === 'arsip' && (
        <main className="no-print">
          <ArchiveView
            items={archive}
            activeId={draft.id}
            onLoad={handleLoadFromArchive}
            onDuplicate={handleDuplicateFromArchive}
            onDelete={handleDeleteFromArchive}
            onCreateNew={() => {
              handleResetBlank();
              setActiveTab('editor');
              setMobilePane('form');
            }}
            onImportAll={handleImportArchive}
          />
        </main>
      )}

      {activeTab === 'panduan' && (
        <main className="no-print">
          <GuideView onBackToEditor={() => setActiveTab('editor')} />
        </main>
      )}

      {/* Signature Modal */}
      <SignaturePadModal
        isOpen={isSignatureOpen}
        initialDataUrl={draft.tandaTanganDataUrl}
        onClose={() => setIsSignatureOpen(false)}
        onSave={(dataUrl) => {
          handleFieldChange('tandaTanganDataUrl', dataUrl);
          if (dataUrl) showToast('Tanda tangan diterapkan ke dokumen.');
        }}
      />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-lg border border-stone-700 bg-stone-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
