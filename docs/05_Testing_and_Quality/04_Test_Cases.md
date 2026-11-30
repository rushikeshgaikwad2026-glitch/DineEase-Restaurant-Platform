# Detailed Test Cases

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Project ID | DINE-BA-001 |
| Document Name | Detailed Test Cases |
| Document ID | DINE-TEST-004 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 04 January 2027 |
| Version | 1.0 |
| Status | Draft for Review |
| Reference Documents | DINE-TEST-001 – Test Strategy; DINE-TEST-002 – Test Plan; DINE-TEST-003 – Test Scenarios |

---

# 1. Introduction

## 1.1 Purpose

This document defines the detailed test cases required to validate the functional behavior of the DineEase Restaurant Online Ordering & Table Reservation System.

Each test case contains:

- Test Case ID
- Related Test Scenario ID
- Module
- Test Case Description
- Preconditions
- Test Data
- Execution Steps
- Expected Results
- Priority
- Execution Status

The test cases will be used during functional, integration, and regression testing.

## 1.2 Testing Objectives

The objectives are to:

1. Validate application functionality against documented requirements.
2. Verify customer ordering and reservation workflows.
3. Validate staff and kitchen operations.
4. Verify payment and reporting functionality.
5. Identify invalid-input and exception-handling issues.
6. Validate business rules and status transitions.
7. Establish traceability between test scenarios and detailed test cases.

## 1.3 Test Execution Status

All test cases are initially assigned the status **Not Executed**.

Execution results must be updated only after the relevant test case has actually been performed in the test environment.

# 2. Detailed Test Cases

## 2.1 Customer Menu Management

**Module ID:** MOD-01

| Attribute | Details |
|---|---|
| TC-001 | Verify that customers can access the restaurant menu |
| Scenario Reference | TS-001 |
| Priority | High |
| Type | Positive |
| Preconditions | Customer-facing application is accessible and menu data is available |
| Test Data | Restaurant menu containing multiple categories |
| Steps | 1. Open the customer application. 2. Navigate to the menu section. 3. Wait for menu information to load. |
| Expected Result | Menu page loads successfully and displays the available menu categories and items. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-002 | Verify that customers can view food item details |
| Scenario Reference | TS-003 |
| Priority | High |
| Type | Positive |
| Preconditions | Menu contains food items with configured descriptions and prices |
| Test Data | Food item: Paneer Butter Masala; configured description and price |
| Steps | 1. Open the menu. 2. Select Paneer Butter Masala. 3. Review the displayed item information. |
| Expected Result | The selected food item's name, description, and configured price are displayed correctly. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-003 | Verify that unavailable food items cannot be ordered |
| Scenario Reference | TS-005 |
| Priority | High |
| Type | Negative |
| Preconditions | At least one menu item is marked unavailable |
| Test Data | Food item: Veg Manchurian; availability: Out of Stock |
| Steps | 1. Open the menu. 2. Locate Veg Manchurian. 3. Attempt to select or add the item to the cart. |
| Expected Result | The unavailable item cannot be added to the order. Its unavailable status is clearly communicated to the customer. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-004 | Verify that menu availability changes are reflected in the ordering interface |
| Scenario Reference | TS-008 |
| Priority | High |
| Type | Integration |
| Preconditions | Menu management and customer ordering interfaces are available |
| Test Data | Item initially available, then changed to unavailable |
| Steps | 1. Open the customer menu and identify an available item. 2. Update the item's availability through the authorized staff interface. 3. Refresh or revisit the customer menu. 4. Attempt to select the item. |
| Expected Result | The customer interface reflects the updated availability and prevents ordering the unavailable item. |
| Status | Not Executed |

## 2.2 Online Food Ordering

**Module ID:** MOD-02

