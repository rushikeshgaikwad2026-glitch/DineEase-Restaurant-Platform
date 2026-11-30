# USER STORIES AND ACCEPTANCE CRITERIA

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Document Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Name | User Stories and Acceptance Criteria |
| Document ID | DINE-US-001 |
| Document Version | 1.0 |
| Document Status | Draft for Review |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 23 October 2026 |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to define user stories and their associated acceptance criteria for the DineEase platform.

The document translates the functional requirements and use cases into smaller, user-focused requirements that can be prioritized, developed, and validated within an Agile delivery environment.

It provides a common understanding of expected functionality among business stakeholders, the Product Owner, Business Analyst, development team, and QA team.

## 1.2 User Story Format

Each user story follows the standard Agile structure:

**As a** [user or actor],  
**I want** [functionality or capability],  
**So that** [business value or expected benefit].

## 1.3 Acceptance Criteria Format

Acceptance criteria define the conditions that must be satisfied for a user story to be considered complete.

The Given–When–Then format will be used:

- **Given:** The initial condition or context.
- **When:** The action performed.
- **Then:** The expected system behaviour.

## 1.4 Priority Definitions

| Priority | Description |
|---|---|
| Must Have | Essential functionality required for the initial release. |
| Should Have | Important functionality that significantly improves the solution. |
| Could Have | Useful functionality that can be considered after essential requirements. |
| Won't Have – Initial Release | Functionality excluded from the current release. |

Priorities are preliminary and subject to business review and release planning.

---

# 2. Customer User Stories

## US-001: Browse Restaurant Menu

**User Story**

As a customer, I want to browse the restaurant's digital menu so that I can explore available food items before placing an order.

| Attribute | Details |
|---|---|
| Story ID | US-001 |
| User Role | Customer |
| Related FRS | FR-CUS-001, FR-MEN-001 |
| Related Use Case | UC-001 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-001.1 – Display Menu Categories**

Given that the customer opens the menu section,  
When the menu information is successfully retrieved,  
Then the system shall display the available menu categories.

**AC-001.2 – Display Food Items**

Given that menu categories are displayed,  
When the customer selects a category,  
Then the system shall display the food items belonging to that category.

**AC-001.3 – Display Item Availability**

Given that menu items are displayed,  
When an item is unavailable,  
Then the system shall clearly identify the item as unavailable and prevent the customer from ordering it.

---

## US-002: View Food Item Details

**User Story**

As a customer, I want to view food item details so that I can make an informed decision before selecting an item.

| Attribute | Details |
|---|---|
| Story ID | US-002 |
| User Role | Customer |
| Related FRS | FR-MEN-002 |
| Related Use Case | UC-002 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-002.1 – Display Item Information**

Given that the customer selects a food item,  
When the item details are available,  
Then the system shall display the item name, description, and price.

**AC-002.2 – Display Customizations**

Given that an item has available customization options,  
When the customer views its details,  
Then the system shall display the applicable customization options.

**AC-002.3 – Prevent Unavailable Item Selection**

Given that an item is marked unavailable,  
When the customer attempts to select it,  
Then the system shall prevent the item from being added to the order.

---

## US-003: Place Food Order

**User Story**

As a customer, I want to select food items and submit an order online so that I can conveniently place an order without depending entirely on manual order taking.

| Attribute | Details |
|---|---|
| Story ID | US-003 |
| User Role | Customer |
| Related FRS | FR-ORD-001, FR-ORD-003 |
| Related Use Case | UC-003 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-003.1 – Add Food Items**

Given that the customer is browsing available menu items,  
When the customer selects an available item,  
Then the system shall add the item to the order summary.

**AC-003.2 – Update Quantity**

Given that an item has been added to the order,  
When the customer changes its quantity,  
Then the system shall update the order summary and recalculate the applicable amount.

**AC-003.3 – Review Order Summary**

Given that the customer has selected one or more items,  
When the customer opens the order summary,  
Then the system shall display the selected items, quantities, applicable customizations, and order total.

**AC-003.4 – Submit Order**

Given that the customer has completed the required order details,  
When the customer submits the order successfully,  
Then the system shall generate a unique order reference and assign the initial status as Placed.

