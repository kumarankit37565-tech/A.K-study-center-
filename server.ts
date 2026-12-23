import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import http from 'http';
import path from 'path';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import {
  isGeminiConfigured,
  runSyllabusTutor,
  type SyllabusTutorRequest,
} from './server/syllabusTutor.ts';

interface AccountProfile {
  name: string;
  username: string;
  email: string;
  createdAt: string;
  lastLoginAt: string;
}

interface StoredAccountRecord {
  profile: AccountProfile;
  pinSalt?: string;
  pinHash?: string;
  settings: Record<string, unknown> | null;
  completedChapters: string[];
  quizHistory: unknown[];
  studyTasks: unknown[] | null;
  updatedAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.ak-data');
const ACCOUNTS_FILE = path.join(DATA_DIR, 'accounts.json');
const NOTIFY_SETTINGS_FILE = path.join(DATA_DIR, 'notify-settings.json');
const DEFAULT_OWNER_EMAIL = 'kumarankit37565@gmail.com';
const VALID_FEEDBACK_CATEGORIES = new Set(['suggestion', 'complaint', 'bug', 'other']);
const CATEGORY_HINDI_MAP: Record<string, string> = {
  suggestion: 'सुझाव',
  complaint: 'शिकायत / दिक्कत',
  bug: 'तकनीकी समस्या',
  other: 'अन्य',
};

interface NotifySettings {
  enabled: boolean;
  updatedAt: string;
}

const ipNotifyBuckets = new Map<string, number[]>();
const ipAiBuckets = new Map<string, number[]>();
const recentFeedbackIds: string[] = [];
const recentFeedbackIdSet = new Set<string>();

function readFirebaseApiKey(): string {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return '';
    const raw = fs.readFileSync(cfgPath, 'utf8');
    const parsed = JSON.parse(raw) as { apiKey?: unknown };
    return typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '';
  } catch {
    return '';
  }
}

function getOwnerNotifyEmail(): string {
  const raw = (process.env.NOTIFY_OWNER_EMAIL || '').trim().toLowerCase();
  return isValidEmail(raw) ? raw : DEFAULT_OWNER_EMAIL;
}