| Attribute | Details |
|---|---|
| TC-005 | Verify that customers can add multiple food items to the cart |
| Scenario Reference | TS-009, TS-010 |
| Priority | High |
| Type | Positive |
| Preconditions | Customer menu is accessible and selected items are available |
| Test Data | 1 × Paneer Butter Masala; 2 × Butter Naan |
| Steps | 1. Open the menu. 2. Add Paneer Butter Masala to the cart. 3. Add two Butter Naan. 4. Open the cart. |
| Expected Result | Both food items appear in the cart with their correct quantities. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-006 | Verify that customers can update item quantities |
| Scenario Reference | TS-011 |
| Priority | High |
| Type | Positive |
| Preconditions | Cart contains at least one food item |
| Test Data | Paneer Butter Masala; initial quantity: 1; updated quantity: 2 |
| Steps | 1. Open the cart. 2. Increase the item quantity from 1 to 2. 3. Review the updated cart. |
| Expected Result | The cart displays the updated quantity and recalculates the item subtotal and order total correctly. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-007 | Verify that the order total is calculated correctly |
| Scenario Reference | TS-015 |
| Priority | High |
| Type | Data Validation |
| Preconditions | Cart contains items with configured prices |
| Test Data | Item A: ₹250 × 2; Item B: ₹100 × 1 |
| Steps | 1. Add two units of Item A. 2. Add one unit of Item B. 3. Open the order summary. 4. Review the calculated total. |
| Expected Result | The item subtotals are ₹500 and ₹100 respectively. The subtotal is ₹600 before any separately defined taxes, charges, or discounts. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-008 | Verify that customers cannot submit an empty cart |
| Scenario Reference | TS-016 |
| Priority | High |
| Type | Negative |
| Preconditions | Customer application is accessible |
| Test Data | Empty cart |
| Steps | 1. Open the cart without selecting any items. 2. Attempt to proceed to checkout or submit an order. |
| Expected Result | The system prevents order submission and displays an appropriate message indicating that at least one item must be selected. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-009 | Verify that unavailable items cannot be submitted through an existing cart |
| Scenario Reference | TS-017, TS-019 |
| Priority | High |
| Type | Negative / Integration |
| Preconditions | An available item has been added to the cart and can subsequently be marked unavailable |
| Test Data | Item added to cart before availability changes |
| Steps | 1. Add an available item to the cart. 2. Change its availability to unavailable through the staff interface. 3. Return to the cart. 4. Attempt to submit the order. |
| Expected Result | The system validates current item availability and prevents submission of an order containing an unavailable item. The customer receives an appropriate explanation. |
| Status | Not Executed |

## 2.3 Guest Checkout

**Module ID:** MOD-03

| Attribute | Details |
|---|---|
| TC-010 | Verify that customers can place orders using guest checkout |
| Scenario Reference | TS-020, TS-021 |
| Priority | High |
| Type | Positive |
| Preconditions | At least one available food item exists |
| Test Data | Customer name: Rahul Sharma; contact: valid test mobile number; ordering mode: Takeaway |
| Steps | 1. Select an available food item. 2. Open the cart. 3. Proceed to checkout without registering an account. 4. Enter valid customer details. 5. Review the order summary. 6. Submit the order. |
| Expected Result | The system accepts the guest checkout details and creates an order successfully without requiring customer registration. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-011 | Verify that checkout is prevented when mandatory information is missing |
| Scenario Reference | TS-022 |
| Priority | High |
| Type | Negative |
| Preconditions | Customer has items in the cart |
| Test Data | Customer name provided; mandatory contact information omitted |
| Steps | 1. Proceed to checkout. 2. Enter the customer name. 3. Leave the mandatory contact field blank. 4. Attempt to submit the order. |
| Expected Result | The system prevents submission and displays a clear validation message for the missing mandatory information. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-012 | Verify that repeated submission does not create duplicate orders |
| Scenario Reference | TS-026 |
| Priority | High |
| Type | Negative |
| Preconditions | Customer has completed checkout information and the order submission action is available |
| Test Data | One valid order with customer details |
| Steps | 1. Submit the order once. 2. Attempt to submit again through repeated clicking or refreshing during the submission process. 3. Review the staff order dashboard. |
| Expected Result | The system does not unintentionally create duplicate orders from the same submission attempt. One valid order record is maintained for the transaction. |
| Status | Not Executed |

## 2.4 Ordering Mode Selection

**Module ID:** MOD-04

