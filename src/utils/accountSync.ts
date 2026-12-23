import { StudentSettings } from '../data/settings';

export interface StudentAccountProfile {
  name: string;
  username: string;
  email: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface SyncedAccountPayload {
  profile: StudentAccountProfile;
  settings: Partial<StudentSettings> | null;
  completedChapters: string[];
  quizHistory: unknown[];
  studyTasks: unknown[] | null;
  updatedAt: string;
}

export const ACTIVE_SESSION_KEY = 'ak_study_center_active_session_v1';
const ACCOUNT_VAULT_KEY = 'ak_study_center_account_vault_v1';
export const QUIZ_HISTORY_STORAGE_KEY = 'ak_study_center_quiz_history_v1';
export const STUDY_TASKS_STORAGE_KEY = 'ak_study_center_tasks_hi_v1';

export function loadActiveProfile(): StudentAccountProfile | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentAccountProfile;
    if (!parsed?.email || !parsed?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveProfile(profile: StudentAccountProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(profile));
    }
  } catch {
    // ignore storage errors
  }
}

function readLocalVault(): Record<string, SyncedAccountPayload & { pin?: string }> {
  try {
    const raw = localStorage.getItem(ACCOUNT_VAULT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeLocalVault(email: string, payload: SyncedAccountPayload, pin?: string): void {
  try {
    const vault = readLocalVault();
    const prev = vault[email];
    vault[email] = {
      ...payload,
      ...(pin ? { pin } : prev?.pin ? { pin: prev.pin } : {}),
    };
    localStorage.setItem(ACCOUNT_VAULT_KEY, JSON.stringify(vault));
  } catch {
    // ignore storage errors
  }
}

export function cleanClientUsername(raw: string, fallbackName: string, email: string): string {
  const base = raw.trim() || fallbackName.trim() || email.split('@')[0] || 'student10';
  return (
    base
      .replace(/^@+/, '')
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_\u0900-\u097F\u0600-\u06FF.-]/g, '')
      .slice(0, 28) || 'student10'
  );
}

export async function loginStudentAccount(params: {
  email: string;
  name: string;
  username: string;
  pin?: string;
  initialSettings: StudentSettings;
  initialCompletedChapters: string[];
}): Promise<{
  ok: boolean;
  restored: boolean;
  errorCode?: 'INVALID_EMAIL' | 'NAME_REQUIRED' | 'INVALID_PIN';
  account?: SyncedAccountPayload;
  source?: 'server' | 'local';
}> {
  const email = params.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, restored: false, errorCode: 'INVALID_EMAIL' };
  }

  let currentQuizHistory: unknown[] = [];
  let currentTasks: unknown[] | null = null;
  try {
    currentQuizHistory = JSON.parse(localStorage.getItem(QUIZ_HISTORY_STORAGE_KEY) || '[]');
    const rawTasks = localStorage.getItem(STUDY_TASKS_STORAGE_KEY);
    currentTasks = rawTasks ? JSON.parse(rawTasks) : null;
  } catch {
    // ignore
  }

  try {
    const resp = await fetch('/api/account/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        name: params.name.trim(),
        username: params.username.trim(),
        pin: params.pin?.trim() || '',
        initialSettings: params.initialSettings,
        initialCompletedChapters: params.initialCompletedChapters,
        initialQuizHistory: currentQuizHistory,
        initialStudyTasks: currentTasks,
      }),
    });

    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      return {
        ok: false,
        restored: false,
        errorCode: data.errorCode || 'INVALID_EMAIL',
      };
    }

    const account = data.account as SyncedAccountPayload;
    writeLocalVault(email, account, params.pin?.trim());
    saveActiveProfile(account.profile);
    return {
      ok: true,
      restored: Boolean(data.restored),
      account,
      source: 'server',
    };
  } catch {
    // Offline fallback using multi-account local vault
    const vault = readLocalVault();
    const existing = vault[email];
    const nowIso = new Date().toISOString();

    if (existing) {
      if (existing.pin && existing.pin !== (params.pin?.trim() || '')) {
        return { ok: false, restored: false, errorCode: 'INVALID_PIN' };
      }
      const updatedProfile: StudentAccountProfile = {
        ...existing.profile,
        name: params.name.trim() || existing.profile.name,
        username: params.username.trim()
          ? cleanClientUsername(params.username, existing.profile.name, email)
          : existing.profile.username,
        lastLoginAt: nowIso,
      };
      const updated: SyncedAccountPayload = {
        ...existing,
        profile: updatedProfile,
        updatedAt: nowIso,
      };
      writeLocalVault(email, updated);
      saveActiveProfile(updatedProfile);
      return { ok: true, restored: true, account: updated, source: 'local' };
    }

    if (!params.name.trim()) {
      return { ok: false, restored: false, errorCode: 'NAME_REQUIRED' };
    }

    const profile: StudentAccountProfile = {
      name: params.name.trim(),
      username: cleanClientUsername(params.username, params.name, email),
      email,
      createdAt: nowIso,
      lastLoginAt: nowIso,
    };
    const created: SyncedAccountPayload = {
      profile,
      settings: { ...params.initialSettings, studentName: profile.name },
      completedChapters: params.initialCompletedChapters,
      quizHistory: currentQuizHistory,
      studyTasks: currentTasks,
      updatedAt: nowIso,
    };
    writeLocalVault(email, created, params.pin?.trim());
    saveActiveProfile(profile);
    return { ok: true, restored: false, account: created, source: 'local' };
  }
}

export async function syncStudentAccount(params: {
  profile: StudentAccountProfile;
  settings: StudentSettings;
  completedChapters: string[];
}): Promise<'synced' | 'local'> {
  let quizHistory: unknown[] = [];
  let studyTasks: unknown[] | null = null;
  try {
    quizHistory = JSON.parse(localStorage.getItem(QUIZ_HISTORY_STORAGE_KEY) || '[]');
    const rawTasks = localStorage.getItem(STUDY_TASKS_STORAGE_KEY);
    studyTasks = rawTasks ? JSON.parse(rawTasks) : null;
  } catch {
    // ignore
  }

  const nowIso = new Date().toISOString();
  const payload: SyncedAccountPayload = {
    profile: params.profile,
    settings: params.settings,
    completedChapters: params.completedChapters,
    quizHistory,
    studyTasks,
    updatedAt: nowIso,
  };

  writeLocalVault(params.profile.email.toLowerCase(), payload);

  try {
    const resp = await fetch('/api/account/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: params.profile.email,
        profile: params.profile,
        settings: params.settings,
        completedChapters: params.completedChapters,
        quizHistory,
        studyTasks,
      }),
    });
    if (resp.ok) {
      return 'synced';
    }
    return 'local';
  } catch {
    return 'local';
  }
}
