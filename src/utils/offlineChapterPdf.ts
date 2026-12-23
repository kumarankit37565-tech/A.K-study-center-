export interface OfflinePdfExportOptions {
  chapterId: string;
  title: string;
  pdfPagesDir: string;
  totalPages: number;
  onProgress?: (loaded: number, total: number) => void;
}

interface EncodedPageImage {
  width: number;
  height: number;
  jpegBytes: Uint8Array;
}

const ASCII = new TextEncoder();

function concatChunks(chunks: Uint8Array[]): Uint8Array {
  let totalLen = 0;
  for (const chunk of chunks) {
    totalLen += chunk.byteLength;
  }
  const merged = new Uint8Array(totalLen);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load page: ${src}`));
    img.src = src;
  });
}

function canvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality = 0.84
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Canvas JPEG export failed'));
          return;
        }
        blob
          .arrayBuffer()
          .then((buf) => resolve(new Uint8Array(buf)))
          .catch(reject);
      },
      'image/jpeg',
      quality
    );
  });
}

async function renderWebpToJpeg(src: string): Promise<EncodedPageImage> {
  const img = await loadImage(src);
  const srcW = img.naturalWidth || 800;
  const srcH = img.naturalHeight || 1100;
  const maxW = 1150;
  const scale = srcW > maxW ? maxW / srcW : 1;
  const width = Math.max(1, Math.round(srcW * scale));
  const height = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas unavailable');
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const jpegBytes = await canvasToJpegBytes(canvas, 0.84);
  return { width, height, jpegBytes };
}

function buildPdfDocument(pages: EncodedPageImage[]): Blob {
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let cursor = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    cursor += bytes.byteLength;
  };
  const pushStr = (str: string) => {
    pushBytes(ASCII.encode(str));
  };
  const startObj = (id: number) => {
    offsets[id] = cursor;
    pushStr(`${id} 0 obj\n`);
  };
  const endObj = () => {
    pushStr('\nendobj\n');
  };

  // PDF 1.4 binary header
  pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  // 2: Pages root
  const kidsRefs: string[] = [];
  for (let i = 0; i < pages.length; i += 1) {
    kidsRefs.push(`${3 + i * 3} 0 R`);
  }
  startObj(2);
  pushStr(`<< /Type /Pages /Kids [${kidsRefs.join(' ')}] /Count ${pages.length} >>`);
  endObj();

  // Page + Content + JPEG XObject triplets
  for (let i = 0; i < pages.length; i += 1) {
    const page = pages[i];
    const pageObjId = 3 + i * 3;
    const contentObjId = 4 + i * 3;
    const imgObjId = 5 + i * 3;

    const ptW = 595.28;
    const ptH = Math.round(((ptW * page.height) / page.width) * 100) / 100;

    startObj(pageObjId);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im1 ${imgObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>`
    );
    endObj();

    const streamBody = `q\n${ptW} 0 0 ${ptH} 0 0 cm\n/Im1 Do\nQ\n`;
    startObj(contentObjId);
    pushStr(`<< /Length ${streamBody.length} >>\nstream\n${streamBody}endstream`);
    endObj();

    startObj(imgObjId);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpegBytes.byteLength} >>\nstream\n`
    );
    pushBytes(page.jpegBytes);
    pushStr('\nendstream');
    endObj();
  }

  const xrefOffset = cursor;
  const totalObjects = 2 + pages.length * 3 + 1;
  pushStr(`xref\n0 ${totalObjects}\n`);
  pushStr('0000000000 65535 f \n');
  for (let id = 1; id < totalObjects; id += 1) {
    const off = String(offsets[id]).padStart(10, '0');
    pushStr(`${off} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const merged = concatChunks(chunks);
  const buffer = merged.buffer.slice(
    merged.byteOffset,
    merged.byteOffset + merged.byteLength
  ) as ArrayBuffer;
  return new Blob([buffer], { type: 'application/pdf' });
}

export async function downloadChapterOfflinePdf({
  chapterId,
  title,
  pdfPagesDir,
  totalPages,
  onProgress,
}: OfflinePdfExportOptions): Promise<void> {
  const encodedPages: EncodedPageImage[] = [];

  for (let idx = 1; idx <= totalPages; idx += 1) {
    const padded = String(idx).padStart(2, '0');
    const src = `${pdfPagesDir}/p${padded}.webp`;
    const encoded = await renderWebpToJpeg(src);
    encodedPages.push(encoded);
    onProgress?.(idx, totalPages);
  }

  const pdfBlob = buildPdfDocument(encodedPages);
  const safeBase = `${chapterId}-${title}`
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, '-')
    .slice(0, 72);
  const filename = `${safeBase || chapterId}.pdf`;

  const url = URL.createObjectURL(pdfBlob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}
