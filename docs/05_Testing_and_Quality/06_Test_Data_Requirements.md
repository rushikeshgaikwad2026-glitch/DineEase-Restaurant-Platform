# DINEEASE – TEST DATA REQUIREMENTS

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | Test Data Requirements |
| Document ID | DINE-TEST-006 |
| Version | 1.0 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 08 January 2027 |
| Document Status | Draft for Review |
| Project Organization | TechBridge Solutions |
| Client Organization | The Urban Tadka |

---

## 1. Introduction

### 1.1 Purpose

This document defines the test data required to execute the functional, negative, boundary, integration and reporting test cases prepared for the DineEase application.

It identifies the data categories, sample records, test conditions, setup requirements and dependencies needed by the QA team.

### 1.2 Objectives

- Identify the data required for each functional module.
- Prepare representative positive and negative test data.
- Support boundary-value testing.
- Ensure consistency across related test cases.
- Avoid the use of real customer or payment information.
- Define test data preparation, refresh and cleanup requirements.
- Identify data dependencies that require business clarification.

### 1.3 Scope

The document covers test data requirements for:

1. Customer menu experience
2. Online food ordering
3. Guest checkout
4. Ordering mode selection
5. Restaurant order management
6. Order tracking
7. Order cancellation
8. Table reservations
9. Reservation modification and cancellation
10. No-show management
11. Kitchen operations
12. Payment management
13. User and access management
14. Business reporting
15. End-to-end integration

---

## 2. Test Data Preparation Approach

Test data will be prepared using controlled, synthetic records that represent realistic restaurant operations.

The data should cover:

- Valid records for successful workflows.
- Invalid records for validation and error handling.
- Boundary values for date, time, quantity and reservation rules.
- Records with unavailable menu items.
- Orders in different lifecycle statuses.
- Reservations in different booking statuses.
- Payment records for different payment methods.
- Data sets suitable for report generation.

### 2.1 Test Data Categories

| Category | Purpose |
|---|---|
| Positive Test Data | Validate successful application workflows |
| Negative Test Data | Validate rejection of invalid inputs |
| Boundary Test Data | Validate limits and cutoff conditions |
| Integration Test Data | Validate data exchange between modules |
| Reporting Test Data | Validate report calculations and summaries |
| Role-Based Test Data | Validate access permissions |

### 2.2 Data Identification

Each test data record should have a unique reference wherever practical.

Example:

| Prefix | Data Category |
|---|---|
| CUST | Customer |
| MENU | Menu Item |
| ORD | Order |
| RES | Reservation |
| PAY | Payment |
| USER | Application User |
| RPT | Reporting Dataset |

---

## 3. Customer Test Data

Customer data will support menu browsing, guest checkout, order placement, reservation creation, order tracking and cancellation workflows.

### 3.1 Sample Customer Records

| Customer ID | Customer Name | Email | Mobile | Customer Type | Data Status |
|---|---|---|---|---|---|
| CUST-001 | Rahul Sharma | rahul.test@example.com | Synthetic test number | Guest | Valid |
| CUST-002 | Priya Deshmukh | priya.test@example.com | Synthetic test number | Guest | Valid |
| CUST-003 | Arjun Patil | arjun.test@example.com | Synthetic test number | Guest | Valid |
| CUST-004 | Neha Kulkarni | neha.test@example.com | Synthetic test number | Guest | Valid |
| CUST-005 | Test Customer | Invalid email format | Synthetic test number | Guest | Invalid |
| CUST-006 | Boundary Customer | boundary.test@example.com | Synthetic test number | Guest | Boundary |

The mobile values should be generated within the approved test environment and must not belong to real individuals.

### 3.2 Customer Data Conditions

| Test Condition | Expected Use |
|---|---|
| Valid name, email and mobile | Successful guest checkout |
| Missing customer name | Required-field validation |
| Invalid email format | Email validation |
| Missing mobile number | Required-field validation, if mobile is mandatory |
| Duplicate contact details | Duplicate-handling validation, if applicable |
| Maximum permitted input length | Boundary testing |
| Special characters in name | Input validation |

**Pending clarification:** The final mandatory customer fields, mobile verification requirements and duplicate-customer handling rules must be confirmed.

---

## 4. Menu Test Data

Menu data will support menu browsing, item selection, quantity updates, customization and availability validation.

### 4.1 Sample Menu Records

