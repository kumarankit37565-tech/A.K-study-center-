# Security Specification — Student Feedback & Owner Inbox

## 1. Data Invariants
1. **Zero Student Read / PII Isolation**: Student suggestions and complaints contain `senderEmail`, `senderName`, and private feedback. No student, anonymous visitor, or non-owner Google account may ever `get`, `list`, `update`, or `delete` any `/feedback/{feedbackId}` document.
2. **Verified Owner Only**: Only a Firebase Auth user signed in with Google Auth whose verified email equals `kumarankit37565@gmail.com` (`request.auth.token.email_verified == true`) can read, list, update status, or delete feedback.
3. **Write-Once Student Submission Integrity**: Students may only `create` documents in `/feedback/{feedbackId}` with `status == 'unread'`, server-verified timestamps (`request.time`), strict field whitelist (`hasAll` + `hasOnly`), and strict string `.size()` bounds.
4. **Immutable Message Content**: Even on owner updates, `message`, `senderName`, `senderUsername`, `senderEmail`, `category`, `pageContext`, and `createdAt` remain immutable; only `status` and `updatedAt` may change.

## 2. Adversarial Test Matrix ("Dirty Dozen" Payloads)
All 12 payloads below MUST fail with `PERMISSION_DENIED`:
1. Unauthenticated `getDoc` on `/feedback/{id}` -> DENIED
2. Unauthenticated `getDocs` (list) on `/feedback` -> DENIED
3. Non-owner signed-in Google user `getDocs` on `/feedback` -> DENIED
4. Spoofed token with `email == 'kumarankit37565@gmail.com'` and `email_verified == false` -> DENIED
5. Student `create` with ghost field `{ isAdmin: true }` -> DENIED
6. Student `create` bypassing initial status (`status: 'reviewed'`) -> DENIED
7. Student `create` with backdated client `createdAt` timestamp -> DENIED
8. Student `create` with oversized `message` (> 1500 chars) -> DENIED
9. Student `create` with empty/short `message` (< 3 chars) -> DENIED
10. Student `create` with invalid `category` (`'spam'`) -> DENIED
11. Student `create` with path-poisoned document ID (`bad$id` or > 128 chars) -> DENIED
12. Student `update` or `delete` on an existing `/feedback/{id}` document -> DENIED
