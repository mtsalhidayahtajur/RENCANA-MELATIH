import { RencanaMelatih } from '../types/rencana';

const LOGO_PATH = '/assets/aistudio/logoikhlasbhaktibb_d3df46db.png';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatParagraphs(text: string): string {
  if (!text.trim()) {
    return '<p style="margin:0;color:#666;">&nbsp;</p>';
  }
  return text
    .split('\n')
    .map((line) => `<p style="margin:0 0 4px 0;line-height:1.45;">${escapeHtml(line) || '&nbsp;'}</p>`)
    .join('');
}

async function loadLogoDataUrl(): Promise<string> {
  try {
    const response = await fetch(LOGO_PATH);
    if (!response.ok) return `${window.location.origin}${LOGO_PATH}`;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          resolve(`${window.location.origin}${LOGO_PATH}`);
        }
      };
      reader.onerror = () => resolve(`${window.location.origin}${LOGO_PATH}`);
      reader.readAsDataURL(blob);
    });
  } catch {
    return `${window.location.origin}${LOGO_PATH}`;
  }
}

export async function downloadRencanaAsWord(data: RencanaMelatih): Promise<void> {
  const logoSrc = data.pakaiKop ? await loadLogoDataUrl() : '';

  const kopSection = data.pakaiKop
    ? `
      <table style="width:100%;border-collapse:collapse;border-bottom:3px double #000;margin-bottom:14px;">
        <tr>
          <td style="width:72px;vertical-align:middle;padding-bottom:8px;">
            <img src="${logoSrc}" alt="Logo Pusdiklatcab" width="64" height="64" style="width:64px;height:64px;object-fit:contain;" />
          </td>
          <td style="text-align:center;vertical-align:middle;padding-bottom:8px;">
            <p style="margin:0;font-size:11pt;font-weight:bold;letter-spacing:0.5px;">GERAKAN PRAMUKA</p>
            <p style="margin:2px 0 0 0;font-size:12pt;font-weight:bold;">PUSAT PENDIDIKAN DAN PELATIHAN KEPRAMUKAAN TINGKAT CABANG</p>
            <p style="margin:2px 0 0 0;font-size:11pt;font-weight:bold;">(PUSDIKLATCAB) KABUPATEN BOGOR</p>
            <p style="margin:2px 0 0 0;font-size:9pt;">Sekretariat: Kwartir Cabang Gerakan Pramuka Kabupaten Bogor, Cibinong</p>
          </td>
          <td style="width:72px;padding-bottom:8px;">&nbsp;</td>
        </tr>
      </table>
    `
    : '';

  const signatureImg = data.tandaTanganDataUrl
    ? `<div style="margin:6px 0;"><img src="${data.tandaTanganDataUrl}" alt="Tanda Tangan" style="height:56px;width:auto;" /></div>`
    : `<div style="height:54px;"></div>`;

  const htmlContent = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>Rencana Melatih - ${escapeHtml(data.topik || 'Pusdiklatcab Kab. Bogor')}</title>
      <style>
        @page {
          size: A4;
          margin: 1.6cm 1.8cm 1.6cm 1.8cm;
        }
        body {
          font-family: "Times New Roman", Georgia, serif;
          font-size: 11pt;
          color: #000000;
        }
        table.meta {
          border-collapse: collapse;
          width: 100%;
          margin-bottom: 14px;
        }
        table.meta td {
          padding: 2px 4px;
          vertical-align: top;
          font-size: 11pt;
        }
        .section-title {
          font-weight: bold;
          font-size: 11pt;
          margin: 12px 0 5px 10px;
        }
        .box {
          border: 1px solid #000000;
          padding: 8px 10px;
          min-height: 36px;
          font-size: 10.5pt;
        }
      </style>
    </head>
    <body>
      ${kopSection}
      <h2 style="text-align:center;font-size:12pt;font-weight:bold;margin:0 0 16px 0;">RENCANA MELATIH</h2>

      <table class="meta">
        <tr>
          <td style="width:130px;">Nama</td>
          <td style="width:14px;">:</td>
          <td>${escapeHtml(data.nama || '........................................')}</td>
        </tr>
        <tr>
          <td>Nama Kegiatan</td>
          <td>:</td>
          <td>${escapeHtml(data.namaKegiatan || '..............................................................')}</td>
        </tr>
        <tr>
          <td>Topik</td>
          <td>:</td>
          <td>${escapeHtml(data.topik || '....................................................')}</td>
        </tr>
        <tr>
          <td>Durasi</td>
          <td>:</td>
          <td>${escapeHtml(data.durasi || '........................................')}</td>
        </tr>
      </table>

      <div class="section-title">A. &nbsp; Tujuan</div>
      <div class="box">${formatParagraphs(data.tujuan)}</div>

      <div class="section-title">B. &nbsp; Materi</div>
      <div class="box">${formatParagraphs(data.materi)}</div>

      <div class="section-title">C. &nbsp; Metode</div>
      <div class="box">${formatParagraphs(data.metode)}</div>

      <div class="section-title">D. &nbsp; Langkah-Langkah Melatih</div>
      <div class="box">
        <p style="margin:0 0 4px 0;font-weight:bold;">Pengantar${data.durasiPengantar ? ` (${escapeHtml(data.durasiPengantar)} Menit)` : ''}</p>
        <div style="margin-bottom:10px;">${formatParagraphs(data.pengantar)}</div>

        <p style="margin:0 0 4px 0;font-weight:bold;">Inti${data.durasiInti ? ` (${escapeHtml(data.durasiInti)} Menit)` : ''}</p>
        <div style="margin-bottom:10px;">${formatParagraphs(data.inti)}</div>

        <p style="margin:0 0 4px 0;font-weight:bold;">Evaluasi${data.durasiEvaluasi ? ` (${escapeHtml(data.durasiEvaluasi)} Menit)` : ''}</p>
        <div>${formatParagraphs(data.evaluasi)}</div>
      </div>

      <div class="section-title">E. &nbsp; Sumber Belajar dan Media</div>
      <div class="box">${formatParagraphs(data.sumberBelajar)}</div>

      <div class="section-title">F. &nbsp; Penilaian</div>
      <div class="box">${formatParagraphs(data.penilaian)}</div>

      <table style="width:100%;margin-top:24px;border-collapse:collapse;">
        <tr>
          <td style="width:58%;"></td>
          <td style="width:42%;text-align:left;vertical-align:top;font-size:11pt;">
            <p style="margin:0;">${escapeHtml(data.tempatTanggal || '...................., ....................')}</p>
            <p style="margin:2px 0 0 0;">Pelatih,</p>
            ${signatureImg}
            <p style="margin:0;font-weight:bold;text-decoration:underline;">${escapeHtml(data.nama || '........................................')}</p>
            <p style="margin:2px 0 0 0;">NTA. ${escapeHtml(data.nta || '........................')}</p>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', htmlContent], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = (data.topik || 'rencana-melatih')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.href = url;
  link.download = `Rencana-Melatih-${slug || 'pusdiklatcab-bogor'}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