| Attribute | Details |
|---|---|
| TC-013 | Verify that a customer can select takeaway ordering |
| Scenario Reference | TS-027, TS-028, TS-030 |
| Priority | High |
| Type | Positive |
| Preconditions | Takeaway ordering is enabled |
| Test Data | Ordering mode: Takeaway |
| Steps | 1. Add an available item to the cart. 2. Proceed to checkout. 3. Select Takeaway. 4. Submit the order. 5. Review the order details. |
| Expected Result | The order is submitted with Takeaway recorded as its ordering mode. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-014 | Verify that dine-in ordering follows the approved business workflow |
| Scenario Reference | TS-027, TS-029 |
| Priority | High |
| Type | Positive |
| Preconditions | The dine-in workflow has been formally clarified and configured |
| Test Data | Approved dine-in ordering configuration |
| Steps | 1. Open the ordering interface. 2. Select Dine-in. 3. Follow the approved dine-in workflow. 4. Submit the order. 5. Review the saved order details. |
| Expected Result | The system follows the approved dine-in process and records the correct ordering mode and associated details. |
| Status | Blocked – Business Clarification Required |

## 2.5 Restaurant Order Management

**Module ID:** MOD-05

| Attribute | Details |
|---|---|
| TC-015 | Verify that newly submitted orders appear in the staff dashboard |
| Scenario Reference | TS-032, TS-033 |
| Priority | High |
| Type | Integration |
| Preconditions | Customer ordering and staff dashboard are available |
| Test Data | Valid customer order with at least one food item |
| Steps | 1. Submit an order through the customer interface. 2. Log in to the staff dashboard using an authorized account. 3. Open incoming orders. 4. Locate the submitted order. |
| Expected Result | The newly submitted order appears in the staff dashboard with the correct order reference, customer details, items, quantities, and initial status. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-016 | Verify that authorized staff can confirm an incoming order |
| Scenario Reference | TS-034, TS-038 |
| Priority | High |
| Type | Positive |
| Preconditions | An eligible order is available in the incoming order list |
| Test Data | Order status: Placed |
| Steps | 1. Log in as an authorized restaurant staff user. 2. Open the incoming order. 3. Review the order details. 4. Select Confirm. 5. Review the updated order status. |
| Expected Result | The order is confirmed successfully and its status changes from Placed to Confirmed. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-017 | Verify that authorized staff can reject an incoming order |
| Scenario Reference | TS-035 |
| Priority | High |
| Type | Positive |
| Preconditions | An eligible order is available for review |
| Test Data | Order status: Placed; rejection reason: configured test reason |
| Steps | 1. Log in as authorized staff. 2. Open an eligible incoming order. 3. Select Reject. 4. Provide a reason if required by the configured workflow. 5. Confirm the action. |
| Expected Result | The order is rejected and the updated status is recorded correctly. The rejection outcome is visible in the relevant order record. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-018 | Verify that unauthorized users cannot confirm or reject orders |
| Scenario Reference | TS-036 |
| Priority | High |
| Type | Security |
| Preconditions | An order is available and a user without order-management permission exists |
| Test Data | Customer account or restricted user account |
| Steps | 1. Log in using the restricted account. 2. Attempt to access order-management functions. 3. Attempt to confirm or reject an order. |
| Expected Result | The system denies access to unauthorized order-management actions and does not change the order status. |
| Status | Not Executed |

## 2.6 Order Tracking

**Module ID:** MOD-06

| Attribute | Details |
|---|---|
| TC-019 | Verify that customers can view their submitted order status |
| Scenario Reference | TS-040, TS-041 |
| Priority | High |
| Type | Positive |
| Preconditions | Customer has successfully submitted an order |
| Test Data | Valid order reference |
| Steps | 1. Submit an order. 2. Access the order tracking interface. 3. Retrieve the submitted order using the supported tracking method. 4. Review the displayed status. |
| Expected Result | The customer can view the correct order and its current status. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-020 | Verify that kitchen status updates are reflected in customer order tracking |
| Scenario Reference | TS-043, TS-044, TS-091 |
| Priority | High |
| Type | Integration |
| Preconditions | An order has been confirmed and is visible in the kitchen dashboard |
| Test Data | Confirmed order |
| Steps | 1. Open the kitchen dashboard. 2. Update the order status to Preparing. 3. Open customer order tracking. 4. Verify the status. 5. Update the kitchen status to Ready for Pickup. 6. Verify the customer tracking status again. |
| Expected Result | Customer tracking reflects the corresponding preparation status updates accurately. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-021 | Verify that invalid order status transitions are prevented |
| Scenario Reference | TS-047 |
| Priority | High |
| Type | Negative |
| Preconditions | An order exists in the Placed status |
| Test Data | Attempted transition from Placed directly to Completed |
| Steps | 1. Access the order-management function. 2. Attempt an unsupported status transition. 3. Review the system response and saved order status. |
| Expected Result | The system prevents the invalid transition and retains the correct order status. |
| Status | Not Executed |

