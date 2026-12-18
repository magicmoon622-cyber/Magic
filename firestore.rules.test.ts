// Security Rules Verification Suite (Dirty Dozen Test Matrix)
// Run with Firebase Rules Unit Testing emulator when configured.

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedOutcome: 'PERMISSION_DENIED';
  guardRule: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  { id: 1, name: 'Shadow field isAdmin on user profile', collectionPath: '/users/u1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'isValidUserProfile keys().hasOnly' },
  { id: 2, name: 'Order userId identity spoofing', collectionPath: '/orders/o1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'incoming().userId == request.auth.uid' },
  { id: 3, name: 'Unverified email address write', collectionPath: '/users/u1/addresses/a1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'isVerified()' },
  { id: 4, name: 'Blanket list query on orders', collectionPath: '/orders', operation: 'list', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'resource.data.userId == request.auth.uid' },
  { id: 5, name: 'Cross-user PII profile read', collectionPath: '/users/u_other', operation: 'get', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'isOwner(userId)' },
  { id: 6, name: '1.5KB ID poisoning on order create', collectionPath: '/orders/oversized_id', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'isValidId(orderId)' },
  { id: 7, name: 'Mutating terminal delivered order status', collectionPath: '/orders/o1', operation: 'update', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'existing().status != "delivered"' },
  { id: 8, name: 'Client-forged createdAt timestamp', collectionPath: '/orders/o1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'incoming().createdAt == request.time' },
  { id: 9, name: 'Orphaned subcollection write without parent user', collectionPath: '/users/u1/addresses/a1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'userExists(userId)' },
  { id: 10, name: 'Unbounded order items list > 25', collectionPath: '/orders/o1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'data.items.size() <= 25' },
  { id: 11, name: 'Out-of-bounds review rating', collectionPath: '/reviews/r1', operation: 'create', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'data.rating >= 1 && data.rating <= 5' },
  { id: 12, name: 'Cross-user support ticket read', collectionPath: '/supportTickets/t1', operation: 'get', expectedOutcome: 'PERMISSION_DENIED', guardRule: 'resource.data.userId == request.auth.uid' },
];
