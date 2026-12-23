import { AiMarksFormat } from '../data/settings';

export type TutorSubjectScope = 'all' | 'maths' | 'science' | 'sst' | 'hindi' | 'english';

export interface TutorDeepLinkRequest {
  question: string;
  subjectHint?: TutorSubjectScope;
  autoSubmit?: boolean;
  nonce: number;
}

export interface TutorAttachment {
  fileName: string;
  mimeType: string;
  dataBase64: string;
  previewUrl?: string;
  sizeLabel: string;
}

export interface TutorStep {
  stepTitle: string;
  detail: string;
}

export interface TutorApiResult {
  inSyllabus: boolean;
  classification: 'class_10_ncert' | 'class_9_or_lower' | 'class_11_or_12' | 'out_of_syllabus';
  subject: string;
  chapter: string;
  answerModeUsed: 'step_by_step' | 'hint';
  refusalMessage?: string;
  suggestedClass10Topics?: string[];
  boardAnswer?: {
    givenOrIntro: string;
    formulaOrPrinciple: string;
    steps: TutorStep[];
    finalAnswer: string;
    boardExamTip: string;
    hints: string[];
  };
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  questionText?: string;
  text: string;
  attachment?: {
    fileName: string;
    mimeType: string;
    previewUrl?: string;
  };
  result?: TutorApiResult;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readBlobAsBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const idx = result.indexOf(',');
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error('FILE_READ_FAILED'));
    reader.readAsDataURL(blob);
  });
}

function compressImageFile(file: File): Promise<{
  mimeType: string;
  dataBase64: string;
  previewUrl: string;
  byteLength: number;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1600;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('CANVAS_UNAVAILABLE'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const outMime = file.type === 'image/png' && file.size < 900 * 1024 ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outMime, 0.85);
        URL.revokeObjectURL(objectUrl);
        const commaIdx = dataUrl.indexOf(',');
        const dataBase64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
        const byteLength = Math.floor((dataBase64.length * 3) / 4);
        resolve({
          mimeType: outMime,
          dataBase64,
          previewUrl: dataUrl,
          byteLength,
        });
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('IMAGE_DECODE_FAILED'));
    };
    img.src = objectUrl;
  });
}

export async function fileToTutorAttachment(file: File): Promise<TutorAttachment> {
  const mime = (file.type || '').toLowerCase();
  const isImage =
    mime.startsWith('image/') || /\.(jpe?g|png|webp|gif)$/i.test(file.name);
  const isPdf = mime === 'application/pdf' || /\.pdf$/i.test(file.name);
  const isTxt = mime === 'text/plain' || /\.txt$/i.test(file.name);

  if (!isImage && !isPdf && !isTxt) {
    throw new Error('केवल फोटो (JPG, PNG, WEBP), PDF या TXT फ़ाइल ही अपलोड की जा सकती है।');
  }

  if (isImage) {
    const compressed = await compressImageFile(file);
    if (compressed.byteLength > 5 * 1024 * 1024) {
      throw new Error('फोटो का आकार बहुत बड़ा है। कृपया 5 MB से छोटी फोटो चुनें।');
    }
    return {
      fileName: file.name || 'question-photo.jpg',
      mimeType: compressed.mimeType,
      dataBase64: compressed.dataBase64,
      previewUrl: compressed.previewUrl,
      sizeLabel: formatFileSize(compressed.byteLength),
    };
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('फ़ाइल का आकार 5 MB से कम होना चाहिए।');
  }

  const finalMime = isPdf ? 'application/pdf' : 'text/plain';
  const dataBase64 = await readBlobAsBase64(file);
  return {
    fileName: file.name || (isPdf ? 'document.pdf' : 'notes.txt'),
    mimeType: finalMime,
    dataBase64,
    sizeLabel: formatFileSize(file.size),
  };
}

export function formatBoardAnswerForCopy(question: string, res: TutorApiResult): string {
  if (!res.inSyllabus || !res.boardAnswer) {
    return res.refusalMessage || '';
  }
  const b = res.boardAnswer;
  const parts: string[] = [
    `प्रश्न: ${question}`,
    `विषय: ${res.subject}${res.chapter ? ` | ${res.chapter}` : ''}`,
    '',
  ];
  if (b.givenOrIntro) parts.push(`दिया गया है / मुख्य तथ्य:\n${b.givenOrIntro}`, '');
  if (b.formulaOrPrinciple) parts.push(`प्रयुक्त सूत्र / नियम:\n${b.formulaOrPrinciple}`, '');
  if (b.steps.length > 0) {
    parts.push('चरणबद्ध हल (NCERT बोर्ड प्रारूप):');
    b.steps.forEach((s, idx) => {
      parts.push(`${idx + 1}. ${s.stepTitle}: ${s.detail}`);
    });
    parts.push('');
  }
  if (b.finalAnswer) parts.push(`अंतिम उत्तर: ${b.finalAnswer}`, '');
  if (b.boardExamTip) parts.push(`बोर्ड परीक्षा टिप: ${b.boardExamTip}`);
  return parts.join('\n');
}

export async function requestSyllabusTutorAnswer(params: {
  question: string;
  subjectHint: TutorSubjectScope;
  answerMode: 'step_by_step' | 'hint';
  marksFormat: AiMarksFormat;
  language: string;
  history: Array<{ role: 'user' | 'assistant'; text: string }>;
  attachment?: TutorAttachment | null;
}): Promise<{ ok: boolean; result?: TutorApiResult; message?: string }> {
  const resp = await fetch('/api/ai/syllabus-tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question: params.question,
      subjectHint: params.subjectHint,
      answerMode: params.answerMode,
      marksFormat: params.marksFormat,
      language: params.language,
      history: params.history,
      ...(params.attachment
        ? {
            attachment: {
              fileName: params.attachment.fileName,
              mimeType: params.attachment.mimeType,
              dataBase64: params.attachment.dataBase64,
            },
          }
        : {}),
    }),
  });

  const data = (await resp.json().catch(() => ({}))) as {
    ok?: boolean;
    result?: TutorApiResult;
    message?: string;
  };

  return {
    ok: Boolean(resp.ok && data.ok && data.result),
    result: data.result,
    message: data.message,
  };
}