## 2.7 Order Cancellation

**Module ID:** MOD-07

| Attribute | Details |
|---|---|
| TC-022 | Verify that customers can request cancellation of an eligible order |
| Scenario Reference | TS-048, TS-049 |
| Priority | High |
| Type | Positive |
| Preconditions | Customer has an order eligible for cancellation under the approved cancellation workflow |
| Test Data | Existing eligible order |
| Steps | 1. Access order tracking. 2. Select the eligible order. 3. Choose Request Cancellation. 4. Submit the request. 5. Review the request status. |
| Expected Result | The cancellation request is recorded against the correct order and made available for staff review. The order is not automatically treated as cancelled unless the approved workflow permits it. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-023 | Verify that authorized staff can approve a cancellation request |
| Scenario Reference | TS-050, TS-051, TS-053 |
| Priority | High |
| Type | Integration |
| Preconditions | A customer cancellation request is available for review |
| Test Data | Order with pending cancellation request |
| Steps | 1. Log in as authorized staff. 2. Open the cancellation request. 3. Review the order details. 4. Approve the request. 5. Review the updated order record. |
| Expected Result | The cancellation decision is recorded and the order status is updated according to the approved cancellation workflow. Related payment handling follows the confirmed business rules. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-024 | Verify that unauthorized staff cannot approve cancellation requests |
| Scenario Reference | TS-050, TS-054 |
| Priority | High |
| Type | Security |
| Preconditions | A pending cancellation request exists and a restricted user account is available |
| Test Data | User without cancellation approval permission |
| Steps | 1. Log in using the restricted account. 2. Attempt to access the cancellation request. 3. Attempt to approve the request. |
| Expected Result | The system denies the unauthorized action and retains the existing cancellation request status. |
| Status | Not Executed |

## 2.8 Table Reservation Management

**Module ID:** MOD-08

| Attribute | Details |
|---|---|
| TC-025 | Verify that customers can create a valid table reservation |
| Scenario Reference | TS-056, TS-057, TS-058, TS-059, TS-061 |
| Priority | High |
| Type | Positive |
| Preconditions | Restaurant operating hours, reservation slots, and table allocation rules are configured |
| Test Data | Customer: Rahul Sharma; party size: 4; date and time: approved available slot |
| Steps | 1. Open the reservation interface. 2. Select an available date. 3. Select an available time. 4. Enter party size. 5. Enter required customer details. 6. Review availability. 7. Submit the reservation. |
| Expected Result | The system creates the reservation successfully, records the customer and booking information, and provides a unique booking reference. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-026 | Verify that the system prevents conflicting table reservations |
| Scenario Reference | TS-063, TS-066 |
| Priority | Critical |
| Type | Negative |
| Preconditions | A table is already allocated to an existing reservation for an overlapping time period |
| Test Data | Existing reservation and a second reservation request requiring the same table and overlapping time |
| Steps | 1. Create or identify an existing reservation. 2. Submit another reservation request for an overlapping period. 3. Review the availability response. |
| Expected Result | The system prevents conflicting allocation of the same table and does not create an overlapping reservation for that table. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-027 | Verify that the reservation duration follows the approved 90-minute rule |
| Scenario Reference | TS-067 |
| Priority | High |
| Type | Boundary |
| Preconditions | Reservation duration is configured as 90 minutes |
| Test Data | Reservation start time: 7:00 PM; duration: 90 minutes |
| Steps | 1. Create a reservation for 7:00 PM. 2. Review the allocated reservation duration. 3. Verify the resulting end time and table availability calculation. |
| Expected Result | The reservation is allocated according to the approved 90-minute duration, with the corresponding end time calculated correctly. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-028 | Verify that customers cannot reserve an unavailable time slot |
| Scenario Reference | TS-063, TS-064 |
| Priority | High |
| Type | Negative |
| Preconditions | Reservation schedule contains a fully unavailable or non-bookable slot |
| Test Data | Date and time configured as unavailable |
| Steps | 1. Open the reservation interface. 2. Select the relevant date. 3. Attempt to select the unavailable time slot. 4. Attempt to submit a reservation if the interface permits selection. |
| Expected Result | The system prevents booking the unavailable slot and provides appropriate feedback. |
| Status | Not Executed |

