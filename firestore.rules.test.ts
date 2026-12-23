// Adversarial verification cases for Firestore feedback rules (see security_spec.md)
export const DIRTY_DOZEN_CASES = [
  { name: 'unauthenticated get', op: 'get', auth: null, expected: 'PERMISSION_DENIED' },
  { name: 'unauthenticated list', op: 'list', auth: null, expected: 'PERMISSION_DENIED' },
  {
    name: 'non-owner student list',
    op: 'list',
    auth: { uid: 'student-1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'unverified owner email spoof',
    op: 'list',
    auth: { uid: 'spoof-1', email: 'kumarankit37565@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'shadow field isAdmin on create',
    op: 'create',
    payload: { isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'forged reviewed status on create',
    op: 'create',
    payload: { status: 'reviewed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'backdated client timestamp on create',
    op: 'create',
    payload: { createdAt: 'client-time' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'oversized message > 1500 chars',
    op: 'create',
    payload: { messageLength: 1501 },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'empty/too short message < 3 chars',
    op: 'create',
    payload: { message: 'hi' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'invalid category enum',
    op: 'create',
    payload: { category: 'spam' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'invalid path variable feedbackId',
    op: 'create',
    docId: 'bad$id',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'student delete on feedback',
    op: 'delete',
    auth: { uid: 'student-1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
] as const;
