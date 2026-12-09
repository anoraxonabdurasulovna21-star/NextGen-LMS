# Security Specification: NextGen LMS

## 1. Data Invariants
- Admin privileges are restricted to explicit entries in `/admins/{adminId}` or bootstrap user `anoraxonabdurasulovna21@gmail.com`.
- Users cannot elevate their own role (`admin` or `teacher`) upon arbitrary client writes.
- Courses can only be created, modified, or deleted by their author teacher or system admin.
- Enrollments belong to the student who enrolled or the admin. Students can only update their own progress.
- Submissions can only be created by the authenticated student assigned to the course. Only teachers or admins can update the grade and feedback.
- Test attempts can only be submitted by the student attempting the test with authenticated identity.
- Messages in chats can only be read and written by users whose UID is included in `participants`.
- Notifications can only be read or dismissed by the target recipient (`userId == request.auth.uid`).

## 2. The Dirty Dozen Payloads (Designed to Fail)
1. **Privilege Escalation**: Non-admin sets `role: "admin"` in `/users/{userId}`.
2. **Ghost Admin Write**: User creates `/admins/{uid}` directly without authorization.
3. **Course Hijack**: User edits a course with `teacherId` of another teacher.
4. **Forged Submission**: User submits an assignment under someone else's `studentId`.
5. **Self-Grading**: Student updates `grade: 100` and `status: "graded"` on their own submission.
6. **Test Score Forgery**: Student posts test attempt with fabricated `passed: true` for another user's test attempt.
7. **Chat Intrusion**: User attempts to read `/chats/{chatId}` where `request.auth.uid` is not in `participants`.
8. **Eavesdrop Messages**: User attempts to list `/chats/{chatId}/messages` without being a participant.
9. **Notification Scraping**: User attempts to query `/notifications` for all users.
10. **Game XP Injection**: Unauthenticated user creates a record in `/gameSessions`.
11. **ID Injection Attack**: Writing to path with ID longer than 128 characters or containing illegal regex characters.
12. **Shadow Field Injection**: Writing forbidden root fields not covered by the schema.

## 3. Test Invariants
All operations in the Dirty Dozen must strictly return PERMISSION_DENIED.
Validation helpers (`isValidId`, `isSignedIn`, `isAdmin`, `incoming`, `existing`) enforce zero trust.