## 2.9 Reservation Modification and Cancellation

**Module ID:** MOD-09

| Attribute | Details |
|---|---|
| TC-029 | Verify that customers can modify an eligible reservation |
| Scenario Reference | TS-069, TS-070, TS-073 |
| Priority | Medium |
| Type | Positive |
| Preconditions | Existing reservation is more than two hours away and the requested new slot is available |
| Test Data | Existing reservation; new date/time within the approved availability window |
| Steps | 1. Retrieve the existing reservation. 2. Select Modify Reservation. 3. Change the date or time. 4. Submit the modification. 5. Review the updated reservation details. |
| Expected Result | The reservation is modified successfully, subject to the approved rules and availability. The updated booking details are stored correctly. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-030 | Verify that reservation modification is prevented inside the two-hour cutoff |
| Scenario Reference | TS-072 |
| Priority | High |
| Type | Boundary / Negative |
| Preconditions | Reservation modification is restricted within two hours of the scheduled booking |
| Test Data | Existing reservation scheduled 1 hour and 59 minutes from the current test time |
| Steps | 1. Retrieve the reservation. 2. Attempt to modify its date or time. 3. Submit the modification request. |
| Expected Result | The system prevents the modification and communicates that the permitted modification window has closed. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-031 | Verify that eligible reservation cancellations update availability |
| Scenario Reference | TS-074, TS-076, TS-077 |
| Priority | High |
| Type | Integration |
| Preconditions | Existing reservation is eligible for cancellation and table allocation is available |
| Test Data | Reservation scheduled more than two hours in the future |
| Steps | 1. Retrieve the reservation. 2. Submit a cancellation request. 3. Complete the approved cancellation workflow. 4. Review the reservation record. 5. Check the corresponding table availability. |
| Expected Result | The reservation is marked cancelled according to the approved workflow, and its allocation is released for future eligible bookings. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-032 | Verify reservation modification at the exact two-hour boundary |
| Scenario Reference | TS-071 |
| Priority | High |
| Type | Boundary |
| Preconditions | Reservation modification cutoff is configured as two hours |
| Test Data | Existing reservation scheduled exactly two hours after the test execution time |
| Steps | 1. Retrieve the reservation at the exact cutoff boundary. 2. Attempt to modify the reservation. 3. Record the system response. |
| Expected Result | The system follows the approved interpretation of the two-hour cutoff rule. |
| Status | Blocked – Boundary Interpretation Requires Confirmation |

## 2.10 No-Show Management

**Module ID:** MOD-10

| Attribute | Details |
|---|---|
| TC-033 | Verify that a reservation remains eligible during the 15-minute grace period |
| Scenario Reference | TS-079 |
| Priority | High |
| Type | Boundary |
| Preconditions | Reservation exists and the approved 15-minute grace period is active |
| Test Data | Reservation time: 7:00 PM; test time: 7:14 PM |
| Steps | 1. Open the staff reservation dashboard. 2. Locate the reservation. 3. Attempt to mark it as no-show before the grace period ends. |
| Expected Result | The system does not permit no-show marking before the permitted grace period has elapsed. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-034 | Verify that staff can mark a reservation as no-show after the grace period |
| Scenario Reference | TS-080, TS-082 |
| Priority | High |
| Type | Positive / Integration |
| Preconditions | Reservation exists and the 15-minute grace period has elapsed |
| Test Data | Reservation time: 7:00 PM; test time: 7:16 PM |
| Steps | 1. Log in as authorized staff. 2. Open the reservation dashboard. 3. Locate the reservation. 4. Mark it as no-show. 5. Review its updated status and table allocation. |
| Expected Result | The reservation is recorded as no-show and the table is released according to the approved allocation rules. |
| Status | Not Executed |

## 2.11 Kitchen Operations

**Module ID:** MOD-11