**AC-003.5 – Prevent Invalid Submission**

Given that mandatory order information is missing or an item is unavailable,  
When the customer attempts to submit the order,  
Then the system shall identify the issue and prevent an invalid submission.

---

## US-004: Place Order Through Guest Checkout

**User Story**

As a customer, I want to place an order without creating an account so that I can complete the ordering process quickly.

| Attribute | Details |
|---|---|
| Story ID | US-004 |
| User Role | Customer |
| Related FRS | FR-CUS-002 |
| Related Use Case | UC-003 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-004.1 – Access Guest Checkout**

Given that the customer has selected food items,  
When the customer proceeds to checkout,  
Then the system shall provide an option to continue without registering an account.

**AC-004.2 – Capture Customer Information**

Given that the customer selects guest checkout,  
When checkout begins,  
Then the system shall request the required customer information for order processing.

**AC-004.3 – Complete Guest Order**

Given that all required information is provided,  
When the customer submits the order,  
Then the system shall process the order without requiring account registration.

---

## US-005: Select Ordering Mode

**User Story**

As a customer, I want to select my preferred ordering mode so that my order can be handled according to the intended service type.

| Attribute | Details |
|---|---|
| Story ID | US-005 |
| User Role | Customer |
| Related FRS | FR-ORD-002 |
| Related Use Case | UC-004 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-005.1 – Display Ordering Modes**

Given that the customer reaches the ordering-mode selection stage,  
When the system displays available ordering options,  
Then it shall provide dine-in and takeaway options.

**AC-005.2 – Save Selected Mode**

Given that the customer selects an ordering mode,  
When the order is submitted,  
Then the system shall associate the selected mode with the order record.

**AC-005.3 – Apply Dine-In Rules**

Given that the customer selects dine-in,  
When the customer proceeds with the order,  
Then the system shall follow the dine-in workflow finalized by the business.

*Note: The detailed dine-in method remains subject to business clarification.*

---

## US-006: Track Order Status

**User Story**

As a customer, I want to track my order status so that I know the current progress of my order.

| Attribute | Details |
|---|---|
| Story ID | US-006 |
| User Role | Customer |
| Related FRS | FR-ORD-005 |
| Related Use Case | UC-006 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-006.1 – Display Current Status**

Given that the customer has a valid order reference,  
When the customer accesses order tracking,  
Then the system shall display the latest recorded order status.

**AC-006.2 – Reflect Status Changes**

Given that an authorized user updates the order status,  
When the update is successfully saved,  
Then the system shall display the updated status to the customer.

**AC-006.3 – Handle Invalid Reference**

Given that the customer provides an invalid order reference,  
When the system searches for the order,  
Then it shall display an appropriate error message.

---

## US-007: Request Order Cancellation

**User Story**

As a customer, I want to request cancellation of an order so that I can seek cancellation when I no longer require the order.

| Attribute | Details |
|---|---|
| Story ID | US-007 |
| User Role | Customer |
| Related FRS | FR-ORD-006 |
| Related Use Case | UC-005 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-007.1 – Submit Cancellation Request**

Given that a valid order exists,  
When the customer selects the cancellation option,  
Then the system shall record the cancellation request.

**AC-007.2 – Staff Approval After Acceptance**

Given that an order has already been accepted by restaurant staff,  
When the customer requests cancellation,  
Then the system shall route the request for staff approval.

**AC-007.3 – Record Cancellation Decision**

Given that staff reviews a cancellation request,  
When staff approves or rejects it,  
Then the system shall record the decision and update the relevant order information.

---

## US-008: Create Table Reservation

**User Story**

As a customer, I want to reserve a table online so that I can plan my restaurant visit in advance.

| Attribute | Details |
|---|---|
| Story ID | US-008 |
| User Role | Customer |
| Related FRS | FR-RES-001, FR-RES-002, FR-RES-003 |
| Related Use Case | UC-007 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-008.1 – Enter Reservation Details**

Given that the customer opens the reservation section,  
When the customer starts a booking,  
Then the system shall allow entry of the reservation date, time, party size, and required contact information.

**AC-008.2 – Check Availability**