| Menu ID | Item Name | Category | Unit Price | Availability | Test Purpose |
|---|---|---|---:|---|---|
| MENU-001 | Paneer Butter Masala | Indian | ₹250 | Available | Valid item selection |
| MENU-002 | Veg Fried Rice | Chinese | ₹180 | Available | Valid item selection |
| MENU-003 | Hakka Noodles | Chinese | ₹200 | Available | Valid item selection |
| MENU-004 | White Sauce Pasta | Continental | ₹280 | Available | Valid item selection |
| MENU-005 | Butter Naan | Indian | ₹40 | Available | Multiple item ordering |
| MENU-006 | Masala Papad | Indian | ₹60 | Unavailable | Out-of-stock validation |
| MENU-007 | Test Special Item | Indian | ₹0 | Available | Price validation |
| MENU-008 | Seasonal Special | Continental | ₹350 | Temporarily unavailable | Availability validation |

These prices are sample test values and are not a confirmed production menu or final commercial price list.

### 4.2 Menu Data Conditions

| Condition | Expected Validation |
|---|---|
| Available item | Customer can select the item |
| Unavailable item | Item cannot be ordered |
| Zero price | System handles invalid or unapproved pricing according to business rules |
| Valid positive price | Correct price is displayed |
| Multiple categories | Menu filters and categories work correctly |
| Item with customization | Available options are displayed |
| Item without customization | Customer can proceed without selecting optional customizations |

### 4.3 Customization Test Data

| Customization ID | Menu Item | Option | Sample Value |
|---|---|---|---|
| CUSTM-001 | Paneer Butter Masala | Spice Level | Medium |
| CUSTM-002 | Paneer Butter Masala | Spice Level | High |
| CUSTM-003 | Hakka Noodles | Preparation Preference | Less Spicy |
| CUSTM-004 | White Sauce Pasta | Extra Cheese | Yes |

Customization availability, additional charges and mandatory selection rules require confirmation against the approved menu configuration.

---

## 5. Online Food Order Test Data

Order data will support cart operations, order submission, staff confirmation, kitchen preparation and customer tracking.

### 5.1 Sample Order Records

| Order ID | Customer ID | Items | Quantity | Ordering Mode | Initial Status |
|---|---|---|---:|---|---|
| ORD-001 | CUST-001 | Paneer Butter Masala | 2 | Takeaway | Placed |
| ORD-002 | CUST-002 | Veg Fried Rice | 1 | Takeaway | Placed |
| ORD-003 | CUST-003 | Hakka Noodles, Butter Naan | 2, 3 | Takeaway | Placed |
| ORD-004 | CUST-004 | White Sauce Pasta | 1 | Dine-in | Pending clarification |
| ORD-005 | CUST-001 | Paneer Butter Masala | 1 | Takeaway | Rejected |
| ORD-006 | CUST-002 | Veg Fried Rice | 2 | Takeaway | Completed |

The dine-in example is retained for test planning, but execution depends on the final approved dine-in workflow.

### 5.2 Order Lifecycle Test Data

| Test Data ID | Order ID | Status | Purpose |
|---|---|---|---|
| ORD-STATUS-001 | ORD-101 | Placed | Newly submitted order |
| ORD-STATUS-002 | ORD-102 | Confirmed | Staff-confirmed order |
| ORD-STATUS-003 | ORD-103 | Preparing | Kitchen preparation |
| ORD-STATUS-004 | ORD-104 | Ready for Pickup | Order ready for customer |
| ORD-STATUS-005 | ORD-105 | Completed | Completed order |
| ORD-STATUS-006 | ORD-106 | Rejected | Rejected order |

### 5.3 Order Data Conditions

- Order containing one menu item.
- Order containing multiple menu items.
- Order containing multiple quantities of the same item.
- Order containing an unavailable menu item.
- Order with an invalid quantity.
- Order with empty cart.
- Order with valid and invalid customizations.
- Order submitted successfully.
- Order awaiting staff confirmation.
- Order rejected by restaurant staff.
- Order moving through the preparation lifecycle.
- Order cancellation request submitted by customer.

### 5.4 Sample Cart Calculation

| Item | Quantity | Unit Price | Subtotal |
|---|---:|---:|---:|
| Paneer Butter Masala | 2 | ₹250 | ₹500 |
| Butter Naan | 1 | ₹40 | ₹40 |
| Masala Papad | 1 | ₹60 | ₹60 |
| **Total Item Subtotal** | | | **₹600** |