| Attribute | Details |
|---|---|
| TC-035 | Verify that confirmed orders appear in the kitchen dashboard |
| Scenario Reference | TS-085, TS-087 |
| Priority | High |
| Type | Integration |
| Preconditions | An order has been confirmed by authorized restaurant staff |
| Test Data | Confirmed customer order |
| Steps | 1. Confirm an incoming order through the staff dashboard. 2. Log in as kitchen staff. 3. Open the kitchen dashboard. 4. Locate the confirmed order. |
| Expected Result | The confirmed order appears in the kitchen dashboard with accurate order details. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-036 | Verify that kitchen staff can update preparation status |
| Scenario Reference | TS-088, TS-089, TS-091 |
| Priority | High |
| Type | Integration |
| Preconditions | Confirmed order is visible in the kitchen dashboard |
| Test Data | Confirmed order |
| Steps | 1. Log in as kitchen staff. 2. Open the confirmed order. 3. Update status to Preparing. 4. Update status to Ready for Pickup. 5. Review the customer tracking interface. |
| Expected Result | The system records the permitted status transitions and reflects the latest status in customer order tracking. |
| Status | Not Executed |

## 2.12 Payment Management

**Module ID:** MOD-12

| Attribute | Details |
|---|---|
| TC-037 | Verify that authorized staff can review payment information |
| Scenario Reference | TS-093, TS-094 |
| Priority | High |
| Type | Positive / Data Validation |
| Preconditions | An order with an associated payment record exists |
| Test Data | Existing order and related payment information |
| Steps | 1. Log in as an authorized staff user. 2. Open the relevant order. 3. Navigate to payment information. 4. Review the displayed payment details. |
| Expected Result | The correct payment information is displayed and associated with the selected order. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-038 | Verify that authorized staff can record a cash payment |
| Scenario Reference | TS-095, TS-098 |
| Priority | High |
| Type | Positive |
| Preconditions | An eligible order exists and the user has cash-payment recording permission |
| Test Data | Order reference: valid test order; payment method: Cash; amount: approved order amount |
| Steps | 1. Log in as an authorized cashier. 2. Open the eligible order. 3. Select the cash-payment recording option. 4. Enter the permitted amount. 5. Submit the payment record. 6. Review the saved payment information. |
| Expected Result | The cash-payment record is saved against the correct order with the correct amount and payment method. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-039 | Verify that invalid cash-payment amounts are rejected |
| Scenario Reference | TS-096 |
| Priority | High |
| Type | Negative |
| Preconditions | Eligible order exists and cash-payment entry is available |
| Test Data | Zero, negative, or otherwise invalid payment amount |
| Steps | 1. Open the cash-payment entry interface. 2. Enter an invalid amount. 3. Submit the record. |
| Expected Result | The system rejects the invalid amount and displays an appropriate validation message. No invalid payment record is created. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-040 | Verify that unauthorized users cannot record cash payments |
| Scenario Reference | TS-099 |
| Priority | High |
| Type | Security |
| Preconditions | User without cash-payment recording permission exists |
| Test Data | Kitchen staff account |
| Steps | 1. Log in as kitchen staff. 2. Attempt to access payment-recording functionality. 3. Attempt to save a cash-payment record. |
| Expected Result | The system denies access to the payment-recording function and does not create a payment record. |
| Status | Not Executed |

## 2.13 User and Access Management

**Module ID:** MOD-13

| Attribute | Details |
|---|---|
| TC-041 | Verify that valid users can authenticate successfully |
| Scenario Reference | TS-101 |
| Priority | High |
| Type | Positive |
| Preconditions | User account exists and is active |
| Test Data | Valid test username and password |
| Steps | 1. Open the login interface. 2. Enter valid credentials. 3. Select Login. |
| Expected Result | The user is authenticated and redirected to the interface permitted for the assigned role. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-042 | Verify that invalid login credentials are rejected |
| Scenario Reference | TS-102 |
| Priority | High |
| Type | Negative |
| Preconditions | Login interface is available |
| Test Data | Incorrect password for an existing test account |
| Steps | 1. Open the login interface. 2. Enter an existing username and an incorrect password. 3. Select Login. |
| Expected Result | Authentication fails and the system displays an appropriate error message without granting access. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-043 | Verify that customers cannot access restricted staff functions |
| Scenario Reference | TS-107, TS-108, TS-129 |
| Priority | Critical |
| Type | Security |
| Preconditions | Customer account exists and staff functions are protected |
| Test Data | Valid customer account |
| Steps | 1. Log in as a customer. 2. Attempt to access staff dashboard functions. 3. Attempt to access restricted administrative or payment operations. |
| Expected Result | The system prevents access to restricted functions and protects staff and administrative data. |
| Status | Not Executed |

