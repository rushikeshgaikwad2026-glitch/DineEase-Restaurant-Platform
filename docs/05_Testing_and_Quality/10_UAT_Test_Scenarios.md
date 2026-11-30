# DINEEASE – UAT TEST SCENARIOS AND SCRIPTS

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | UAT Test Scenarios and Scripts |
| Document ID | DINE-UAT-002 |
| Version | 1.0 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 16 January 2027 |
| Document Status | Draft for Review |
| Project Organization | TechBridge Solutions |
| Client Organization | The Urban Tadka |

---

## 1. Introduction

### 1.1 Purpose

This document defines the business-oriented test scenarios and execution scripts required to validate the DineEase application during User Acceptance Testing.

It provides step-by-step instructions for business representatives to verify whether the application supports the intended restaurant operations and customer journeys.

### 1.2 Objectives

- Validate important business workflows from an end-user perspective.
- Confirm that application functionality supports agreed business requirements.
- Verify customer, restaurant staff and kitchen workflows.
- Identify usability concerns and business process gaps.
- Record actual outcomes against expected business results.
- Support UAT execution, issue reporting and acceptance decisions.

### 1.3 Reference Documents

| Reference | Document |
|---|---|
| DINE-UAT-001 | User Acceptance Testing Plan |
| DINE-TEST-004 | Detailed Test Cases |
| DINE-TEST-005 | Requirements Traceability Matrix |
| DINE-TEST-006 | Test Data Requirements |
| DINE-TEST-007 | Test Execution Log |
| DINE-TEST-008 | Defect Log |

---

## 2. UAT Execution Guidelines

### 2.1 Execution Instructions

Business participants should:

1. Review the scenario objective.
2. Confirm that the required application environment is accessible.
3. Check the preconditions.
4. Use the specified test data.
5. Follow the execution steps in sequence.
6. Compare the observed outcome with the expected result.
7. Record the actual result.
8. Mark the execution status.
9. Report unexpected behavior or business concerns.
10. Attach supporting evidence where applicable.

### 2.2 UAT Status Definitions

| Status | Description |
|---|---|
| Not Executed | Scenario has not been executed |
| Passed | Observed business outcome meets the expected result |
| Failed | Observed outcome does not meet the expected result |
| Blocked | Scenario cannot proceed because of an unresolved dependency |
| Retest Required | Scenario requires further validation after a correction |
| Not Applicable | Scenario is excluded from the approved UAT scope with justification |

### 2.3 Execution Record

Each scenario should have the following information recorded:

| Field | Details |
|---|---|
| UAT Scenario ID | Unique scenario reference |
| Executed By | Business participant |
| Execution Date | Actual execution date |
| Environment | UAT environment |
| Actual Result | Observed business outcome |
| Status | Execution status |
| Issue / Defect ID | Related issue reference, if applicable |
| Evidence Reference | Screenshot or supporting evidence |
| Remarks | Additional business feedback |

---

## 3. Customer-Facing UAT Scenarios

### UAT-001: Browse Restaurant Menu

**Business Objective:** Validate that customers can browse the restaurant menu and view available food items.

**Primary Participant:** Customer

**Preconditions:**
- DineEase customer interface is accessible.
- Menu data is configured.
- Available and unavailable items exist.

**Test Data:**
- MENU-001: Paneer Butter Masala
- MENU-002: Veg Fried Rice
- MENU-006: Masala Papad

**Execution Steps:**

1. Open the DineEase customer interface.
2. Navigate to the restaurant menu.
3. Browse the available food categories.
4. Select the Indian cuisine category.
5. View the Paneer Butter Masala item.
6. Navigate to the Chinese cuisine category.
7. View the Veg Fried Rice item.
8. Check the availability of Masala Papad.

**Expected Business Outcome:**
- Customer can access the restaurant menu.
- Food items are displayed under their appropriate categories.
- Item names and prices are visible.
- Unavailable items are clearly identified or disabled according to the approved design.
- Customer can navigate between menu categories.

**Acceptance Criteria:**
- Menu information is understandable and accurate.
- Availability information is consistent with the configured menu data.
- Customer can browse the menu without unnecessary difficulty.

**Initial Status:** Not Executed

---

### UAT-002: Place a Takeaway Food Order

**Business Objective:** Validate that a customer can select food items and submit a takeaway order.

**Primary Participant:** Customer

**Preconditions:**
- Customer ordering functionality is available.
- Menu items are configured.
- Takeaway ordering is enabled.
- Required customer information fields are configured.