Given that the customer enters valid reservation details,  
When the customer requests available tables,  
Then the system shall check availability using the applicable reservation and table-capacity rules.

**AC-008.3 – Display Available Options**

Given that suitable tables are available,  
When the availability check is completed,  
Then the system shall display eligible available tables or booking options.

**AC-008.4 – Confirm Reservation**

Given that the customer selects an eligible booking option,  
When the reservation is successfully submitted,  
Then the system shall generate a unique reservation reference and provide booking confirmation.

**AC-008.5 – No Advance Reservation Payment**

Given that the customer submits a table reservation,  
When the booking is processed,  
Then the system shall not require an advance reservation payment.

---

## US-009: Modify Table Reservation

**User Story**

As a customer, I want to modify my existing reservation so that I can change my booking details when my plans change.

| Attribute | Details |
|---|---|
| Story ID | US-009 |
| User Role | Customer |
| Related FRS | FR-RES-004 |
| Related Use Case | UC-008 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-009.1 – Allow Eligible Modification**

Given that a valid reservation exists,  
When the customer requests modification at least 2 hours before the scheduled reservation time,  
Then the system shall allow the customer to proceed with the modification.

**AC-009.2 – Validate New Booking Details**

Given that the customer changes reservation details,  
When the revised details are submitted,  
Then the system shall check availability for the revised booking.

**AC-009.3 – Save Modified Reservation**

Given that the revised booking is available,  
When the customer confirms the modification,  
Then the system shall update the reservation details.

**AC-009.4 – Prevent Late Modification**

Given that the reservation is within the 2-hour modification cut-off,  
When the customer attempts to modify it,  
Then the system shall prevent the modification through the customer interface.

---

## US-010: Cancel Table Reservation

**User Story**

As a customer, I want to cancel an existing reservation so that the restaurant can release the table when I no longer plan to visit.

| Attribute | Details |
|---|---|
| Story ID | US-010 |
| User Role | Customer |
| Related FRS | FR-RES-005 |
| Related Use Case | UC-009 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-010.1 – Cancel Eligible Reservation**

Given that a valid reservation exists,  
When the customer requests cancellation at least 2 hours before the scheduled reservation time,  
Then the system shall allow the cancellation.

**AC-010.2 – Update Reservation Status**

Given that the customer confirms cancellation,  
When the cancellation is successfully processed,  
Then the system shall update the reservation status to Cancelled.

**AC-010.3 – Release Table Allocation**

Given that a reservation is successfully cancelled,  
When the system updates the booking,  
Then the associated table allocation shall be released according to applicable scheduling rules.

**AC-010.4 – Prevent Late Cancellation**

Given that the reservation is within the 2-hour cancellation cut-off,  
When the customer attempts cancellation,  
Then the system shall prevent cancellation through the customer interface.

---

## US-011: Receive Reservation Confirmation

**User Story**

As a customer, I want to receive confirmation of my table reservation so that I have a record of my booking.

| Attribute | Details |
|---|---|
| Story ID | US-011 |
| User Role | Customer |
| Related FRS | FR-RES-003, FR-RES-007 |
| Related Use Case | UC-010 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-011.1 – Generate Booking Reference**

Given that a reservation is successfully recorded,  
When the booking is confirmed,  
Then the system shall generate a unique reservation reference.

**AC-011.2 – Send Confirmation**

Given that a booking has been confirmed,  
When the notification service is available,  
Then the system shall send confirmation through the configured notification channel.

**AC-011.3 – Include Booking Information**

Given that a confirmation is generated,  
When the customer receives it,  
Then it shall contain the relevant reservation date, time, party size, and booking reference.

---

# 3. Restaurant Staff User Stories

## US-012: Review Incoming Orders

**User Story**

As a restaurant manager, I want to view all incoming orders in one place so that I can monitor and manage customer orders efficiently.

| Attribute | Details |
|---|---|
| Story ID | US-012 |
| User Role | Restaurant Manager |
| Related FRS | FR-ORD-003, FR-ORD-007 |
| Related Use Case | UC-012 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-012.1 – Display Incoming Orders**

Given that the manager opens the order-management interface,  
When submitted orders exist,  
Then the system shall display the incoming orders.

