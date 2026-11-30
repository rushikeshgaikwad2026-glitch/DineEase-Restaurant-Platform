# DineEase Firestore Security Specification (Phase 0)

## 1. Data Invariants

1. **Role & Privilege Isolation**: Customers can only create `/users/{uid}` with `role: 'Customer'` and `active: true`. Users can never assign themselves or mutate `staff/{uid}`, `staffInvites/*`, or elevate `users/{uid}.role`.
2. **Staff Provisioning Integrity**: Only an authenticated `Administrator` (either bootstrapped verified owner email or active `staff/{uid}` with `role == 'Administrator'`) can create, edit, or deactivate `staff/*` and `staffInvites/*` records.
3. **Order Workflow State Machine**:
   - Orders must originate as `status: 'Placed'` with `mode` in `['Takeaway', 'Dine-in']` (never Home Delivery).
   - Orders must have `total >= 0`, `subtotal >= 0`, `itemCount >= 1`, and server timestamp `createdAt == request.time`.
   - Kitchen Staff can only advance `Confirmed -> Preparing -> Ready for Pickup -> Completed`, never confirm unconfirmed `Placed` orders.
   - Only Staff (`Administrator`, `Restaurant Manager`, `Cashier`) can confirm or reject `Placed` orders or approve/reject cancellation requests.
   - Customers can only request cancellation (`cancellationStatus: 'Requested'`) on their own non-terminal orders.
4. **Reservation Conflict Prevention**:
   - Reservations require `durationMinutes == 90`, `gracePeriodMinutes == 15`, and atomic creation/verification of corresponding `/reservationLocks/{lockId}` documents in the same batch/transaction.
   - Customer modifications/cancellations cannot alter `tableId`, `isSample`, or `createdAt`, and staff/admin roles manage `No-Show` and table release.
5. **PII Isolation**:
   - Customer phone, email, and personal order/reservation details are readable ONLY by the owning customer (`customerUid == request.auth.uid`) or authorized restaurant staff.
   - Public tracking (`orderTracking/{orderRef}`) and slot availability (`reservationLocks/{lockId}`) contain zero PII.
6. **Immutable Audit Logs**: `activityLogs` are append-only (`update` and `delete` are forbidden for all users including admins).

## 2. The "Dirty Dozen" Attack Payloads

1. **Self-Privilege Escalation on Signup**: `create /users/attacker` with `{ role: 'Administrator', active: true }` -> `PERMISSION_DENIED`.
2. **Shadow Field Injection on User Profile**: `create /users/attacker` with `{ role: 'Customer', isAdmin: true }` -> `PERMISSION_DENIED`.
3. **Forged Staff Record Creation**: Non-admin creates `/staff/attacker` with `{ role: 'Administrator' }` -> `PERMISSION_DENIED`.
4. **Unverified Admin Email Spoof**: User with `email: 'rushikeshgaikwad2027@gmail.com'` and `email_verified: false` writes `/restaurantSettings/main` -> `PERMISSION_DENIED`.
5. **Home Delivery Order Bypass**: `create /orders/ord_1` with `{ mode: 'Delivery', ... }` -> `PERMISSION_DENIED`.
6. **Negative Price / Total Manipulation**: `create /orders/ord_2` with `{ total: -500, subtotal: 250 }` -> `PERMISSION_DENIED`.
7. **Kitchen Bypass (Skipping Staff Confirmation)**: `create /orders/ord_3` with `{ status: 'Preparing' }` -> `PERMISSION_DENIED`.
8. **Customer Self-Confirming Order**: Customer updates `/orders/ord_4` setting `{ status: 'Confirmed' }` -> `PERMISSION_DENIED`.
9. **Cross-Customer PII Read**: Customer A calls `get /orders/customerB_order` -> `PERMISSION_DENIED`.
10. **Blanket List Query Scraping**: Customer A calls `list /orders` without `where('customerUid', '==', uid)` -> `PERMISSION_DENIED`.
11. **Terminal Order Mutation**: Non-admin attempts to update an order already in `status: 'Completed'` -> `PERMISSION_DENIED`.
12. **Audit Log Tampering**: Any user (even Administrator) attempts `update` or `delete` on `/activityLogs/log_1` -> `PERMISSION_DENIED`.
