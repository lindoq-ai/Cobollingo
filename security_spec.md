# Security Spec - Cobolingo

## Data Invariants
1. A user cannot modify another user's profile.
2. XP can only be incremented, not decremented (except by admins).
3. `completedLessons` must be an array of strings.
4. Users cannot modify their own initial `xp` or `level` to arbitrary values on creation.
5. `hearts` cannot exceed 5.

## The Dirty Dozen Payloads (Rejections)
1. Update another user's XP.
2. Set XP to 9999999 on creation.
3. Remove a lesson from `completedLessons`.
4. Update `displayName` of someone else.
5. Create a lesson in the `lessons` collection.
6. Delete a lesson.
7. Inject a 1MB string into `displayName`.
8. Update `streak` to 1000 without playing.
9. Read all users' email or private data.
10. Set `hearts` to 99.
11. Update `lastActive` to a future date.
12. Append a non-string to `completedLessons`.

## Rules Implementation
I will implement rules that enforce these invariants.