## 2.14 Business Reporting

**Module ID:** MOD-14

| Attribute | Details |
|---|---|
| TC-044 | Verify that authorized users can generate a daily sales report |
| Scenario Reference | TS-110 |
| Priority | High |
| Type | Positive |
| Preconditions | Eligible order and payment data exists for the selected date |
| Test Data | Approved reporting date |
| Steps | 1. Log in as an authorized manager. 2. Open the reporting module. 3. Select Daily Sales Report. 4. Enter the reporting date. 5. Generate the report. |
| Expected Result | The system generates the daily sales report for the selected date using the approved report definition. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-045 | Verify that daily sales values match eligible transaction records |
| Scenario Reference | TS-111, TS-112, TS-127 |
| Priority | High |
| Type | Data Validation / Integration |
| Preconditions | Approved sales calculation rules and representative transaction data are available |
| Test Data | Known eligible transactions, cancelled orders, and relevant payment records |
| Steps | 1. Record the expected report total using the approved calculation rules. 2. Generate the daily sales report. 3. Compare the report values with the expected results. 4. Review treatment of excluded statuses. |
| Expected Result | Report totals match the independently calculated expected values and follow the approved inclusion and exclusion rules. |
| Status | Blocked – Reporting Rules Require Confirmation |

| Attribute | Details |
|---|---|
| TC-046 | Verify that authorized users can generate an order summary report |
| Scenario Reference | TS-113, TS-114 |
| Priority | High |
| Type | Positive / Data Validation |
| Preconditions | Order records exist and user has reporting access |
| Test Data | Orders across multiple statuses |
| Steps | 1. Log in as an authorized manager. 2. Open the reporting module. 3. Select Order Summary Report. 4. Apply an approved filter. 5. Generate the report. 6. Compare selected records with source order information. |
| Expected Result | The report displays the correct order records and corresponding information based on the approved report definition. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-047 | Verify that authorized users can generate a reservation report |
| Scenario Reference | TS-116, TS-117, TS-128 |
| Priority | High |
| Type | Positive / Data Validation |
| Preconditions | Reservation records exist and user has reporting access |
| Test Data | Confirmed, cancelled, and no-show reservation records |
| Steps | 1. Log in as an authorized manager. 2. Open the reporting module. 3. Select Reservation Report. 4. Apply the approved date filter. 5. Generate the report. 6. Compare displayed records with the reservation database. |
| Expected Result | The report accurately displays reservation information and statuses according to the approved reporting rules. |
| Status | Not Executed |

## 2.15 End-to-End Integration Testing

| Attribute | Details |
|---|---|
| TC-048 | Verify the complete takeaway order lifecycle |
| Scenario Reference | TS-120, TS-121, TS-122 |
| Priority | Critical |
| Type | End-to-End Integration |
| Preconditions | Customer, staff, and kitchen interfaces are available; menu data is configured |
| Test Data | One valid takeaway order with two food items |
| Steps | 1. Open the customer application. 2. Select available menu items. 3. Add items to the cart. 4. Complete guest checkout. 5. Select Takeaway. 6. Submit the order. 7. Confirm the order through the staff dashboard. 8. Verify it appears in the kitchen dashboard. 9. Update status to Preparing. 10. Update status to Ready for Pickup. 11. Update status to Completed through the authorized workflow. 12. Review customer tracking. |
| Expected Result | The order moves through the permitted lifecycle. Customer, staff, and kitchen interfaces display consistent order information and statuses. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-049 | Verify the complete table reservation lifecycle |
| Scenario Reference | TS-123, TS-124 |
| Priority | Critical |
| Type | End-to-End Integration |
| Preconditions | Reservation availability and allocation rules are configured |
| Test Data | Valid customer details, party size, and available reservation slot |
| Steps | 1. Open the customer reservation interface. 2. Select an available date and time. 3. Enter party size and customer details. 4. Submit the reservation. 5. Record the booking reference. 6. Log in to the staff dashboard. 7. Locate the reservation. 8. Verify the recorded details. |
| Expected Result | The reservation is created successfully, a booking reference is generated, and the staff dashboard displays the correct reservation details. |
| Status | Not Executed |