**Test Data:**
- Customer: CUST-001
- Item: MENU-001
- Quantity: 2
- Ordering Mode: Takeaway

**Execution Steps:**

1. Open the customer interface.
2. Browse the available menu.
3. Select Paneer Butter Masala.
4. Enter quantity as 2.
5. Add the item to the cart.
6. Review the cart summary.
7. Select Takeaway as the ordering mode.
8. Enter the required guest details.
9. Review the order summary.
10. Submit the order.

**Expected Business Outcome:**
- Selected item and quantity are displayed correctly.
- Order summary reflects the selected items.
- Customer details are recorded.
- Takeaway mode is associated with the order.
- A valid order is created with an initial Placed status.
- The order is available for restaurant staff review.

**Acceptance Criteria:**
- Order information is recorded correctly.
- Customer receives an appropriate order acknowledgement.
- Order is available in the restaurant order management interface.

**Initial Status:** Not Executed

---

### UAT-003: Complete Guest Checkout

**Business Objective:** Validate that customers can complete an order without creating a mandatory registered account.

**Primary Participant:** Customer

**Preconditions:**
- Guest checkout is enabled.
- Menu and ordering functionality are available.

**Test Data:**
- Customer: CUST-002
- Email: priya.test@example.com
- Item: MENU-002
- Ordering Mode: Takeaway

**Execution Steps:**

1. Open the customer interface.
2. Select Veg Fried Rice.
3. Add the item to the cart.
4. Proceed to checkout.
5. Select the guest checkout option.
6. Enter the required customer information.
7. Review the order summary.
8. Submit the order.

**Expected Business Outcome:**
- Customer can proceed without mandatory account registration.
- Required guest information is captured.
- Order is submitted successfully.
- Order reference and acknowledgement are provided according to the configured workflow.

**Acceptance Criteria:**
- Guest checkout is available.
- Required information is validated.
- Order submission is completed without requiring account creation.

**Initial Status:** Not Executed

---

### UAT-004: Place an Order Containing Multiple Items

**Business Objective:** Verify that customers can order multiple menu items in a single transaction.

**Primary Participant:** Customer

**Preconditions:**
- Menu contains multiple available items.
- Cart functionality is available.

**Test Data:**

| Item | Quantity | Unit Price |
|---|---:|---:|
| Paneer Butter Masala | 2 | ₹250 |
| Butter Naan | 1 | ₹40 |
| Masala Papad | 1 | ₹60 |

**Execution Steps:**

1. Open the menu.
2. Select two Paneer Butter Masala items.
3. Add one Butter Naan.
4. Add one Masala Papad.
5. Open the cart.
6. Review the item quantities.
7. Review the calculated item subtotal.
8. Proceed to checkout.
9. Submit the order.

**Expected Business Outcome:**
- All selected items are present in the cart.
- Item quantities are correct.
- Item subtotal is ₹600 before taxes and other charges.
- The submitted order contains all selected items.

**Acceptance Criteria:**
- No selected item is missing.
- Quantities and item prices are correctly reflected.
- Subtotal calculation is accurate.

**Initial Status:** Not Executed

---

### UAT-005: Validate Ordering Mode Selection

**Business Objective:** Confirm that customers can select an available ordering mode.

**Primary Participant:** Customer

**Preconditions:**
- Approved ordering modes are configured.
- Takeaway ordering is enabled.
- Dine-in workflow has been clarified and implemented before testing that option.

**Test Data:**
- Customer: CUST-003
- Ordering Mode: Takeaway
- Dine-in: Subject to approved workflow

**Execution Steps:**

1. Open the customer ordering interface.
2. Add an available menu item to the cart.
3. Proceed to the ordering mode selection screen.
4. Review the available ordering options.
5. Select Takeaway.
6. Continue with checkout.
7. Verify that the selected mode is reflected in the order details.
8. If the approved dine-in workflow is available, repeat the process using that mode.

**Expected Business Outcome:**
- Available ordering modes are displayed.
- Takeaway selection is recorded correctly.
- The selected ordering mode is associated with the submitted order.
- Dine-in selection follows the approved business workflow.

**Acceptance Criteria:**
- Ordering mode is correctly captured.
- Unavailable or unapproved modes are not offered as active options.
- Dine-in behavior matches the final approved requirement.

**Dependency:** Dine-in ordering method requires business clarification.

**Initial Status:** Takeaway – Not Executed; Dine-in – Blocked Pending Clarification

---