function readNotifySettings(): NotifySettings {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(NOTIFY_SETTINGS_FILE)) {
      const initial: NotifySettings = { enabled: true, updatedAt: new Date().toISOString() };
      fs.writeFileSync(NOTIFY_SETTINGS_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(NOTIFY_SETTINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<NotifySettings>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return { enabled: true, updatedAt: new Date().toISOString() };
  }
}

function writeNotifySettings(enabled: boolean): NotifySettings {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const next: NotifySettings = { enabled, updatedAt: new Date().toISOString() };
  const tmpFile = `${NOTIFY_SETTINGS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), 'utf8');
  fs.renameSync(tmpFile, NOTIFY_SETTINGS_FILE);
  return next;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(raw: string): string {
  return raw.replace(/[\r\n\t]+/g, ' ').trim();
}

function getSafeAppUrl(): string {
  const raw = (process.env.APP_URL || '').trim();
  if (!raw || raw === 'MY_APP_URL') return '';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function getEmailProviderInfo(): {
  configured: boolean;
  provider: 'resend' | 'smtp' | 'none';
  ownerEmail: string;
} {
  const ownerEmail = getOwnerNotifyEmail();
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    return { configured: true, provider: 'resend', ownerEmail };
  }
  const smtpUser = (process.env.SMTP_USER || ownerEmail).trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  if (smtpUser && smtpPass) {
    return { configured: true, provider: 'smtp', ownerEmail };
  }
  return { configured: false, provider: 'none', ownerEmail };
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxReqs = 8;
  const prev = (ipNotifyBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (prev.length >= maxReqs) {
    ipNotifyBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipNotifyBuckets.set(ip, prev);
  if (ipNotifyBuckets.size > 500) {
    const oldestKey = ipNotifyBuckets.keys().next().value;
    if (oldestKey) ipNotifyBuckets.delete(oldestKey);
  }
  return true;
}

function checkAiRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 5 * 60 * 1000;
  const maxReqs = 24;
  const prev = (ipAiBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (prev.length >= maxReqs) {
    ipAiBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipAiBuckets.set(ip, prev);
  if (ipAiBuckets.size > 500) {
    const oldestKey = ipAiBuckets.keys().next().value;
    if (oldestKey) ipAiBuckets.delete(oldestKey);
  }
  return true;
}

function rememberFeedbackId(id: string): boolean {
  if (recentFeedbackIdSet.has(id)) return false;
  recentFeedbackIdSet.add(id);
  recentFeedbackIds.push(id);
  if (recentFeedbackIds.length > 500) {
    const evicted = recentFeedbackIds.shift();
    if (evicted) recentFeedbackIdSet.delete(evicted);
  }
  return true;
}

async function verifyFirebaseOwnerRequest(
  req: Request
): Promise<{ ok: boolean; email?: string; status?: number; error?: string }> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'MISSING_AUTH_TOKEN' };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) {
    return { ok: false, status: 401, error: 'INVALID_AUTH_TOKEN' };
  }
  const apiKey = readFirebaseApiKey();
  if (!apiKey) {
    return { ok: false, status: 500, error: 'FIREBASE_CONFIG_MISSING' };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) {
      return { ok: false, status: 401, error: 'TOKEN_VERIFICATION_FAILED' };
    }
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    const email = (user?.email || '').trim().toLowerCase();
    const expectedOwner = getOwnerNotifyEmail().toLowerCase();
    if (!user || user.emailVerified !== true || (email !== expectedOwner && email !== DEFAULT_OWNER_EMAIL)) {
      return { ok: false, status: 403, error: 'OWNER_ONLY' };
    }
    return { ok: true, email };
  } catch {
    return { ok: false, status: 502, error: 'AUTH_LOOKUP_ERROR' };
  }
}

async function sendOwnerNotificationEmail(payload: {
  feedbackId: string;
  category: string;
  message: string;
  senderName: string;
  senderUsername: string;
  senderEmail: string;
  isTest?: boolean;
}): Promise<{ sent: boolean; provider: 'resend' | 'smtp' | 'none'; reason?: string }> {
  const info = getEmailProviderInfo();
  if (!info.configured) {
    return { sent: false, provider: 'none', reason: 'EMAIL_NOT_CONFIGURED' };
  }

  const categoryLabel = CATEGORY_HINDI_MAP[payload.category] || 'सुझाव';
  const cleanName = stripHeaderBreaks(payload.senderName || 'Student').slice(0, 60);
  const subjectPrefix = payload.isTest ? '[TEST] ' : '';
  const subject = `${subjectPrefix}[A.K Study Center] नई ${categoryLabel}: ${cleanName}`;
  const timeIst = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const appUrl = getSafeAppUrl();

  const textLines = [
    `A.K Study Center — नई छात्र ${categoryLabel}`,
    `----------------------------------------`,
    `श्रेणी: ${categoryLabel}`,
    `भेजने वाले: ${cleanName}${payload.senderUsername ? ` (@${payload.senderUsername})` : ''}`,
    payload.senderEmail ? `ईमेल: ${payload.senderEmail}` : '',
    `समय (IST): ${timeIst}`,
    `ID: ${payload.feedbackId}`,
    ``,
    `क्या गलती है / क्या सुधारना है (छात्र संदेश):`,
    payload.message,
    ``,
    appUrl ? `ऐप खोलें (एडमिन इनबॉक्स): ${appUrl}` : 'ऐप की होम स्क्रीन पर "केवल मालिक: संदेश देखें" में लॉगिन करके पूरा इनबॉक्स देखें।',
  ].filter(Boolean);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #09090b; color: #f4f4f5; padding: 24px; border-radius: 14px; border: 1px solid #27272a;">
      <p style="margin: 0 0 6px; font-size: 12px; color: #fbbf24; font-weight: bold;">A.K STUDY CENTER · INSTANT ALERT</p>
      <h2 style="margin: 0 0 14px; font-size: 20px; color: #ffffff;">नई ${escapeHtml(categoryLabel)} प्राप्त हुई है</h2>
      <div style="background: #18181b; border: 1px solid #3f3f46; border-radius: 10px; padding: 16px; margin-bottom: 16px;">
        <p style="margin: 0 0 8px; font-size: 12px; color: #f59e0b; font-weight: bold;">क्या गलती है / क्या सुधारना है:</p>
        <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #ffffff; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
      <div style="font-size: 13px; color: #d4d4d8; line-height: 1.7; border-top: 1px solid #27272a; padding-top: 12px;">
        <div><strong>भेजने वाले:</strong> ${escapeHtml(cleanName)}${payload.senderUsername ? ` (@${escapeHtml(payload.senderUsername)})` : ''}</div>
        ${payload.senderEmail ? `<div><strong>छात्र ईमेल:</strong> ${escapeHtml(payload.senderEmail)}</div>` : ''}
        <div><strong>श्रेणी:</strong> ${escapeHtml(categoryLabel)}</div>
        <div><strong>समय:</strong> ${escapeHtml(timeIst)}</div>
        <div><strong>संदर्भ ID:</strong> <code>${escapeHtml(payload.feedbackId)}</code></div>
      </div>
      ${
        appUrl
          ? `<div style="margin-top: 18px;"><a href="${escapeHtml(appUrl)}" style="display: inline-block; background: #d97706; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 13px; padding: 10px 18px; border-radius: 8px;">एडमिन इनबॉक्स खोलें</a></div>`
          : ''
      }
    </div>
  `;

  if (info.provider === 'resend') {
    const apiKey = (process.env.RESEND_API_KEY || '').trim();
    const fromAddr =
      (process.env.NOTIFY_FROM_EMAIL || '').trim() ||
      'A.K Study Center <onboarding@resend.dev>';
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [info.ownerEmail],
        subject,
        text: textLines.join('\n'),
        html,
        ...(payload.senderEmail && isValidEmail(payload.senderEmail)
          ? { reply_to: payload.senderEmail }
          : {}),
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      return {
        sent: false,
        provider: 'resend',
        reason: `RESEND_HTTP_${resp.status}${errText ? `: ${errText.slice(0, 140)}` : ''}`,
      };
    }
    return { sent: true, provider: 'resend' };
  }

  // SMTP (Gmail App Password or custom SMTP)
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const smtpUser = (process.env.SMTP_USER || info.ownerEmail).trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const fromAddr = (process.env.NOTIFY_FROM_EMAIL || '').trim() || `"A.K Study Center" <${smtpUser}>`;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: fromAddr,
    to: info.ownerEmail,
    subject,
    text: textLines.join('\n'),
    html,
    ...(payload.senderEmail && isValidEmail(payload.senderEmail)
      ? { replyTo: payload.senderEmail }
      : {}),
  });

  return { sent: true, provider: 'smtp' };
}