The sample calculation validates item quantity and subtotal logic only. Taxes, discounts, packaging charges and other applicable fees must be tested after their business rules are confirmed.

---

## 6. Reservation Test Data

Reservation data will support table availability, booking creation, confirmation, modification, cancellation and no-show workflows.

### 6.1 Sample Reservation Records

| Reservation ID | Customer ID | Party Size | Reservation Date | Reservation Time | Duration | Status |
|---|---|---:|---|---|---|---|
| RES-001 | CUST-001 | 2 | Test Date A | 7:00 PM | 90 minutes | Confirmed |
| RES-002 | CUST-002 | 4 | Test Date A | 7:30 PM | 90 minutes | Confirmed |
| RES-003 | CUST-003 | 3 | Test Date A | 8:00 PM | 90 minutes | Pending |
| RES-004 | CUST-004 | 6 | Test Date B | 7:00 PM | 90 minutes | Confirmed |
| RES-005 | CUST-001 | 2 | Test Date B | 8:00 PM | 90 minutes | Cancelled |
| RES-006 | CUST-002 | 4 | Test Date C | 7:00 PM | 90 minutes | No-Show |

Test Date A, B and C must be replaced with dates configured in the test environment and within approved restaurant operating hours.

### 6.2 Reservation Boundary Data

| Test Data ID | Condition | Sample Input / Timing | Purpose |
|---|---|---|---|
| RES-BND-001 | Valid booking | Available date and time | Successful booking |
| RES-BND-002 | Past booking date | Previous calendar date | Date validation |
| RES-BND-003 | Fully occupied slot | No available table | Availability validation |
| RES-BND-004 | Minimum party size | One customer | Boundary validation |
| RES-BND-005 | Large party size | Party size exceeding available capacity | Capacity validation |
| RES-BND-006 | Modification before cutoff | 2 hours 1 minute before reservation | Eligible modification |
| RES-BND-007 | Modification after cutoff | 1 hour 59 minutes before reservation | Restricted modification |
| RES-BND-008 | Exact modification cutoff | Exactly 2 hours before reservation | Boundary clarification |
| RES-BND-009 | No-show before grace expiry | 14 minutes after reservation time | No-show restriction |
| RES-BND-010 | Exact no-show boundary | Exactly 15 minutes after reservation time | Boundary clarification |
| RES-BND-011 | No-show after grace expiry | 16 minutes after reservation time | No-show eligibility |

### 6.3 Reservation Data Dependencies

The following details must be confirmed before final execution:

- Table capacities and seating arrangements.
- Restaurant operating hours.
- Available reservation intervals.
- Table allocation and combination rules.
- Whether overlapping reservations are permitted under any conditions.
- Exact two-hour modification and cancellation cutoff behavior.
- Exact 15-minute no-show boundary behavior.
- Notification channels for confirmations and reminders.

The 90-minute duration, two-hour cutoff and 15-minute grace period are established preliminary business rules; boundary interpretation and operational configuration still require confirmation.

---

## 7. Kitchen Operations Test Data

Kitchen test data will validate the visibility and processing of confirmed orders.

### 7.1 Sample Kitchen Queue

| Kitchen Record ID | Order ID | Order Status | Kitchen Action |
|---|---|---|---|
| KIT-001 | ORD-101 | Confirmed | Display in kitchen queue |
| KIT-002 | ORD-102 | Preparing | Update preparation status |
| KIT-003 | ORD-103 | Ready for Pickup | Display completed preparation |
| KIT-004 | ORD-104 | Rejected | Ensure rejected order is not prepared |
| KIT-005 | ORD-105 | Completed | Validate final status visibility |

### 7.2 Kitchen Data Conditions

- Confirmed order visible in kitchen dashboard.
- Unconfirmed order not incorrectly treated as ready for preparation.
- Rejected order excluded from active preparation queue.
- Preparation status updated successfully.
- Status update reflected in customer tracking.
- Multiple orders displayed in the correct queue.
- Order details remain consistent between restaurant and kitchen interfaces.

---

## 8. Payment Test Data

Payment data will support the validation of payment methods, payment information and cash payment recording.

### 8.1 Supported Payment Methods