**AC-012.2 – Display Order Information**

Given that an order is displayed,  
When the manager selects it,  
Then the system shall show the order reference, items, quantities, customer information, ordering mode, and status.

**AC-012.3 – Display Latest Order Information**

Given that a new order is submitted,  
When the order is successfully recorded,  
Then it shall become available in the staff order-management interface.

---

## US-013: Confirm or Reject Customer Orders

**User Story**

As a restaurant manager, I want to confirm or reject incoming orders so that the restaurant can control which orders proceed to preparation.

| Attribute | Details |
|---|---|
| Story ID | US-013 |
| User Role | Restaurant Manager |
| Related FRS | FR-ORD-004 |
| Related Use Case | UC-013 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-013.1 – Confirm Order**

Given that an order has status Placed,  
When the manager selects Confirm,  
Then the system shall update the order status to Confirmed.

**AC-013.2 – Send Confirmed Order to Kitchen**

Given that an order is confirmed,  
When the confirmation is saved,  
Then the system shall make the order available on the kitchen dashboard.

**AC-013.3 – Reject Order**

Given that an order cannot be accepted,  
When the manager selects Reject and records the applicable reason,  
Then the system shall record the rejection outcome.

**AC-013.4 – Prevent Unauthorized Confirmation**

Given that a user does not have the required permission,  
When that user attempts to confirm or reject an order,  
Then the system shall deny the action.

---

## US-014: Manage Menu Availability

**User Story**

As a restaurant manager, I want to update menu item availability so that customers can order only items currently available at the restaurant.

| Attribute | Details |
|---|---|
| Story ID | US-014 |
| User Role | Restaurant Manager |
| Related FRS | FR-MEN-003, FR-MEN-004 |
| Related Use Case | UC-014 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-014.1 – Update Availability**

Given that the manager has selected a menu item,  
When the manager changes its availability status,  
Then the system shall save the updated status.

**AC-014.2 – Reflect Availability to Customers**

Given that an item is marked unavailable,  
When a customer views the menu,  
Then the system shall identify the item as unavailable and prevent ordering.

**AC-014.3 – Restore Availability**

Given that an unavailable item becomes available again,  
When the manager updates its status,  
Then the system shall allow customers to order the item.

---

## US-015: Review Table Reservations

**User Story**

As a restaurant manager, I want to view all table reservations so that I can coordinate restaurant seating and booking activities.

| Attribute | Details |
|---|---|
| Story ID | US-015 |
| User Role | Restaurant Manager |
| Related FRS | FR-RES-003, FR-ADM-002 |
| Related Use Case | UC-015 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-015.1 – Display Reservations**

Given that the manager opens reservation management,  
When reservation records exist,  
Then the system shall display the available reservations.

**AC-015.2 – Display Reservation Details**

Given that the manager selects a reservation,  
When the reservation record is opened,  
Then the system shall display its reference, date, time, party size, customer information, and status.

**AC-015.3 – Review Reservations by Date**

Given that the manager selects a business date,  
When the system retrieves reservation records,  
Then it shall display reservations relevant to that date.

---

## US-016: Manage Reservation No-Shows

**User Story**

As a restaurant manager, I want to mark eligible reservations as no-shows so that unused table allocations can be released.

| Attribute | Details |
|---|---|
| Story ID | US-016 |
| User Role | Restaurant Manager |
| Related FRS | FR-RES-006 |
| Related Use Case | UC-016 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-016.1 – Apply Grace Period**

Given that a reservation has reached its scheduled time,  
When 15 minutes have passed without customer arrival,  
Then the reservation shall become eligible for no-show handling.

**AC-016.2 – Mark No-Show**

Given that a reservation is eligible for no-show handling,  
When authorized staff marks it as No-Show,  
Then the system shall update its reservation status.

**AC-016.3 – Release Table**

Given that a reservation has been marked No-Show,  
When the status update is completed,  
Then the associated table allocation shall be released according to applicable scheduling rules.

---

# 4. Kitchen Staff User Stories

## US-017: View Confirmed Kitchen Orders

**User Story**

As a kitchen staff member, I want to view confirmed orders on a dedicated dashboard so that I can prepare food based on accepted customer orders.