## 4. Restaurant Order Management UAT Scenarios

### UAT-006: Review Incoming Orders

**Business Objective:** Validate that restaurant staff can review customer-submitted orders.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- At least one customer order has been submitted.
- Manager account is configured.
- Order management interface is accessible.

**Test Data:**
- Order: ORD-001
- Initial Status: Placed

**Execution Steps:**

1. Log in using the manager account.
2. Navigate to the order management dashboard.
3. Open the incoming orders section.
4. Locate ORD-001.
5. Review customer details.
6. Review selected food items and quantities.
7. Review ordering mode.
8. Verify the initial order status.

**Expected Business Outcome:**
- Newly submitted orders are visible to the manager.
- Customer and order information is available.
- Item details and quantities are accurate.
- Order status is displayed correctly.

**Acceptance Criteria:**
- Staff can locate incoming orders.
- Order details are consistent with the customer submission.
- Orders are available for further processing.

**Initial Status:** Not Executed

---

### UAT-007: Confirm an Incoming Order

**Business Objective:** Verify that restaurant staff can confirm a valid customer order.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- A valid order is available with Placed status.
- Manager has the required permissions.

**Test Data:**
- Order: ORD-002
- Initial Status: Placed

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Open the incoming order list.
3. Select ORD-002.
4. Review item availability.
5. Review order information.
6. Select the Confirm Order action.
7. Confirm the action if prompted.
8. Review the updated order status.
9. Verify kitchen order visibility.

**Expected Business Outcome:**
- Manager can confirm the order.
- Order status changes to Confirmed.
- The confirmed order becomes available to the kitchen dashboard.
- Customer tracking reflects the appropriate status.

**Acceptance Criteria:**
- Only authorized staff can confirm orders.
- Confirmation is recorded correctly.
- The order is transferred to the next operational stage.

**Initial Status:** Not Executed

---

### UAT-008: Reject an Incoming Order

**Business Objective:** Validate that restaurant staff can reject an order that cannot be fulfilled.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- A valid Placed order is available.
- Manager has order review permissions.
- Rejection rules are configured.

**Test Data:**
- Order: ORD-005
- Initial Status: Placed

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Open the incoming orders dashboard.
3. Select the relevant order.
4. Review order details.
5. Identify the reason for rejection.
6. Select the Reject Order action.
7. Provide a reason if required.
8. Confirm the rejection.
9. Verify the updated order status.
10. Review the customer-facing order status.

**Expected Business Outcome:**
- Manager can reject an eligible order.
- Order status changes to Rejected.
- The rejected order is not sent for preparation.
- Customer is informed according to the configured notification workflow.

**Acceptance Criteria:**
- Rejection is recorded accurately.
- Rejected orders do not enter the active kitchen preparation workflow.
- Customer-facing status is consistent.

**Initial Status:** Not Executed

---

### UAT-009: Review and Process Kitchen Orders

**Business Objective:** Validate that kitchen staff can view confirmed orders and process them.

**Primary Participant:** Kitchen Staff

**Preconditions:**
- Kitchen account is configured.
- At least one order has been confirmed.
- Kitchen dashboard is accessible.

**Test Data:**
- Order: ORD-102
- Initial Status: Confirmed

**Execution Steps:**

1. Log in using the kitchen staff account.
2. Open the kitchen dashboard.
3. Review the incoming confirmed orders.
4. Locate ORD-102.
5. Open the order details.
6. Review food items and quantities.
7. Begin food preparation.
8. Update the order status to Preparing.
9. Complete the preparation process.
10. Update the status to Ready for Pickup.

**Expected Business Outcome:**
- Confirmed order is visible to kitchen staff.
- Order details match the restaurant order.
- Preparation status can be updated.
- Updated status is reflected in the order tracking workflow.

**Acceptance Criteria:**
- Kitchen staff can access relevant orders.
- Order information is consistent.
- Preparation status updates are recorded correctly.

**Initial Status:** Not Executed

---

### UAT-010: Track Order Progress

**Business Objective:** Verify that customers can view the current status of their submitted orders.

**Primary Participant:** Customer

**Preconditions:**
- Customer has a valid submitted order.
- Order tracking functionality is enabled.

**Test Data:**
- Order: ORD-103
- Customer: CUST-003

**Execution Steps:**

1. Open the customer interface.
2. Access the order tracking section.
3. Locate ORD-103 using the available reference mechanism.
4. Review the current order status.
5. Ask the restaurant staff to update the order to Preparing.
6. Refresh or revisit the tracking screen.
7. Verify the updated status.
8. Repeat for Ready for Pickup and Completed, using the approved status transitions.

