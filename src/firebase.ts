import firebaseConfig from '../firebase-applet-config.json';

export const OWNER_ADMIN_EMAIL = 'kumarankit37565@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

export type FeedbackCategory = 'suggestion' | 'complaint' | 'bug' | 'other';
export type FeedbackStatus = 'unread' | 'reviewed';

export interface FeedbackRecord {
  id: string;
  category: FeedbackCategory;
  message: string;
  senderName: string;
  senderUsername: string;
  senderEmail: string;
  pageContext: string;
  status: FeedbackStatus;
  createdAtMs: number;
}

function generateFeedbackDocId(): string {
  const rand = Math.random().toString(36).slice(2, 10).replace(/[^a-zA-Z0-9]/g, 'x') || 'item';
  return `fb_${Date.now()}_${rand}`;
}

export async function submitStudentFeedback(input: {
  category: FeedbackCategory;
  message: string;
  senderName: string;
  senderUsername?: string;
  senderEmail?: string;
  pageContext?: string;
}): Promise<string> {
  const cleanMessage = input.message.trim().slice(0, 1500);
  if (cleanMessage.length < 3) {
    throw new Error('FEEDBACK_TOO_SHORT');
  }

  const cleanName = (input.senderName || '').trim().slice(0, 60) || 'Student';
  const cleanUsername = (input.senderUsername || '').trim().slice(0, 40);
  const cleanEmail = (input.senderEmail || '').trim().slice(0, 120);
  const cleanPage = (input.pageContext || 'home').trim().slice(0, 40) || 'home';
  const feedbackId = generateFeedbackDocId();
  const docPath = `feedback/${feedbackId}`;

  const projectId = firebaseConfig.projectId;
  const databaseId = firebaseConfig.firestoreDatabaseId || '(default)';
  const apiKey = firebaseConfig.apiKey;
  const resourceName = `projects/${projectId}/databases/${databaseId}/documents/feedback/${feedbackId}`;
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/${encodeURIComponent(databaseId)}/documents:commit?key=${encodeURIComponent(apiKey)}`;

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        writes: [
          {
            currentDocument: { exists: false },
            update: {
              name: resourceName,
              fields: {
                category: { stringValue: input.category },
                message: { stringValue: cleanMessage },
                senderName: { stringValue: cleanName },
                senderUsername: { stringValue: cleanUsername },
                senderEmail: { stringValue: cleanEmail },
                pageContext: { stringValue: cleanPage },
                status: { stringValue: 'unread' },
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ],
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => `HTTP_${resp.status}`);
      throw new Error(errText || `HTTP_${resp.status}`);
    }

    return feedbackId;
  } catch (error) {
    const errInfo: FirestoreErrorInfo = {
      error: error instanceof Error ? error.message : String(error),
      operationType: OperationType.CREATE,
      path: docPath,
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  }
}

export async function notifyOwnerFeedbackEmail(input: {
  feedbackId: string;
  category: FeedbackCategory;
  message: string;
  senderName: string;
  senderUsername?: string;
  senderEmail?: string;
}): Promise<{ ok: boolean; emailSent: boolean; reason?: string }> {
  try {
    const resp = await fetch('/api/feedback/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        feedbackId: input.feedbackId,
        category: input.category,
        message: input.message.trim().slice(0, 1500),
        senderName: (input.senderName || 'Student').trim().slice(0, 60),
        senderUsername: (input.senderUsername || '').trim().slice(0, 40),
        senderEmail: (input.senderEmail || '').trim().slice(0, 120),
      }),
    });
    if (!resp.ok) {
      return { ok: false, emailSent: false, reason: `HTTP_${resp.status}` };
    }
    return (await resp.json()) as { ok: boolean; emailSent: boolean; reason?: string };
  } catch {
    return { ok: false, emailSent: false, reason: 'NETWORK_ERROR' };
  }
}