| Attribute | Details |
|---|---|
| Story ID | US-017 |
| User Role | Kitchen Staff |
| Related FRS | FR-KIT-001 |
| Related Use Case | UC-017 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-017.1 – Display Confirmed Orders**

Given that orders have been confirmed by restaurant staff,  
When kitchen staff opens the kitchen dashboard,  
Then the system shall display the confirmed orders.

**AC-017.2 – Display Order Details**

Given that a confirmed order appears on the dashboard,  
When kitchen staff selects the order,  
Then the system shall display the order reference, items, quantities, and customizations.

**AC-017.3 – Exclude Unconfirmed Orders**

Given that an order has not been confirmed,  
When kitchen staff views the dashboard,  
Then the order shall not be presented as an order ready for preparation.

---

## US-018: Update Food Preparation Status

**User Story**

As a kitchen staff member, I want to update food preparation statuses so that restaurant staff and customers can track order progress.

| Attribute | Details |
|---|---|
| Story ID | US-018 |
| User Role | Kitchen Staff |
| Related FRS | FR-KIT-002, FR-ORD-005 |
| Related Use Case | UC-018 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-018.1 – Start Preparation**

Given that a confirmed order is ready for preparation,  
When kitchen staff begins preparing it,  
Then the system shall allow the status to be updated to Preparing.

**AC-018.2 – Mark Ready for Pickup**

Given that food preparation is completed,  
When kitchen staff marks the order as ready,  
Then the system shall update its status to Ready for Pickup.

**AC-018.3 – Reflect Status Changes**

Given that kitchen staff successfully updates an order status,  
When the update is saved,  
Then the latest status shall be visible to authorized restaurant staff.

---

# 5. Cashier User Stories

## US-019: Review Payment Information

**User Story**

As a cashier, I want to view payment information associated with customer orders so that I can monitor and handle payment activities accurately.

| Attribute | Details |
|---|---|
| Story ID | US-019 |
| User Role | Cashier |
| Related FRS | FR-PAY-002 |
| Related Use Case | UC-019 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-019.1 – Display Payment Details**

Given that an order has an associated payment record,  
When the cashier opens the payment section,  
Then the system shall display the payment method, amount, and available payment status.

**AC-019.2 – Display Transaction Reference**

Given that a digital payment transaction has a reference,  
When the cashier views its details,  
Then the system shall display the available transaction reference.

---

## US-020: Record Cash Payment

**User Story**

As a cashier, I want to record cash payments received at the restaurant so that payment records remain updated.

| Attribute | Details |
|---|---|
| Story ID | US-020 |
| User Role | Cashier |
| Related FRS | FR-PAY-001, FR-PAY-002 |
| Related Use Case | UC-020 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-020.1 – Record Cash Receipt**

Given that a customer makes a cash payment for an applicable order,  
When the cashier records the payment,  
Then the system shall associate the payment with the correct order.

**AC-020.2 – Validate Payment Amount**

Given that the cashier enters a payment amount,  
When the amount is submitted,  
Then the system shall validate it against the applicable payable amount and payment rules.

**AC-020.3 – Update Payment Status**

Given that the cash payment is successfully recorded,  
When the record is saved,  
Then the system shall update the payment information accordingly.

---

# 6. Administrator User Stories

## US-021: Manage User Roles

**User Story**

As an administrator, I want to assign appropriate roles and permissions to users so that access to system functionality is controlled.

| Attribute | Details |
|---|---|
| Story ID | US-021 |
| User Role | Administrator |
| Related FRS | FR-ADM-001 |
| Related Use Case | UC-024 |
| Priority | Must Have |

**Acceptance Criteria**

**AC-021.1 – Assign User Role**

Given that an administrator opens user management,  
When the administrator selects a user and assigns an eligible role,  
Then the system shall save the updated role.

**AC-021.2 – Apply Role Permissions**

Given that a user has an assigned role,  
When the user accesses the system,  
Then the system shall provide access according to the permissions assigned to that role.

**AC-021.3 – Prevent Unauthorized Access**

Given that a user attempts to access a restricted function,  
When the assigned role does not permit that action,  
Then the system shall deny access.

---