**Expected Business Outcome:**
- Customer can identify the correct order.
- Current order status is displayed.
- Valid status updates are reflected in customer tracking.
- Order information remains consistent between customer and staff interfaces.

**Acceptance Criteria:**
- Tracking information is accurate.
- Customer sees only appropriate order information.
- Status transitions follow the approved workflow.

**Initial Status:** Not Executed

---

### UAT-011: Request Order Cancellation

**Business Objective:** Validate that customers can request cancellation of an order.

**Primary Participant:** Customer

**Preconditions:**
- Customer has a valid order.
- Order cancellation request functionality is available.

**Test Data:**
- Order: ORD-104
- Customer: CUST-004

**Execution Steps:**

1. Open the customer interface.
2. Navigate to order history or tracking.
3. Select ORD-104.
4. Review the current order status.
5. Select the cancellation request option.
6. Enter a reason if required.
7. Submit the cancellation request.
8. Review the request acknowledgement.

**Expected Business Outcome:**
- Customer can submit an eligible cancellation request.
- Request is recorded.
- The order is not incorrectly marked as cancelled before the required staff decision.
- Customer receives appropriate acknowledgement.

**Acceptance Criteria:**
- Cancellation request is captured.
- Staff approval workflow is followed where required.
- Order status remains consistent with the approved cancellation policy.

**Initial Status:** Not Executed

---

### UAT-012: Review and Process Order Cancellation Request

**Business Objective:** Validate that restaurant staff can review and process customer cancellation requests.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- A customer cancellation request exists.
- Manager has the required permissions.
- Cancellation rules are approved.

**Test Data:**
- Order: ORD-104
- Cancellation Request: Submitted

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Navigate to cancellation requests.
3. Locate the request for ORD-104.
4. Review the order status.
5. Review the cancellation reason.
6. Evaluate the request according to the approved policy.
7. Approve or reject the request.
8. Verify the resulting order status.
9. Review the payment impact where applicable.

**Expected Business Outcome:**
- Manager can review cancellation requests.
- Decision is recorded.
- Order status reflects the approved outcome.
- Payment handling follows the approved cancellation and refund rules.

**Acceptance Criteria:**
- Only authorized staff can process the request.
- Cancellation decision is recorded.
- Financial handling is consistent with the approved business policy.

**Dependency:** Refund and cancellation payment rules must be finalized.

**Initial Status:** Blocked Pending Business Clarification

---

## 5. Table Reservation UAT Scenarios

### UAT-013: Create a Table Reservation

**Business Objective:** Validate that a customer can create an eligible table reservation.

**Primary Participant:** Customer

**Preconditions:**
- Reservation functionality is available.
- Table configuration is completed.
- Operating hours and booking slots are configured.

**Test Data:**
- Customer: CUST-001
- Party Size: 2
- Reservation Duration: 90 minutes
- Date and Time: Approved available test slot

**Execution Steps:**

1. Open the DineEase customer interface.
2. Navigate to table reservations.
3. Select an eligible reservation date.
4. Select an available time slot.
5. Enter party size.
6. Review the available table options, if presented.
7. Enter the required customer details.
8. Submit the reservation.
9. Review the booking confirmation.
10. Record the generated reservation reference.

**Expected Business Outcome:**
- Customer can select an eligible reservation slot.
- System checks availability using approved allocation rules.
- Reservation is created successfully.
- Booking reference is generated.
- Reservation details are available to restaurant staff.

**Acceptance Criteria:**
- Booking is created only for eligible slots.
- Party size and reservation information are recorded correctly.
- Reservation duration follows the approved 90-minute rule.
- Confirmation follows the configured notification process.

**Initial Status:** Blocked Pending Reservation Configuration

---

### UAT-014: Review Table Reservations

**Business Objective:** Verify that restaurant staff can view and manage customer reservations.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- Reservation records exist.
- Manager account is configured.
- Reservation management interface is accessible.

**Test Data:**
- RES-001
- RES-002
- RES-003

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Navigate to the reservation dashboard.
3. Select the relevant reservation date.
4. Review the reservation list.
5. Open RES-001.
6. Verify customer details.
7. Verify party size and reservation time.
8. Review reservation status.
9. Repeat for other sample reservations.

**Expected Business Outcome:**
- Staff can view reservation records.
- Customer information is displayed accurately.
- Reservation date, time and party size are visible.
- Reservation status is correctly represented.