| Attribute | Details |
|---|---|
| TC-050 | Verify consistency between order cancellation, payment information, and reporting |
| Scenario Reference | TS-125, TS-126, TS-127 |
| Priority | Critical |
| Type | End-to-End Integration |
| Preconditions | Approved cancellation, payment, refund, and reporting rules are available |
| Test Data | Eligible order with associated payment record |
| Steps | 1. Create or identify an eligible order. 2. Create its associated payment record using the approved test payment workflow. 3. Submit an order cancellation request. 4. Process the request using the authorized staff workflow. 5. Review the order record. 6. Review the payment record. 7. Generate the relevant business report. 8. Compare the results against the approved business rules. |
| Expected Result | Order, payment, and reporting records remain consistent and reflect the approved cancellation and financial treatment rules. |
| Status | Blocked – Payment and Refund Rules Require Confirmation |

# 3. Test Case Summary

## 3.1 Module-Wise Test Case Distribution

| Module | Test Case Range | Count |
|---|---|---:|
| Customer Menu Management | TC-001 to TC-004 | 4 |
| Online Food Ordering | TC-005 to TC-009 | 5 |
| Guest Checkout | TC-010 to TC-012 | 3 |
| Ordering Mode Selection | TC-013 to TC-014 | 2 |
| Restaurant Order Management | TC-015 to TC-018 | 4 |
| Order Tracking | TC-019 to TC-021 | 3 |
| Order Cancellation | TC-022 to TC-024 | 3 |
| Table Reservation Management | TC-025 to TC-028 | 4 |
| Reservation Modification and Cancellation | TC-029 to TC-032 | 4 |
| No-Show Management | TC-033 to TC-034 | 2 |
| Kitchen Operations | TC-035 to TC-036 | 2 |
| Payment Management | TC-037 to TC-040 | 4 |
| User and Access Management | TC-041 to TC-043 | 3 |
| Business Reporting | TC-044 to TC-047 | 4 |
| End-to-End Integration | TC-048 to TC-050 | 3 |
| **Total** | **TC-001 to TC-050** | **50** |

## 3.2 Initial Execution Status

| Status | Count |
|---|---:|
| Not Executed | 46 |
| Blocked – Business Clarification Required | 1 |
| Blocked – Boundary Interpretation Requires Confirmation | 1 |
| Blocked – Reporting Rules Require Confirmation | 1 |
| Blocked – Payment and Refund Rules Require Confirmation | 1 |
| **Total** | **50** |

The blocked cases are identified as requiring clarification before execution. The remaining cases are planned for execution once their respective test environments, data, and dependencies are ready.

# 4. Test Execution Recording Template

The following fields should be updated during actual test execution.

| Field | Description |
|---|---|
| Test Case ID | Unique identifier of the test case |
| Execution Date | Date the test was performed |
| Executed By | Tester responsible for execution |
| Actual Result | Observed application behavior |
| Execution Status | Pass, Fail, Blocked, Not Executed, or Not Applicable |
| Defect ID | Linked defect reference, where applicable |
| Evidence Reference | Screenshot or other supporting evidence |
| Comments | Additional execution notes |

# 5. Test Execution Rules

1. Execute test cases only when their preconditions are satisfied.
2. Use approved test data and the designated test environment.
3. Follow the documented execution steps.
4. Compare actual results with expected results.
5. Record the execution outcome accurately.
6. Raise a defect when actual behavior does not meet the expected result.
7. Link defects to the relevant test case and requirement.
8. Retest fixed defects before closure.
9. Update test cases when approved requirement changes affect expected behavior.
10. Do not mark a test case as passed without execution evidence or a recorded verification result.

# 6. Review and Approval

| Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Review business workflow coverage and traceability | Prepared |
| QA Lead | Review test steps, test data, and expected results | Pending Review |
| Development Lead | Review technical feasibility and dependencies | Pending Review |
| Product Owner / Business Representative | Review business-rule alignment | Pending Review |
| Project Sponsor | Review overall testing coverage | Pending Review |

---

# 7. Conclusion

This document defines 50 detailed test cases covering the major DineEase application modules and end-to-end business workflows.

The test cases translate the 129 high-level test scenarios into structured execution steps, preconditions, test data, and expected outcomes.

The document also identifies cases that cannot be finalized until specific business rules are clarified.

These test cases will serve as the foundation for test execution, defect identification, regression testing, and requirements traceability.

---

**End of Document**