| Payment ID | Payment Method | Test Condition |
|---|---|---|
| PAY-001 | UPI | Successful payment test through approved test gateway |
| PAY-002 | UPI | Failed or declined payment response |
| PAY-003 | Debit Card | Successful sandbox payment |
| PAY-004 | Credit Card | Failed or declined sandbox payment |
| PAY-005 | Cash at Restaurant | Cash payment recording |
| PAY-006 | Digital Payment | Pending payment response |
| PAY-007 | Digital Payment | Duplicate callback or repeated response |

### 8.2 Payment Test Conditions

- Successful digital payment.
- Failed digital payment.
- Pending payment.
- Duplicate payment notification.
- Cash payment recording.
- Payment amount mismatch.
- Payment status displayed correctly.
- Payment information linked to the correct order.
- Cancellation and refund handling, once approved business rules are available.

### 8.3 Payment Data Safety

- Use only approved payment sandbox environments.
- Never store real card numbers, CVV values, UPI PINs or banking credentials in test documentation.
- Use payment gateway-provided test tokens and test credentials where available.
- Restrict access to payment test configuration.
- Do not use real financial accounts for test execution.

**Pending clarification:** Digital payment capture timing, refund eligibility, refund processing and cancellation-payment relationships must be confirmed before corresponding tests can be finalized.

---

## 9. User and Access Management Test Data

The following user profiles will support role-based access validation.

### 9.1 Sample User Profiles

| User ID | Role | Sample Account | Test Purpose |
|---|---|---|---|
| USER-001 | Administrator | admin.test@dineease.example | Administrative access |
| USER-002 | Restaurant Manager | manager.test@dineease.example | Order and reservation management |
| USER-003 | Cashier | cashier.test@dineease.example | Payment and cashier functions |
| USER-004 | Kitchen Staff | kitchen.test@dineease.example | Kitchen dashboard access |
| USER-005 | Customer | customer.test@dineease.example | Customer-facing functionality |
| USER-006 | Unauthorized User | unauthorized.test@dineease.example | Access restriction validation |

### 9.2 Access Test Conditions

- Valid user login.
- Invalid login credentials.
- Access to authorized functionality.
- Attempt to access restricted functionality.
- Session expiration.
- Logout behavior.
- Unauthorized access to administrative functions.
- Kitchen staff access to kitchen-related functions.
- Cashier access to payment-related functions.

All accounts are sample identities. Passwords and authentication secrets must be generated and managed securely within the test environment.

The final permission matrix must be validated before role-based test execution.

---

## 10. Reporting Test Data

Reporting test data will support the validation of daily sales, order summaries and reservation reports.

### 10.1 Sample Order Reporting Dataset

| Order ID | Order Date | Order Status | Item Subtotal | Payment Method |
|---|---|---|---:|---|
| ORD-RPT-001 | Test Date A | Completed | ₹600 | UPI |
| ORD-RPT-002 | Test Date A | Completed | ₹280 | Cash |
| ORD-RPT-003 | Test Date A | Rejected | ₹180 | Not applicable |
| ORD-RPT-004 | Test Date A | Preparing | ₹450 | Pending |
| ORD-RPT-005 | Test Date B | Completed | ₹350 | Debit Card |

### 10.2 Sample Reservation Reporting Dataset

| Reservation ID | Reservation Date | Party Size | Status |
|---|---|---:|---|
| RES-RPT-001 | Test Date A | 2 | Confirmed |
| RES-RPT-002 | Test Date A | 4 | Completed |
| RES-RPT-003 | Test Date A | 3 | Cancelled |
| RES-RPT-004 | Test Date B | 6 | No-Show |
| RES-RPT-005 | Test Date B | 2 | Confirmed |

### 10.3 Reporting Test Conditions

- Report generated for a single date.
- Report generated for a date range.
- Report with completed orders.
- Report containing rejected orders.
- Report containing pending orders.
- Report with multiple payment methods.
- Report with no matching records.
- Reservation report with confirmed, cancelled and no-show records.
- Report totals compared with underlying source records.
- Report filters and sorting validated.

**Pending clarification:** The business must confirm whether sales reports include taxes, discounts, refunds, cancelled orders and pending payments. Report fields, grouping and calculation definitions must also be finalized.

---

## 11. Negative and Boundary Test Data Summary