**Acceptance Criteria:**
- Staff can locate reservations.
- Reservation information is consistent with customer submissions.
- Authorized staff can access the reservation management functions.

**Initial Status:** Not Executed

---

### UAT-015: Modify an Existing Reservation

**Business Objective:** Validate that a customer can modify an eligible reservation.

**Primary Participant:** Customer

**Preconditions:**
- A confirmed reservation exists.
- Modification functionality is enabled.
- The reservation is within the approved modification window.

**Test Data:**
- Reservation: RES-001
- Requested Change: Approved alternative time slot

**Execution Steps:**

1. Open the customer interface.
2. Navigate to reservation details.
3. Locate RES-001.
4. Select the modification option.
5. Review available alternative slots.
6. Select an eligible alternative slot.
7. Review updated reservation details.
8. Submit the modification.
9. Verify the updated reservation information.

**Expected Business Outcome:**
- Customer can modify an eligible reservation.
- New slot availability is checked.
- Updated reservation information is recorded.
- The original reservation is not left in a conflicting active state.
- Customer receives an appropriate acknowledgement.

**Acceptance Criteria:**
- Modification follows the approved two-hour cutoff rule.
- New slot is available.
- Reservation details remain consistent.

**Dependency:** Exact cutoff boundary and reservation allocation rules require confirmation.

**Initial Status:** Partially Blocked Pending Business Clarification

---

### UAT-016: Cancel an Existing Reservation

**Business Objective:** Validate that customers can cancel eligible reservations.

**Primary Participant:** Customer

**Preconditions:**
- A confirmed reservation exists.
- Cancellation functionality is available.
- Cancellation rules are configured.

**Test Data:**
- Reservation: RES-005

**Execution Steps:**

1. Open the customer interface.
2. Navigate to reservation details.
3. Locate RES-005.
4. Select the cancellation option.
5. Review the cancellation information.
6. Confirm cancellation.
7. Verify the updated reservation status.
8. Check whether the table availability is updated according to the approved rules.

**Expected Business Outcome:**
- Eligible reservation can be cancelled.
- Reservation status changes to Cancelled.
- The table is made available according to the allocation rules.
- Customer receives appropriate confirmation.

**Acceptance Criteria:**
- Cancellation follows the approved cutoff rule.
- Cancellation is recorded correctly.
- Table availability is updated consistently.

**Dependency:** Exact two-hour cutoff interpretation and table-release rules require confirmation.

**Initial Status:** Partially Blocked Pending Business Clarification

---

### UAT-017: Manage Reservation No-Shows

**Business Objective:** Validate that restaurant staff can identify and manage no-show reservations.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- Reservation is confirmed.
- Reservation start time has passed.
- No-show grace period is configured.

**Test Data:**
- Reservation: RES-006
- Reservation Duration: 90 minutes
- Grace Period: 15 minutes

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Open the reservation dashboard.
3. Locate the reservation that has passed its scheduled start time.
4. Verify whether the customer has arrived.
5. Check the elapsed time since the reservation start.
6. Confirm that the 15-minute grace period has expired.
7. Apply the no-show action according to the approved workflow.
8. Verify the updated reservation status.
9. Check table availability.

**Expected Business Outcome:**
- Staff can identify reservations that have exceeded the grace period.
- Eligible no-show reservations can be marked accordingly.
- Table availability is updated according to approved allocation rules.
- Reservation status is recorded correctly.

**Acceptance Criteria:**
- No-show action is not applied before the approved grace period expires.
- Table release follows the agreed business rule.
- Staff can view the resulting status.

**Dependency:** Exact behavior at the 15-minute boundary requires confirmation.

**Initial Status:** Partially Blocked Pending Business Clarification

---

## 6. Payment and Reporting UAT Scenarios

### UAT-018: Record Cash Payment

**Business Objective:** Verify that cashier staff can record a cash payment against an order.

**Primary Participant:** Cashier

**Preconditions:**
- Cashier account is configured.
- An eligible order exists.
- Cash payment recording is available.

**Test Data:**
- Order: ORD-006
- Payment Method: Cash
- Sample Payment Amount: ₹600

**Execution Steps:**

1. Log in using the cashier account.
2. Open the payment management section.
3. Locate ORD-006.
4. Review the order amount.
5. Select Cash as the payment method.
6. Enter or confirm the payment amount.
7. Record the payment.
8. Review the payment information.
9. Verify that the payment is linked to the correct order.