# 7. Reporting User Stories

## US-022: Generate Daily Sales Report

**User Story**

As a restaurant manager, I want to generate daily sales reports so that I can monitor the restaurant's sales performance.

| Attribute | Details |
|---|---|
| Story ID | US-022 |
| User Role | Restaurant Manager |
| Related FRS | FR-REP-001 |
| Related Use Case | UC-021 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-022.1 – Select Business Date**

Given that the manager opens the reporting section,  
When the manager selects Daily Sales Report,  
Then the system shall allow selection of a business date.

**AC-022.2 – Display Sales Summary**

Given that sales records exist for the selected date,  
When the report is generated,  
Then the system shall display the applicable sales information and totals.

**AC-022.3 – Handle Empty Records**

Given that no sales records exist for the selected date,  
When the report is generated,  
Then the system shall display an appropriate message.

---

## US-023: Generate Order Summary Report

**User Story**

As a restaurant manager, I want to generate order summary reports so that I can monitor order volumes and order-status trends.

| Attribute | Details |
|---|---|
| Story ID | US-023 |
| User Role | Restaurant Manager |
| Related FRS | FR-REP-002 |
| Related Use Case | UC-022 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-023.1 – Select Reporting Period**

Given that the manager opens the order reporting section,  
When the manager selects a reporting period,  
Then the system shall retrieve orders within that period.

**AC-023.2 – Display Order Summary**

Given that order records are available,  
When the report is generated,  
Then the system shall display order counts and status summaries.

**AC-023.3 – Display Ordering Mode**

Given that orders have different ordering modes,  
When the report is generated,  
Then the system shall provide the relevant ordering-mode information.

---

## US-024: Generate Reservation Report

**User Story**

As a restaurant manager, I want to generate reservation reports so that I can monitor reservation activity and table utilization trends.

| Attribute | Details |
|---|---|
| Story ID | US-024 |
| User Role | Restaurant Manager |
| Related FRS | FR-REP-003 |
| Related Use Case | UC-023 |
| Priority | Should Have |

**Acceptance Criteria**

**AC-024.1 – Select Reporting Period**

Given that the manager opens reservation reporting,  
When the manager selects a reporting period,  
Then the system shall retrieve reservations within that period.

**AC-024.2 – Display Reservation Summary**

Given that reservation records are available,  
When the report is generated,  
Then the system shall display reservation counts and status summaries.

**AC-024.3 – Display No-Show Information**

Given that no-show records exist,  
When the report is generated,  
Then the system shall include the relevant no-show information.

---

# 8. User Story Summary

| Story ID | User Story | Primary Role | Priority |
|---|---|---|---|
| US-001 | Browse Restaurant Menu | Customer | Must Have |
| US-002 | View Food Item Details | Customer | Must Have |
| US-003 | Place Food Order | Customer | Must Have |
| US-004 | Place Order Through Guest Checkout | Customer | Must Have |
| US-005 | Select Ordering Mode | Customer | Must Have |
| US-006 | Track Order Status | Customer | Must Have |
| US-007 | Request Order Cancellation | Customer | Should Have |
| US-008 | Create Table Reservation | Customer | Must Have |
| US-009 | Modify Table Reservation | Customer | Should Have |
| US-010 | Cancel Table Reservation | Customer | Should Have |
| US-011 | Receive Reservation Confirmation | Customer | Must Have |
| US-012 | Review Incoming Orders | Restaurant Manager | Must Have |
| US-013 | Confirm or Reject Customer Orders | Restaurant Manager | Must Have |
| US-014 | Manage Menu Availability | Restaurant Manager | Must Have |
| US-015 | Review Table Reservations | Restaurant Manager | Must Have |
| US-016 | Manage Reservation No-Shows | Restaurant Manager | Should Have |
| US-017 | View Confirmed Kitchen Orders | Kitchen Staff | Must Have |
| US-018 | Update Food Preparation Status | Kitchen Staff | Must Have |
| US-019 | Review Payment Information | Cashier | Must Have |
| US-020 | Record Cash Payment | Cashier | Must Have |
| US-021 | Manage User Roles | Administrator | Must Have |
| US-022 | Generate Daily Sales Report | Restaurant Manager | Should Have |
| US-023 | Generate Order Summary Report | Restaurant Manager | Should Have |
| US-024 | Generate Reservation Report | Restaurant Manager | Should Have |

