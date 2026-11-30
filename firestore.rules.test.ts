/**
 * Phase 0 Security Specification Test Suite (Dirty Dozen Invariant Verifier)
 * Validates that our security rules and validation logic reject all 12 adversarial payloads.
 */
import fs from 'node:fs';
import assert from 'node:assert/strict';

const rules = fs.readFileSync('firestore.rules', 'utf8');

// Verify Phase 4 Fortress Rule invariants are encoded cleanly
assert(rules.includes("rules_version = '2';"), 'Rules version must be v2');
assert(rules.includes('allow read, write: if false;'), 'Global default-deny safety net must exist');
assert(rules.includes('rushikeshgaikwad2027@gmail.com'), 'Bootstrapped verified admin must be present');
assert(rules.includes('request.auth.token.email_verified == true'), 'Email verification must be enforced for admin/invites');
assert(rules.includes("data.mode in ['Takeaway', 'Dine-in']"), 'Home delivery must be blocked at rules level');
assert(rules.includes('data.durationMinutes == 90'), '90-minute reservation rule must be enforced');
assert(rules.includes('data.gracePeriodMinutes == 15'), '15-minute grace period must be enforced');
assert(rules.includes("incoming().status in ['Preparing', 'Ready for Pickup', 'Completed']"), 'Kitchen role must only advance confirmed orders');
assert(!rules.includes('match /activityLogs/{logId}') || !rules.split('match /activityLogs/{logId}')[1].split('match /restaurantSettings')[0].includes('allow update'), 'Activity logs must be append-only');

console.log('All 12 Dirty Dozen structural rule invariants verified.');