**Expected Business Outcome:**
- Cashier can record an eligible cash payment.
- Payment method is recorded as Cash.
- Payment amount is associated with the correct order.
- Payment information is displayed accurately.

**Acceptance Criteria:**
- Cash payment record is saved correctly.
- Payment is linked to the appropriate order.
- Unauthorized users cannot perform cashier-only actions.

**Initial Status:** Not Executed

---

### UAT-019: Review Payment Information

**Business Objective:** Validate that authorized restaurant staff can review payment information.

**Primary Participant:** Cashier / Restaurant Manager

**Preconditions:**
- Relevant payment records exist.
- User has the appropriate permission.
- Payment information is configured.

**Test Data:**
- PAY-001
- PAY-005
- Associated sample order records

**Execution Steps:**

1. Log in using an authorized account.
2. Navigate to payment information.
3. Search for the relevant order.
4. Review the payment method.
5. Review the recorded amount.
6. Review the payment status.
7. Verify the order reference.
8. Compare the payment information with the source order record.

**Expected Business Outcome:**
- Authorized staff can view payment information.
- Payment method, amount and status are displayed accurately.
- Payment information is linked to the correct order.

**Acceptance Criteria:**
- Payment information is accurate.
- Role-based access is respected.
- Payment status follows the approved payment workflow.

**Dependency:** Digital payment capture timing and payment status rules require confirmation.

**Initial Status:** Partially Blocked Pending Business Clarification

---

### UAT-020: Generate Daily Sales Report

**Business Objective:** Verify that restaurant management can generate a daily sales report.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- Order data exists for the selected date.
- Reporting functionality is available.
- Sales calculation rules are approved.

**Test Data:**
- RPT-001
- RPT-002
- Sample completed and non-completed order records

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Navigate to the reporting dashboard.
3. Select Daily Sales Report.
4. Choose the required reporting date.
5. Generate the report.
6. Review the displayed sales information.
7. Compare the report values with the underlying eligible order records.
8. Review the totals and payment method breakdown, if included.

**Expected Business Outcome:**
- Daily sales report is generated.
- Report includes records according to the approved business rules.
- Totals and summaries are consistent with eligible source records.

**Acceptance Criteria:**
- Correct reporting date is applied.
- Sales figures match approved calculation rules.
- Authorized staff can access the report.

**Dependency:** Treatment of taxes, discounts, refunds, rejected orders and pending payments requires confirmation.

**Initial Status:** Blocked Pending Reporting Clarification

---

### UAT-021: Generate Order Summary Report

**Business Objective:** Verify that restaurant management can generate an order summary report.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- Order records exist.
- Reporting functionality is available.
- Report filters and fields are configured.

**Test Data:**
- ORD-RPT-001 to ORD-RPT-005

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Navigate to reporting.
3. Select Order Summary Report.
4. Choose the required date range.
5. Apply available filters.
6. Generate the report.
7. Review order references and statuses.
8. Compare selected records against the underlying order data.
9. Review summary totals.

**Expected Business Outcome:**
- Report is generated for the selected criteria.
- Relevant order records are displayed.
- Order statuses and summaries are consistent with source data.

**Acceptance Criteria:**
- Report filters work as intended.
- Records are neither incorrectly omitted nor duplicated.
- Summary values match approved reporting rules.

**Dependency:** Final report fields, filters and calculations require confirmation.

**Initial Status:** Partially Blocked Pending Reporting Clarification

---

### UAT-022: Generate Reservation Report

**Business Objective:** Verify that management can generate a report containing reservation information.

**Primary Participant:** Restaurant Manager

**Preconditions:**
- Reservation records exist.
- Reporting functionality is available.
- Reservation report definitions are approved.

**Test Data:**
- RES-RPT-001 to RES-RPT-005

**Execution Steps:**

1. Log in as Restaurant Manager.
2. Navigate to the reporting dashboard.
3. Select Reservation Report.
4. Select the required date range.
5. Generate the report.
6. Review reservation references.
7. Review party sizes and booking dates.
8. Review reservation statuses.
9. Compare the output against source reservation records.

**Expected Business Outcome:**
- Reservation report is generated.
- Relevant reservations are displayed.
- Reservation statuses and party sizes are accurate.
- Report output reflects the selected reporting criteria.

**Acceptance Criteria:**
- Reservation data is accurate.
- Report filters operate correctly.
- Authorized management users can access the report.

**Dependency:** Final report fields and calculations require confirmation.

**Initial Status:** Partially Blocked Pending Reporting Clarification