| Data ID | Module | Test Condition | Expected Validation |
|---|---|---|---|
| NEG-001 | Customer | Invalid email format | Validation message |
| NEG-002 | Customer | Missing mandatory field | Submission prevented |
| NEG-003 | Menu | Unavailable item selected | Ordering prevented |
| NEG-004 | Ordering | Empty cart submission | Submission prevented |
| NEG-005 | Ordering | Invalid quantity | Quantity validation |
| NEG-006 | Ordering | Invalid customization | Validation message |
| NEG-007 | Reservation | Past date selected | Booking prevented |
| NEG-008 | Reservation | Fully occupied slot | Alternative availability or rejection |
| NEG-009 | Reservation | Party size exceeds capacity | Capacity validation |
| NEG-010 | Reservation | Modification after cutoff | Modification restricted |
| NEG-011 | Reservation | Cancellation after cutoff | Cancellation restricted |
| NEG-012 | No-Show | No-show action before grace expiry | Action restricted |
| NEG-013 | Payment | Failed digital payment | Failure handled correctly |
| NEG-014 | Payment | Duplicate payment response | Duplicate handling |
| NEG-015 | Access | Unauthorized role access | Access denied |
| NEG-016 | Reporting | Invalid report date range | Validation message |

---

## 12. Test Data Preparation and Management

### 12.1 Preparation Responsibilities

| Responsibility | Owner |
|---|---|
| Identify business test data requirements | Business Analyst |
| Prepare test data records | QA Team |
| Configure test users and roles | Development / Environment Team |
| Configure menu and reservation data | Development / QA Team |
| Configure payment sandbox | Development / Integration Team |
| Validate reporting datasets | QA Team |
| Review business-sensitive test conditions | Business Owner / Relevant Stakeholders |

### 12.2 Test Data Preparation Guidelines

- Use synthetic customer identities and contact information.
- Maintain unique IDs for orders, reservations and payments.
- Prepare reusable test records where appropriate.
- Keep test data consistent across related modules.
- Ensure each test case references the required test data.
- Record any test data dependency or configuration issue.
- Refresh records when previous test execution changes their status.
- Maintain a record of test data changes.

### 12.3 Data Reset and Cleanup

Test data should be reset or refreshed when:

- An order has reached a final status and cannot be reused.
- A reservation has been cancelled or marked as a no-show.
- A payment record has reached a final state.
- A test requires an unused menu item or reservation slot.
- Test execution has modified data required by another test.
- Duplicate or invalid records interfere with subsequent testing.

Test data cleanup must not remove records required for defect investigation or execution evidence.

---

## 13. Test Data Dependencies and Open Clarifications

| Dependency ID | Area | Dependency | Impact on Testing |
|---|---|---|---|
| TD-001 | Ordering Mode | Final dine-in ordering method | Dine-in test data setup |
| TD-002 | Menu | Approved menu and customization data | Menu and order validation |
| TD-003 | Reservation | Table capacities and seating arrangement | Availability test setup |
| TD-004 | Reservation | Operating hours and reservation intervals | Booking date/time setup |
| TD-005 | Reservation | Exact two-hour cutoff behavior | Boundary test execution |
| TD-006 | Reservation | Exact 15-minute grace-period boundary | No-show boundary execution |
| TD-007 | Notification | Approved notification channels | Confirmation and reminder tests |
| TD-008 | Payment | Digital payment capture timing | Payment workflow setup |
| TD-009 | Payment | Refund and cancellation rules | Refund test setup |
| TD-010 | Reporting | Approved report fields and calculations | Reporting dataset validation |
| TD-011 | Access | Approved role-permission matrix | Role-based test setup |

---

## 14. Test Data Readiness Criteria

### 14.1 Entry Criteria

Test data can be considered ready for a particular test when:

- Required sample records are available.
- Test environment is accessible.
- Relevant application configuration is complete.
- Required user roles are configured.
- Required menu, order or reservation records are prepared.
- External integrations are available in an approved test mode.
- Relevant business rules are sufficiently defined.

### 14.2 Exit Criteria

Test data preparation can be considered complete when:

- Required test records have been created.
- Data values are reviewed for consistency.
- Positive and negative test conditions are covered.
- Boundary conditions are identified.
- Sensitive information is excluded.
- Data dependencies and blockers are documented.
- Test cases can be associated with the required data records.

---

## 15. Conclusion

This document establishes the test data requirements for the DineEase testing activities.

The defined sample records and test conditions provide a foundation for validating customer ordering, restaurant operations, reservations, payments, user access and business reporting.

The data is intended for controlled test-environment use. Final execution readiness depends on the availability of configured test environments, approved business rules, integration settings and the resolution of identified dependencies.

---

**Document End**