function ensureStore(): Record<string, StoredAccountRecord> {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(ACCOUNTS_FILE)) {
      fs.writeFileSync(ACCOUNTS_FILE, '{}', 'utf8');
      return {};
    }
    const raw = fs.readFileSync(ACCOUNTS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Record<string, StoredAccountRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (err) {
    console.error('Failed to read accounts store:', err);
    return {};
  }
}

function writeStore(store: Record<string, StoredAccountRecord>): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${ACCOUNTS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpFile, ACCOUNTS_FILE);
}

function normalizeEmail(email: unknown): string {
  return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function cleanUsername(raw: unknown, fallbackName: string, email: string): string {
  const src =
    typeof raw === 'string' && raw.trim().length > 0
      ? raw.trim()
      : fallbackName.trim().length > 0
        ? fallbackName.trim()
        : email.split('@')[0] || 'student';
  const cleaned = src
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_\u0900-\u097F\u0600-\u06FF.-]/g, '');
  return cleaned.slice(0, 28) || 'student10';
}

function hashPin(pin: string, salt: string): string {
  return crypto.createHash('sha256').update(`${salt}:${pin}`).digest('hex');
}

function sanitizePublicAccount(rec: StoredAccountRecord) {
  return {
    profile: rec.profile,
    hasPin: Boolean(rec.pinHash),
    settings: rec.settings,
    completedChapters: Array.isArray(rec.completedChapters) ? rec.completedChapters : [],
    quizHistory: Array.isArray(rec.quizHistory) ? rec.quizHistory : [],
    studyTasks: Array.isArray(rec.studyTasks) ? rec.studyTasks : null,
    updatedAt: rec.updatedAt,
  };
}