---

# 9. User Story Traceability Matrix

| User Story ID | Related FRS | Related Use Case |
|---|---|---|
| US-001 | FR-CUS-001, FR-MEN-001 | UC-001 |
| US-002 | FR-MEN-002 | UC-002 |
| US-003 | FR-ORD-001, FR-ORD-003 | UC-003 |
| US-004 | FR-CUS-002 | UC-003 |
| US-005 | FR-ORD-002 | UC-004 |
| US-006 | FR-ORD-005 | UC-006 |
| US-007 | FR-ORD-006 | UC-005 |
| US-008 | FR-RES-001, FR-RES-002, FR-RES-003 | UC-007 |
| US-009 | FR-RES-004 | UC-008 |
| US-010 | FR-RES-005 | UC-009 |
| US-011 | FR-RES-003, FR-RES-007 | UC-010 |
| US-012 | FR-ORD-003, FR-ORD-007 | UC-012 |
| US-013 | FR-ORD-004 | UC-013 |
| US-014 | FR-MEN-003, FR-MEN-004 | UC-014 |
| US-015 | FR-RES-003, FR-ADM-002 | UC-015 |
| US-016 | FR-RES-006 | UC-016 |
| US-017 | FR-KIT-001 | UC-017 |
| US-018 | FR-KIT-002, FR-ORD-005 | UC-018 |
| US-019 | FR-PAY-002 | UC-019 |
| US-020 | FR-PAY-001, FR-PAY-002 | UC-020 |
| US-021 | FR-ADM-001 | UC-024 |
| US-022 | FR-REP-001 | UC-021 |
| US-023 | FR-REP-002 | UC-022 |
| US-024 | FR-REP-003 | UC-023 |

---

# 10. Dependencies and Open Clarifications

The following items may affect user story implementation and acceptance criteria.

| ID | Clarification | Impacted Stories |
|---|---|---|
| US-OQ-001 | Will dine-in ordering support advance ordering, QR-code ordering, or both? | US-003, US-005 |
| US-OQ-002 | What are the capacities and seating configurations of individual tables? | US-008, US-009, US-010 |
| US-OQ-003 | What are the restaurant's operating hours and reservation time slots? | US-008 |
| US-OQ-004 | Which notification channels will be supported? | US-006, US-011 |
| US-OQ-005 | At what point will digital payments be captured? | US-003, US-019 |
| US-OQ-006 | What refund rules apply to rejected or cancelled paid orders? | US-007 |
| US-OQ-007 | What are the detailed reporting fields and filters? | US-022, US-023, US-024 |
| US-OQ-008 | What permissions will be assigned to each staff role? | US-012 to US-024 |

These items must be clarified before the affected stories are considered fully ready for implementation.

---

# 11. Definition of Ready (DoR)

A user story should be considered ready for development when:

1. The user story is clearly written.
2. The business objective is understood.
3. Acceptance criteria are documented.
4. Dependencies are identified.
5. Open business questions are resolved or explicitly managed.
6. Required designs or supporting documentation are available where necessary.
7. The Product Owner or authorized business representative has reviewed the story.

---

# 12. Definition of Done (DoD)

A user story should be considered complete when:

1. Development is completed according to the approved requirements.
2. Acceptance criteria are satisfied.
3. Relevant functional testing is completed.
4. Identified defects are resolved or formally accepted for later handling.
5. Regression impact is considered.
6. Relevant documentation is updated.
7. The completed functionality is reviewed and accepted through the agreed delivery process.

---

# 13. Conclusion

This document translates the DineEase functional requirements into 24 user stories supported by detailed acceptance criteria.

It provides an Agile-oriented view of the expected system capabilities from the perspective of customers, restaurant managers, cashiers, kitchen staff, and administrators.

The user stories and acceptance criteria establish a foundation for backlog management, sprint planning, development, and QA validation.

The next stage will focus on organizing the user stories into a prioritized product backlog and defining the proposed Agile delivery structure.

---

**Document End**