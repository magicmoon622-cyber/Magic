# Soraia Security Specification (Payload-First Security TDD)

## 1. Data Invariants
1. **User Profile Isolation (PII)**: A `users/{userId}` document can only be read (`get`), created, or updated by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`). Blanket `list` on `/users` is denied.
2. **Master Gate on Subcollections**: Every subcollection under `/users/{userId}` (`addresses`, `paymentMethods`, `cart`, `wishlist`) requires `exists(/databases/$(database)/documents/users/$(userId))` and `ownerId == request.auth.uid`.
3. **Order Ownership & Terminal State Locking**: Orders in `/orders/{orderId}` can only be read (`get` and `list`) when `resource.data.userId == request.auth.uid`. Once an order reaches `delivered` or `cancelled`, `status` is immutable; only `rated` may transition `false -> true` when `existing().status == 'delivered'`.
4. **Verified Review Integrity**: Reviews in `/reviews/{reviewId}` require `userId == request.auth.uid` and `exists(/databases/$(database)/documents/orders/$(incoming().orderId))` where the referenced order belongs to `request.auth.uid`.
5. **Temporal & ID Integrity**: All `createdAt` / `updatedAt` timestamps must equal `request.time`, and all path IDs must match `^[a-zA-Z0-9_-]+$` with length <= 128.

## 2. The "Dirty Dozen" Payloads
1. **Shadow Field Injection on User Profile**: `{ uid: "u1", displayName: "A", phoneVerified: false, language: "en", isAdmin: true, createdAt: serverTime, updatedAt: serverTime }` -> Rejected (`hasOnly` check).
2. **Identity Spoofing on Order**: `{ userId: "victim_uid", ... }` by `"attacker_uid"` -> Rejected (`userId == request.auth.uid`).
3. **Unverified Email Write**: Signed-in user with `email_verified: false` attempting to create an address -> Rejected (`email_verified == true`).
4. **Blanket List Scraping on Orders**: Querying `/orders` without `where('userId', '==', uid)` -> Rejected (`resource.data.userId == request.auth.uid`).
5. **PII Cross-User Read**: User B calling `getDoc(doc(db, 'users', 'userA'))` -> Rejected (`isOwner(userId)`).
6. **ID Poisoning**: Creating `/orders/${'a'.repeat(300)}` -> Rejected (`isValidId` <= 128).
7. **Terminal Order Mutation**: Updating a `delivered` order's `status` back to `placed` -> Rejected (terminal state lock).
8. **Client-Spoofed Timestamp**: Creating an order with `createdAt: new Date(2020, 0, 1)` -> Rejected (`createdAt == request.time`).
9. **Orphaned Subcollection Write**: Writing `/users/u1/addresses/addr1` before `/users/u1` exists -> Rejected (Master Gate `exists()`).
10. **Unbounded Items Array on Order**: Submitting an order with 50 items (>25 max) -> Rejected (`items.size() <= 25`).
11. **Invalid Rating Value on Review**: Submitting `rating: 99` or `rating: "five"` -> Rejected (`rating is number && rating >= 1 && rating <= 5`).
12. **Support Ticket Cross-User List**: User B listing `/supportTickets` belonging to User A -> Rejected (`resource.data.userId == request.auth.uid`).