async function startServer() {
  const app = express();
  app.use('/api/ai/syllabus-tutor', express.json({ limit: '8mb' }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/ai/status', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      configured: isGeminiConfigured(),
      model: 'gemini-3.5-flash-lite',
      syllabusScope: 'class-10-ncert',
    });
  });

  app.post('/api/ai/syllabus-tutor', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        errorCode: 'RATE_LIMITED',
        message: 'बहुत अधिक अनुरोध भेजे गए हैं। कृपया कुछ सेकंड रुककर पुनः प्रयास करें।',
      });
      return;
    }

    if (!isGeminiConfigured()) {
      res.status(503).json({
        ok: false,
        errorCode: 'AI_NOT_CONFIGURED',
        message:
          'AI सेवा अभी सक्रिय नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY सेट करें।',
      });
      return;
    }

    const body = (req.body || {}) as {
      question?: unknown;
      subjectHint?: unknown;
      answerMode?: unknown;
      marksFormat?: unknown;
      language?: unknown;
      history?: unknown;
      attachment?: unknown;
    };

    const question =
      typeof body.question === 'string' ? body.question.trim() : '';

    let validatedAttachment: SyllabusTutorRequest['attachment'] | undefined;
    if (body.attachment && typeof body.attachment === 'object') {
      const att = body.attachment as {
        mimeType?: unknown;
        dataBase64?: unknown;
        fileName?: unknown;
      };
      const allowedMimes = new Set([
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'application/pdf',
        'text/plain',
      ]);
      const mimeType =
        typeof att.mimeType === 'string' ? att.mimeType.trim().toLowerCase() : '';
      const rawData =
        typeof att.dataBase64 === 'string'
          ? att.dataBase64.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '')
          : '';
      const fileName =
        typeof att.fileName === 'string'
          ? att.fileName.replace(/[/\\<>:"|?*\x00-\x1f]/g, '_').slice(0, 80)
          : 'upload';

      if (!allowedMimes.has(mimeType)) {
        res.status(400).json({
          ok: false,
          errorCode: 'UNSUPPORTED_FILE_TYPE',
          message:
            'केवल फोटो (JPG, PNG, WEBP), PDF या TXT फ़ाइल ही अपलोड की जा सकती है।',
        });
        return;
      }

      if (!rawData || !/^[A-Za-z0-9+/]+={0,2}$/.test(rawData)) {
        res.status(400).json({
          ok: false,
          errorCode: 'INVALID_FILE_DATA',
          message: 'अपलोड की गई फ़ाइल का डेटा अमान्य है। कृपया दूसरी फोटो या फ़ाइल चुनें।',
        });
        return;
      }

      const approxBytes = Math.floor((rawData.length * 3) / 4);
      if (approxBytes > 5 * 1024 * 1024) {
        res.status(400).json({
          ok: false,
          errorCode: 'FILE_TOO_LARGE',
          message: 'फ़ाइल का आकार 5 MB से कम होना चाहिए। कृपया छोटी फोटो या PDF अपलोड करें।',
        });
        return;
      }

      validatedAttachment = {
        mimeType,
        dataBase64: rawData,
        fileName,
      };
    }

    if ((question.length < 2 && !validatedAttachment) || question.length > 1500) {
      res.status(400).json({
        ok: false,
        errorCode: 'INVALID_QUESTION',
        message: 'कृपया कक्षा 10वीं सिलेबस से जुड़ा प्रश्न लिखें या प्रश्न की फोटो/फ़ाइल जोड़ें।',
      });
      return;
    }

    const validSubjects = new Set(['all', 'maths', 'science', 'sst', 'hindi', 'english']);
    const subjectHint =
      typeof body.subjectHint === 'string' && validSubjects.has(body.subjectHint)
        ? (body.subjectHint as SyllabusTutorRequest['subjectHint'])
        : 'all';

    const answerMode =
      body.answerMode === 'hint' ? 'hint' : 'step_by_step';

    const marksFormat =
      body.marksFormat === '2' || body.marksFormat === '3' || body.marksFormat === '5'
        ? body.marksFormat
        : 'auto';

    const language =
      typeof body.language === 'string' && /^[a-z]{2,3}$/i.test(body.language.trim())
        ? body.language.trim().toLowerCase()
        : 'hi';

    try {
      const result = await runSyllabusTutor({
        question,
        subjectHint,
        answerMode,
        marksFormat,
        language,
        history: Array.isArray(body.history) ? body.history : undefined,
        attachment: validatedAttachment,
      });
      res.json({ ok: true, result });
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      console.error('Syllabus tutor error:', rawMsg);

      if (rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('403')) {
        res.status(502).json({
          ok: false,
          errorCode: 'AI_KEY_INVALID',
          message:
            'Gemini API कुंजी मान्य नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जाँचें।',
        });
        return;
      }
      if (rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
        res.status(429).json({
          ok: false,
          errorCode: 'AI_QUOTA_EXCEEDED',
          message:
            'AI अनुरोध सीमा अभी पूरी हो गई है। कृपया थोड़ी देर बाद पुनः प्रयास करें।',
        });
        return;
      }

      res.status(502).json({
        ok: false,
        errorCode: 'AI_UPSTREAM_ERROR',
        message:
          'उत्तर तैयार करने में अस्थायी समस्या आई। कृपया कुछ क्षण बाद पुनः प्रयास करें।',
      });
    }
  });

  app.post('/api/account/login', (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      email?: string;
      name?: string;
      username?: string;
      pin?: string;
      initialSettings?: Record<string, unknown>;
      initialCompletedChapters?: string[];
      initialQuizHistory?: unknown[];
      initialStudyTasks?: unknown[];
    };

    const email = normalizeEmail(body.email);
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, errorCode: 'INVALID_EMAIL' });
      return;
    }

    const store = ensureStore();
    const existing = store[email];
    const nowIso = new Date().toISOString();
    const pinInput = typeof body.pin === 'string' ? body.pin.trim() : '';

    if (existing) {
      if (existing.pinHash && existing.pinSalt) {
        const expected = hashPin(pinInput, existing.pinSalt);
        if (!pinInput || expected !== existing.pinHash) {
          res.status(401).json({ ok: false, errorCode: 'INVALID_PIN' });
          return;
        }
      }

      const nextName =
        typeof body.name === 'string' && body.name.trim().length > 0
          ? body.name.trim().slice(0, 48)
          : existing.profile.name;
      const nextUsername =
        typeof body.username === 'string' && body.username.trim().length > 0
          ? cleanUsername(body.username, nextName, email)
          : existing.profile.username;

      existing.profile = {
        ...existing.profile,
        name: nextName,
        username: nextUsername,
        lastLoginAt: nowIso,
      };
      existing.updatedAt = nowIso;
      store[email] = existing;
      writeStore(store);

      res.json({
        ok: true,
        restored: true,
        account: sanitizePublicAccount(existing),
      });
      return;
    }

    const nameInput = typeof body.name === 'string' ? body.name.trim().slice(0, 48) : '';
    if (!nameInput) {
      res.status(400).json({ ok: false, errorCode: 'NAME_REQUIRED' });
      return;
    }

    const username = cleanUsername(body.username, nameInput, email);
    let pinSalt: string | undefined;
    let pinHash: string | undefined;
    if (pinInput.length > 0) {
      pinSalt = crypto.randomBytes(12).toString('hex');
      pinHash = hashPin(pinInput, pinSalt);
    }

    const record: StoredAccountRecord = {
      profile: {
        name: nameInput,
        username,
        email,
        createdAt: nowIso,
        lastLoginAt: nowIso,
      },
      ...(pinSalt && pinHash ? { pinSalt, pinHash } : {}),
      settings:
        body.initialSettings && typeof body.initialSettings === 'object'
          ? { ...body.initialSettings, studentName: nameInput }
          : null,
      completedChapters: Array.isArray(body.initialCompletedChapters)
        ? body.initialCompletedChapters.slice(0, 100)
        : ['maths-ch1', 'science-ch1'],
      quizHistory: Array.isArray(body.initialQuizHistory)
        ? body.initialQuizHistory.slice(0, 20)
        : [],
      studyTasks: Array.isArray(body.initialStudyTasks)
        ? body.initialStudyTasks.slice(0, 100)
        : null,
      updatedAt: nowIso,
    };

    store[email] = record;
    writeStore(store);

    res.json({
      ok: true,
      restored: false,
      account: sanitizePublicAccount(record),
    });
  });

  app.post('/api/account/sync', (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      email?: string;
      profile?: Partial<AccountProfile>;
      settings?: Record<string, unknown>;
      completedChapters?: string[];
      quizHistory?: unknown[];
      studyTasks?: unknown[];
    };

    const email = normalizeEmail(body.email);
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, errorCode: 'INVALID_EMAIL' });
      return;
    }

    const store = ensureStore();
    const existing = store[email];
    const nowIso = new Date().toISOString();

    if (!existing) {
      const name =
        typeof body.profile?.name === 'string' && body.profile.name.trim()
          ? body.profile.name.trim().slice(0, 48)
          : email.split('@')[0];
      const record: StoredAccountRecord = {
        profile: {
          name,
          username: cleanUsername(body.profile?.username, name, email),
          email,
          createdAt: nowIso,
          lastLoginAt: nowIso,
        },
        settings: body.settings && typeof body.settings === 'object' ? body.settings : null,
        completedChapters: Array.isArray(body.completedChapters)
          ? body.completedChapters.slice(0, 100)
          : [],
        quizHistory: Array.isArray(body.quizHistory) ? body.quizHistory.slice(0, 20) : [],
        studyTasks: Array.isArray(body.studyTasks) ? body.studyTasks.slice(0, 100) : null,
        updatedAt: nowIso,
      };
      store[email] = record;
      writeStore(store);
      res.json({ ok: true, account: sanitizePublicAccount(record) });
      return;
    }

    if (body.profile) {
      const nextName =
        typeof body.profile.name === 'string' && body.profile.name.trim()
          ? body.profile.name.trim().slice(0, 48)
          : existing.profile.name;
      const nextUsername =
        typeof body.profile.username === 'string' && body.profile.username.trim()
          ? cleanUsername(body.profile.username, nextName, email)
          : existing.profile.username;
      existing.profile = {
        ...existing.profile,
        name: nextName,
        username: nextUsername,
      };
    }

    if (body.settings && typeof body.settings === 'object') {
      existing.settings = body.settings;
    }
    if (Array.isArray(body.completedChapters)) {
      existing.completedChapters = body.completedChapters.slice(0, 100);
    }
    if (Array.isArray(body.quizHistory)) {
      existing.quizHistory = body.quizHistory.slice(0, 20);
    }
    if (Array.isArray(body.studyTasks)) {
      existing.studyTasks = body.studyTasks.slice(0, 100);
    }
    existing.updatedAt = nowIso;

    store[email] = existing;
    writeStore(store);
    res.json({ ok: true, account: sanitizePublicAccount(existing) });
  });

  // Instant Owner Email Notification when student submits feedback/complaint
  app.post('/api/feedback/notify', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ ok: false, emailSent: false, reason: 'RATE_LIMITED' });
      return;
    }

    const body = (req.body || {}) as {
      feedbackId?: unknown;
      category?: unknown;
      message?: unknown;
      senderName?: unknown;
      senderUsername?: unknown;
      senderEmail?: unknown;
    };

    const feedbackId = typeof body.feedbackId === 'string' ? body.feedbackId.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1500) : '';
    const senderName =
      typeof body.senderName === 'string' && body.senderName.trim()
        ? body.senderName.trim().slice(0, 60)
        : 'Student';
    const senderUsername =
      typeof body.senderUsername === 'string' ? body.senderUsername.trim().slice(0, 40) : '';
    const senderEmail =
      typeof body.senderEmail === 'string' ? body.senderEmail.trim().slice(0, 120) : '';

    if (
      !/^[a-zA-Z0-9_\-]{4,128}$/.test(feedbackId) ||
      !VALID_FEEDBACK_CATEGORIES.has(category) ||
      message.length < 3
    ) {
      res.status(400).json({ ok: false, emailSent: false, reason: 'INVALID_PAYLOAD' });
      return;
    }

    if (!rememberFeedbackId(feedbackId)) {
      res.json({ ok: true, emailSent: false, reason: 'ALREADY_NOTIFIED' });
      return;
    }

    const notifySettings = readNotifySettings();
    if (!notifySettings.enabled) {
      res.json({ ok: true, emailSent: false, reason: 'DISABLED_BY_OWNER' });
      return;
    }

    try {
      const sendRes = await sendOwnerNotificationEmail({
        feedbackId,
        category,
        message,
        senderName,
        senderUsername,
        senderEmail,
      });
      res.json({
        ok: true,
        emailSent: sendRes.sent,
        provider: sendRes.provider,
        ...(sendRes.reason ? { reason: sendRes.reason } : {}),
      });
    } catch (err) {
      console.error('Feedback email notification failed:', err instanceof Error ? err.message : err);
      res.json({ ok: true, emailSent: false, reason: 'DELIVERY_ERROR' });
    }
  });

  // Owner-only notification status, toggle, and 1-click test email
  app.get('/api/admin/feedback-notify/status', async (req: Request, res: Response) => {
    const authCheck = await verifyFirebaseOwnerRequest(req);
    if (!authCheck.ok) {
      res.status(authCheck.status || 401).json({ ok: false, error: authCheck.error || 'UNAUTHORIZED' });
      return;
    }
    const notifySettings = readNotifySettings();
    const providerInfo = getEmailProviderInfo();
    res.json({
      ok: true,
      enabled: notifySettings.enabled,
      configured: providerInfo.configured,
      provider: providerInfo.provider,
      ownerEmail: providerInfo.ownerEmail,
    });
  });

  app.post('/api/admin/feedback-notify/toggle', async (req: Request, res: Response) => {
    const authCheck = await verifyFirebaseOwnerRequest(req);
    if (!authCheck.ok) {
      res.status(authCheck.status || 401).json({ ok: false, error: authCheck.error || 'UNAUTHORIZED' });
      return;
    }
    const enabled = Boolean((req.body as { enabled?: unknown })?.enabled);
    const updated = writeNotifySettings(enabled);
    const providerInfo = getEmailProviderInfo();
    res.json({
      ok: true,
      enabled: updated.enabled,
      configured: providerInfo.configured,
      provider: providerInfo.provider,
      ownerEmail: providerInfo.ownerEmail,
    });
  });

  app.post('/api/admin/feedback-notify/test', async (req: Request, res: Response) => {
    const authCheck = await verifyFirebaseOwnerRequest(req);
    if (!authCheck.ok) {
      res.status(authCheck.status || 401).json({ ok: false, error: authCheck.error || 'UNAUTHORIZED' });
      return;
    }
    try {
      const sendRes = await sendOwnerNotificationEmail({
        feedbackId: `test_${Date.now()}`,
        category: 'complaint',
        message:
          'यह एक टेस्ट ईमेल है: जब भी कोई छात्र होम स्क्रीन से कोई शिकायत या सुझाव भेजेगा, तो उसकी पूरी जानकारी और क्या सुधारना है यह तुरंत आपके ईमेल पर आएगा।',
        senderName: 'A.K Study Center System Test',
        senderUsername: 'admin_test',
        senderEmail: authCheck.email || DEFAULT_OWNER_EMAIL,
        isTest: true,
      });
      res.json({
        ok: sendRes.sent,
        provider: sendRes.provider,
        ...(sendRes.reason ? { reason: sendRes.reason } : {}),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP_ERROR';
      res.status(500).json({ ok: false, reason: msg.slice(0, 160) });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`A.K Study Center listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