---

## 7. User Access and End-to-End UAT Scenarios

### UAT-023: Validate Staff Role Permissions

**Business Objective:** Confirm that staff members can access only the functionality authorized for their roles.

**Primary Participant:** Administrator / Restaurant Staff

**Preconditions:**
- Test accounts exist for each role.
- Role-permission configuration is available.

**Test Data:**
- USER-001: Administrator
- USER-002: Restaurant Manager
- USER-003: Cashier
- USER-004: Kitchen Staff
- USER-006: Unauthorized User

**Execution Steps:**

1. Log in using the Administrator account.
2. Review access to administrative functions.
3. Log out.
4. Log in using the Restaurant Manager account.
5. Review order and reservation management access.
6. Log out.
7. Log in using the Cashier account.
8. Review payment-related access.
9. Log out.
10. Log in using the Kitchen Staff account.
11. Review kitchen dashboard access.
12. Attempt to access an unauthorized administrative function.
13. Record the observed access behavior.

**Expected Business Outcome:**
- Each role can access the functions assigned to it.
- Restricted functionality is not accessible to unauthorized roles.
- Access restrictions are applied consistently.

**Acceptance Criteria:**
- Role permissions match the approved permission matrix.
- Unauthorized access attempts are prevented.
- Users can perform their intended business responsibilities.

**Dependency:** Final role-permission matrix requires validation.

**Initial Status:** Partially Blocked Pending Permission Review

---

### UAT-024: Complete End-to-End Food Ordering Journey

**Business Objective:** Validate the complete customer-to-kitchen order workflow.

**Primary Participants:** Customer, Restaurant Manager and Kitchen Staff

**Preconditions:**
- Customer ordering functionality is available.
- Menu data is configured.
- Staff accounts are configured.
- Kitchen dashboard is accessible.
- Order lifecycle rules are approved.

**Test Data:**
- Customer: CUST-001
- Menu Item: MENU-001
- Order Reference: New test order

**Execution Steps:**

1. Customer opens the DineEase interface.
2. Customer browses the menu.
3. Customer selects Paneer Butter Masala.
4. Customer adds the required quantity to the cart.
5. Customer selects Takeaway.
6. Customer enters guest checkout information.
7. Customer reviews and submits the order.
8. Restaurant Manager logs in.
9. Manager locates the incoming order.
10. Manager reviews and confirms the order.
11. Kitchen Staff opens the kitchen dashboard.
12. Kitchen Staff locates the confirmed order.
13. Kitchen Staff updates the status to Preparing.
14. Kitchen Staff updates the status to Ready for Pickup.
15. Customer reviews the updated order status.
16. Restaurant staff completes the order according to the approved workflow.
17. Customer-facing tracking reflects the final status.

**Expected Business Outcome:**
- Customer can submit a valid order.
- Restaurant staff can review and confirm it.
- Kitchen staff can view and process the confirmed order.
- Order status is updated across the relevant interfaces.
- Customer can track the order.
- Final order information remains consistent.

**Acceptance Criteria:**
- All participating roles can complete their assigned activities.
- No critical information is lost between modules.
- Status transitions follow approved rules.
- The order can be completed successfully.

**Initial Status:** Not Executed

---

### UAT-025: Complete End-to-End Reservation Journey

**Business Objective:** Validate the complete customer reservation and restaurant management workflow.

**Primary Participants:** Customer and Restaurant Manager

**Preconditions:**
- Reservation functionality is available.
- Table configuration is approved.
- Operating hours and booking slots are configured.
- Reservation allocation rules are approved.

**Test Data:**
- Customer: CUST-002
- Party Size: 4
- Reservation Reference: New test reservation

**Execution Steps:**

1. Customer opens the reservation interface.
2. Customer selects an eligible reservation date.
3. Customer selects an available time slot.
4. Customer enters a party size of four.
5. Customer provides the required contact details.
6. Customer submits the reservation.
7. Customer reviews the confirmation information.
8. Restaurant Manager logs in.
9. Manager opens the reservation dashboard.
10. Manager locates the newly created reservation.
11. Manager reviews the customer and booking details.
12. Manager verifies the reservation status.
13. Manager reviews the allocated table information, if applicable.

**Expected Business Outcome:**
- Customer can create an eligible reservation.
- System checks table availability using approved rules.
- Reservation reference is generated.
- Restaurant staff can review the booking.
- Reservation information remains consistent between customer and staff interfaces.

**Acceptance Criteria:**
- Reservation is created only when availability conditions are satisfied.
- Booking details are accurate.
- Staff can access the reservation.
- Allocation follows approved table and seating rules.

**Initial Status:** Blocked Pending Reservation Configuration

---

## 8. UAT Scenario Execution Summary

The following register provides a consolidated view of the 25 UAT scenarios.

| UAT ID | Scenario | Initial Status |
|---|---|---|
| UAT-001 | Browse Restaurant Menu | Not Executed |
| UAT-002 | Place a Takeaway Food Order | Not Executed |
| UAT-003 | Complete Guest Checkout | Not Executed |
| UAT-004 | Place an Order Containing Multiple Items | Not Executed |
| UAT-005 | Validate Ordering Mode Selection | Partially Blocked |
| UAT-006 | Review Incoming Orders | Not Executed |
| UAT-007 | Confirm an Incoming Order | Not Executed |
| UAT-008 | Reject an Incoming Order | Not Executed |
| UAT-009 | Review and Process Kitchen Orders | Not Executed |
| UAT-010 | Track Order Progress | Not Executed |
| UAT-011 | Request Order Cancellation | Not Executed |
| UAT-012 | Review and Process Order Cancellation Request | Blocked |
| UAT-013 | Create a Table Reservation | Blocked |
| UAT-014 | Review Table Reservations | Not Executed |
| UAT-015 | Modify an Existing Reservation | Partially Blocked |
| UAT-016 | Cancel an Existing Reservation | Partially Blocked |
| UAT-017 | Manage Reservation No-Shows | Partially Blocked |
| UAT-018 | Record Cash Payment | Not Executed |
| UAT-019 | Review Payment Information | Partially Blocked |
| UAT-020 | Generate Daily Sales Report | Blocked |
| UAT-021 | Generate Order Summary Report | Partially Blocked |
| UAT-022 | Generate Reservation Report | Partially Blocked |
| UAT-023 | Validate Staff Role Permissions | Partially Blocked |
| UAT-024 | Complete End-to-End Food Ordering Journey | Not Executed |
| UAT-025 | Complete End-to-End Reservation Journey | Blocked |

These are proposed initial planning statuses. They do not represent actual UAT execution results.

---

## 9. UAT Issue and Feedback Recording

Any issue or business concern identified during scenario execution should be recorded with sufficient detail.

### 9.1 UAT Feedback Template

| Field | Details |
|---|---|
| UAT Scenario ID | UAT-XXX |
| Date Identified | To be populated |
| Reported By | To be populated |
| Module | To be populated |
| Issue Type | Defect / Business Rule Gap / Usability Issue / Enhancement |
| Description | To be populated |
| Expected Business Outcome | To be populated |
| Actual Business Outcome | To be populated |
| Related Defect ID | If applicable |
| Business Impact | To be assessed |
| Status | New |
| Remarks | To be populated |

### 9.2 Issue Handling

- Confirm whether the issue is a genuine defect or an unclear requirement.
- Link valid defects to the central Defect Log.
- Record new business requirements separately.
- Evaluate enhancement requests through change control.
- Retest affected scenarios after approved corrections.
- Maintain evidence for important business decisions.

---

## 10. UAT Completion and Acceptance

### 10.1 Scenario Completion

A scenario can be marked Passed when the observed business outcome satisfies the expected result and relevant acceptance criteria.

A scenario should be marked Failed when an actual business or functional outcome does not satisfy the approved requirement.

A scenario should remain Blocked when an unresolved dependency prevents meaningful execution.

### 10.2 Acceptance Review

At the end of UAT, the Business Analyst should prepare a summary covering:

- Total scenarios planned.
- Scenarios executed.
- Scenarios passed.
- Scenarios failed.
- Scenarios blocked.
- Open defects.
- Unresolved business clarifications.
- Business feedback.
- Outstanding acceptance conditions.

### 10.3 UAT Sign-Off

The final UAT decision should be recorded separately in the UAT Sign-Off document.

No scenario status or business approval should be assumed without execution and appropriate stakeholder review.

---

## 11. Conclusion

This document provides practical UAT scripts for validating the DineEase application from the perspective of customers and restaurant staff.

The 25 scenarios cover the major business journeys, including menu browsing, online ordering, restaurant order management, kitchen processing, reservations, payments, reporting, user access and end-to-end integration.

The scripts establish a consistent approach to business validation and provide a foundation for recording actual UAT results, identifying business gaps and supporting the final acceptance decision.

---

**Document End**