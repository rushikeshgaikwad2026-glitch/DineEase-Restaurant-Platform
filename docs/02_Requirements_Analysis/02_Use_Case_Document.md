# USE CASE DOCUMENT

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Document Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Name | Use Case Document |
| Document ID | DINE-UC-001 |
| Document Version | 1.0 |
| Document Status | Draft for Review |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 20 October 2026 |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to identify and describe the interactions between users and the DineEase platform.

It defines the system actors, use cases, preconditions, triggers, main flows, alternative flows, exception scenarios, and expected outcomes.

This document provides a structured view of how the system is expected to support customer ordering, table reservations, restaurant operations, kitchen management, payment handling, and administration.

## 1.2 Scope

The use cases cover the initial release of the DineEase platform, including:

- Customer menu browsing.
- Guest checkout.
- Food ordering.
- Order confirmation and tracking.
- Table reservations.
- Reservation modification and cancellation.
- Reservation no-show management.
- Kitchen order management.
- Payment handling.
- Menu administration.
- Operational reporting.
- User access management.

Home delivery, delivery fleet management, and multi-branch operations are excluded from the initial release.

## 1.3 Definitions

| Term | Definition |
|---|---|
| Actor | A person or external system interacting with the application. |
| Use Case | A description of how an actor achieves a goal using the system. |
| Preconditions | Conditions that must be satisfied before a use case begins. |
| Postconditions | Conditions expected after a use case finishes. |
| Main Flow | The normal sequence of interactions. |
| Alternative Flow | A different valid path through the use case. |
| Exception Flow | A path followed when an error or unexpected condition occurs. |

---

# 2. System Actors

The following actors interact with the DineEase platform.

| Actor ID | Actor | Description | Primary Responsibilities |
|---|---|---|---|
| ACT-01 | Customer | End user of the restaurant platform. | Browse menu, place orders, reserve tables, and track orders. |
| ACT-02 | Restaurant Manager | Oversees restaurant operations. | Manage orders, reservations, menu availability, and reports. |
| ACT-03 | Cashier | Handles order and payment-related activities. | Review payment information and manage applicable cash payments. |
| ACT-04 | Kitchen Staff | Responsible for food preparation. | View confirmed orders and update preparation statuses. |
| ACT-05 | Administrator | Manages system-level access and configuration. | Manage users, roles, and administrative settings. |
| ACT-06 | Payment Gateway | External payment-processing service. | Process supported digital payment transactions and return transaction results. |
| ACT-07 | Notification Service | External notification service. | Deliver customer order and reservation notifications through configured channels. |

---

# 3. Use Case Overview

## 3.1 Customer Use Cases

| Use Case ID | Use Case Name | Primary Actor |
|---|---|---|
| UC-001 | Browse Menu | Customer |
| UC-002 | View Food Item Details | Customer |
| UC-003 | Place Food Order | Customer |
| UC-004 | Select Ordering Mode | Customer |
| UC-005 | Request Order Cancellation | Customer |
| UC-006 | Track Order Status | Customer |
| UC-007 | Create Table Reservation | Customer |
| UC-008 | Modify Table Reservation | Customer |
| UC-009 | Cancel Table Reservation | Customer |
| UC-010 | Receive Booking Confirmation | Customer |
| UC-011 | Receive Order Notifications | Customer |

## 3.2 Restaurant Staff Use Cases

| Use Case ID | Use Case Name | Primary Actor |
|---|---|---|
| UC-012 | Review Incoming Orders | Restaurant Manager |
| UC-013 | Confirm or Reject Order | Restaurant Manager |
| UC-014 | Manage Menu Availability | Restaurant Manager |
| UC-015 | Review Reservations | Restaurant Manager |
| UC-016 | Manage Reservation No-Shows | Restaurant Manager |
| UC-017 | View Confirmed Kitchen Orders | Kitchen Staff |
| UC-018 | Update Food Preparation Status | Kitchen Staff |
| UC-019 | Review Payment Information | Cashier |
| UC-020 | Record Cash Payment | Cashier |
| UC-021 | Generate Daily Sales Report | Restaurant Manager |
| UC-022 | Generate Order Summary Report | Restaurant Manager |
| UC-023 | Generate Reservation Report | Restaurant Manager |
| UC-024 | Manage User Roles | Administrator |

---

# 4. Use Case Diagram

The following diagram provides a high-level view of the actors and their interactions with the DineEase system.

```mermaid
flowchart LR
    C[Customer]
    RM[Restaurant Manager]
    CS[Cashier]
    KS[Kitchen Staff]
    AD[Administrator]
    PG[Payment Gateway]
    NS[Notification Service]

    subgraph D["DineEase System"]
        U1((Browse Menu))
        U2((Place Food Order))
        U3((Track Order))
        U4((Create Reservation))
        U5((Modify / Cancel Reservation))
        U6((Confirm / Reject Order))
        U7((Manage Menu))
        U8((Manage Reservations))
        U9((Kitchen Order Updates))
        U10((Payment Management))
        U11((Generate Reports))
        U12((Manage User Roles))
        U13((Send Notifications))
    end

    C --> U1
    C --> U2
    C --> U3
    C --> U4
    C --> U5

    RM --> U6
    RM --> U7
    RM --> U8
    RM --> U11

    CS --> U10
    KS --> U9
    AD --> U12

    PG --> U10
    NS --> U13

    U2 -.-> U13
    U4 -.-> U13
    U6 -.-> U13
    U9 -.-> U13
```

---

# 5. Detailed Use Case Specifications

## UC-001: Browse Menu

| Attribute | Description |
|---|---|
| Use Case ID | UC-001 |
| Use Case Name | Browse Menu |
| Primary Actor | Customer |
| Description | Customer views available restaurant menu categories and food items. |
| Preconditions | The DineEase platform is accessible and menu information is available. |
| Trigger | Customer opens the menu section. |
| Postconditions | Menu categories and available food items are displayed. |

### Main Flow

1. Customer opens the DineEase platform.
2. Customer selects the menu option.
3. System retrieves available menu categories.
4. System displays food items under relevant categories.
5. Customer browses the available menu.
6. Use case ends.

### Alternative Flow

- If a category contains no currently available items, the system displays an appropriate availability message.

### Exception Flow

- If menu information cannot be retrieved, the system displays an error message and allows the customer to retry.

**Related FRS:** FR-CUS-001, FR-MEN-001

---

## UC-002: View Food Item Details

| Attribute | Description |
|---|---|
| Use Case ID | UC-002 |
| Use Case Name | View Food Item Details |
| Primary Actor | Customer |
| Description | Customer views the details of a selected menu item. |
| Preconditions | Menu information is available. |
| Trigger | Customer selects a food item. |
| Postconditions | The selected item's details are displayed. |

### Main Flow

1. Customer browses the menu.
2. Customer selects a food item.
3. System retrieves the selected item's information.
4. System displays the item name, description, price, and applicable customizations.
5. Customer reviews the information.
6. Use case ends.

### Alternative Flow

- If the item is unavailable, the system displays its unavailable status and prevents it from being added to an order.

**Related FRS:** FR-MEN-002, FR-MEN-004

---

## UC-003: Place Food Order

| Attribute | Description |
|---|---|
| Use Case ID | UC-003 |
| Use Case Name | Place Food Order |
| Primary Actor | Customer |
| Supporting Actors | Restaurant Manager, Payment Gateway, Notification Service |
| Description | Customer selects food items and submits an order through the platform. |
| Preconditions | The platform is accessible and menu items are available. |
| Trigger | Customer chooses to place an order. |
| Postconditions | A successfully submitted order is recorded with a unique reference and initial status Placed. |

### Main Flow

1. Customer opens the digital menu.
2. Customer selects the required food items.
3. Customer specifies item quantities.
4. Customer selects available customizations.
5. System displays the order summary.
6. Customer reviews the selected items and total amount.
7. Customer selects the ordering mode.
8. Customer proceeds using guest checkout.
9. System captures the required customer information.
10. Customer selects an applicable payment method.
11. Customer submits the order.
12. System validates the submitted order.
13. System generates a unique order reference.
14. System records the order with status Placed.
15. System makes the order visible to authorized restaurant staff.
16. System communicates order placement to the customer through the configured notification mechanism.
17. Use case ends.

### Alternative Flows

**A1 – Item Becomes Unavailable**

1. System identifies that a selected item is no longer available.
2. System informs the customer.
3. Customer removes the unavailable item or selects an alternative.
4. System recalculates the order summary.
5. Customer continues with the order.

**A2 – Customer Changes Order Details**

1. Customer returns to the order summary.
2. Customer changes quantities or customizations.
3. System recalculates the order total.
4. Customer reviews and submits the revised order.

### Exception Flows

**E1 – Order Submission Failure**

1. System encounters an error during order submission.
2. System informs the customer that the order could not be submitted.
3. Customer may retry the submission.

**E2 – Payment Processing Failure**

1. Payment Gateway returns an unsuccessful transaction result.
2. System displays the payment failure message.
3. System follows the agreed payment and order-handling rules.

The exact payment capture point and failure-handling rules require further business clarification.

**Related FRS:** FR-ORD-001, FR-ORD-002, FR-ORD-003, FR-PAY-001, FR-PAY-002

---

## UC-004: Select Ordering Mode

| Attribute | Description |
|---|---|
| Use Case ID | UC-004 |
| Use Case Name | Select Ordering Mode |
| Primary Actor | Customer |
| Description | Customer selects the applicable ordering mode. |
| Preconditions | Customer has started the ordering process. |
| Trigger | Customer reaches the ordering-mode selection stage. |
| Postconditions | Selected ordering mode is associated with the order. |

### Main Flow

1. Customer reaches the ordering-mode selection stage.
2. System displays available ordering modes.
3. Customer selects dine-in or takeaway.
4. System records the selected mode.
5. Customer continues with the order.

### Alternative Flow

- If the selected mode requires additional information, the system requests the required details.

### Open Clarification

The exact dine-in method—advance ordering, QR-code ordering at the table, or both—must be confirmed before this use case is finalized.

**Related FRS:** FR-ORD-002

---

## UC-005: Request Order Cancellation

| Attribute | Description |
|---|---|
| Use Case ID | UC-005 |
| Use Case Name | Request Order Cancellation |
| Primary Actor | Customer |
| Supporting Actor | Restaurant Manager |
| Description | Customer requests cancellation of an existing order. |
| Preconditions | An order has been successfully submitted. |
| Trigger | Customer selects the cancellation option. |
| Postconditions | Cancellation request is recorded for staff review, or the order is cancelled according to applicable rules. |

### Main Flow

1. Customer accesses the relevant order.
2. Customer selects the cancellation option.
3. System records the cancellation request.
4. System makes the request visible to authorized staff.
5. Staff reviews the request.
6. Staff approves or rejects the cancellation.
7. System records the decision.
8. Customer receives the applicable update.

### Alternative Flow

- If cancellation is permitted before order acceptance, the system follows the applicable cancellation rules.

### Exception Flow

- If the order cannot be located, the system displays an appropriate error message.

**Related FRS:** FR-ORD-006

---

## UC-006: Track Order Status

| Attribute | Description |
|---|---|
| Use Case ID | UC-006 |
| Use Case Name | Track Order Status |
| Primary Actor | Customer |
| Description | Customer views the latest status of a submitted order. |
| Preconditions | A valid order reference exists. |
| Trigger | Customer accesses the order-status section. |
| Postconditions | Latest available order status is displayed. |

### Main Flow

1. Customer opens the order-status section.
2. Customer provides or selects the relevant order reference.
3. System retrieves the order record.
4. System displays the latest order status.
5. Customer reviews the progress.
6. Use case ends.

### Alternative Flow

- If the order is completed, the system displays the final status.

### Exception Flow

- If the supplied order reference is invalid, the system displays an appropriate message.

**Related FRS:** FR-ORD-005

---

## UC-007: Create Table Reservation

| Attribute | Description |
|---|---|
| Use Case ID | UC-007 |
| Use Case Name | Create Table Reservation |
| Primary Actor | Customer |
| Description | Customer submits a request to reserve a restaurant table. |
| Preconditions | Reservation functionality is available. |
| Trigger | Customer selects the table reservation option. |
| Postconditions | A successful reservation is recorded with a unique reference. |

### Main Flow

1. Customer opens the reservation section.
2. Customer selects the reservation date.
3. Customer selects the reservation time.
4. Customer enters the party size.
5. Customer provides the required contact information.
6. System checks table availability.
7. System displays eligible available tables or suitable booking options.
8. Customer selects an available option.
9. System validates the reservation details.
10. System records the reservation.
11. System generates a unique reservation reference.
12. System provides booking confirmation.
13. Use case ends.

### Alternative Flows

**A1 – No Suitable Table Available**

1. System identifies that no suitable table is available.
2. System informs the customer.
3. System displays other eligible booking options, if available.
4. Customer selects another option or exits the process.

**A2 – Customer Changes Reservation Details**

1. Customer changes the date, time, or party size.
2. System checks availability again.
3. System displays the updated booking options.

### Exception Flow

- If reservation processing fails, the system informs the customer and allows another attempt.

**Business Rules:**
- Reservation duration: 90 minutes.
- No advance reservation payment.
- Table availability must consider existing reservations and table capacity.

**Related FRS:** FR-RES-001, FR-RES-002, FR-RES-003

---

## UC-008: Modify Table Reservation

| Attribute | Description |
|---|---|
| Use Case ID | UC-008 |
| Use Case Name | Modify Table Reservation |
| Primary Actor | Customer |
| Description | Customer changes an existing eligible reservation. |
| Preconditions | A valid reservation exists and the modification cut-off has not passed. |
| Trigger | Customer selects the modify reservation option. |
| Postconditions | Reservation details are updated if the requested modification is successful. |

### Main Flow

1. Customer accesses the existing reservation.
2. Customer selects the modification option.
3. System checks the 2-hour modification cut-off.
4. Customer changes the required reservation details.
5. System checks availability for the revised details.
6. System updates the reservation.
7. System communicates the updated booking information.
8. Use case ends.

### Alternative Flow

- If the requested time or table is unavailable, the system displays alternative available options.

### Exception Flow

- If the modification cut-off has passed, the system prevents the modification.

**Related FRS:** FR-RES-004

---

## UC-009: Cancel Table Reservation

| Attribute | Description |
|---|---|
| Use Case ID | UC-009 |
| Use Case Name | Cancel Table Reservation |
| Primary Actor | Customer |
| Description | Customer cancels an existing eligible reservation. |
| Preconditions | A valid reservation exists and the cancellation cut-off has not passed. |
| Trigger | Customer selects the cancellation option. |
| Postconditions | Reservation is cancelled and its table allocation is released according to applicable rules. |

### Main Flow

1. Customer accesses the existing reservation.
2. Customer selects the cancellation option.
3. System checks the 2-hour cancellation cut-off.
4. System displays the cancellation details.
5. Customer confirms cancellation.
6. System updates the reservation status.
7. System releases the associated table allocation according to applicable scheduling rules.
8. System communicates cancellation confirmation.
9. Use case ends.

### Exception Flow

- If the cancellation cut-off has passed, the system prevents cancellation through the customer interface.

**Related FRS:** FR-RES-005

---

## UC-010: Receive Booking Confirmation

| Attribute | Description |
|---|---|
| Use Case ID | UC-010 |
| Use Case Name | Receive Booking Confirmation |
| Primary Actor | Customer |
| Supporting Actor | Notification Service |
| Description | Customer receives confirmation after a successful table reservation. |
| Preconditions | A reservation has been successfully recorded. |
| Trigger | System confirms the reservation. |
| Postconditions | Booking confirmation is made available to the customer through the configured channel. |

### Main Flow

1. System records the reservation.
2. System generates the reservation reference.
3. System prepares the confirmation information.
4. System sends the confirmation through the configured notification service.
5. Customer receives the confirmation.

### Exception Flow

- If notification delivery fails, the system records the failure for appropriate handling.

**Related FRS:** FR-RES-003, FR-RES-007

---

## UC-011: Receive Order Notifications

| Attribute | Description |
|---|---|
| Use Case ID | UC-011 |
| Use Case Name | Receive Order Notifications |
| Primary Actor | Customer |
| Supporting Actor | Notification Service |
| Description | Customer receives relevant updates about order progress. |
| Preconditions | A valid order exists and notification functionality is configured. |
| Trigger | An applicable order status changes. |
| Postconditions | Customer is notified through the configured communication channel, subject to successful delivery. |

### Main Flow

1. Order status changes.
2. System identifies whether a customer notification is required.
3. System prepares the notification.
4. System sends the notification through the configured service.
5. Customer receives the update.

### Exception Flow

- If notification delivery fails, the system records the failure and follows the configured retry or exception-handling process.

**Related FRS:** FR-CUS-003, FR-ORD-005

---

## UC-012: Review Incoming Orders

| Attribute | Description |
|---|---|
| Use Case ID | UC-012 |
| Use Case Name | Review Incoming Orders |
| Primary Actor | Restaurant Manager |
| Description | Restaurant Manager views newly submitted customer orders. |
| Preconditions | Restaurant Manager has authorized system access. |
| Trigger | Manager opens the order-management interface. |
| Postconditions | Available incoming orders are displayed. |

### Main Flow

1. Manager logs into the staff interface.
2. Manager opens order management.
3. System retrieves submitted orders.
4. System displays order details and current statuses.
5. Manager selects an order for review.
6. System displays the selected order details.

### Exception Flow

- If order records cannot be retrieved, the system displays an error message.

**Related FRS:** FR-ORD-003, FR-ORD-007

---

## UC-013: Confirm or Reject Order

| Attribute | Description |
|---|---|
| Use Case ID | UC-013 |
| Use Case Name | Confirm or Reject Order |
| Primary Actor | Restaurant Manager |
| Description | Manager reviews a submitted order and decides whether to accept it. |
| Preconditions | A submitted order with status Placed exists. |
| Trigger | Manager selects an order awaiting confirmation. |
| Postconditions | Order is confirmed or rejected, and the relevant status is recorded. |

### Main Flow

1. Manager opens order management.
2. Manager selects an order with status Placed.
3. System displays the order details.
4. Manager reviews item availability and operational feasibility.
5. Manager selects Confirm.
6. System updates the order status to Confirmed.
7. System makes the confirmed order available to kitchen staff.
8. System communicates the confirmation to the customer.

### Alternative Flow – Order Rejection

1. Manager reviews the order.
2. Manager determines that the order cannot be accepted.
3. Manager selects Reject.
4. Manager records the applicable reason.
5. System updates the order outcome.
6. System communicates the rejection to the customer.

**Related FRS:** FR-ORD-004

---

## UC-014: Manage Menu Availability

| Attribute | Description |
|---|---|
| Use Case ID | UC-014 |
| Use Case Name | Manage Menu Availability |
| Primary Actor | Restaurant Manager |
| Description | Manager updates the availability of menu items. |
| Preconditions | Manager has authorized access to menu administration. |
| Trigger | Manager opens the menu-management section. |
| Postconditions | Selected menu item availability is updated. |

### Main Flow

1. Manager opens menu management.
2. System displays menu items.
3. Manager selects a menu item.
4. Manager changes its availability status.
5. System saves the change.
6. System reflects the updated availability in the customer menu.

### Exception Flow

- If the update cannot be saved, the system informs the manager.

**Related FRS:** FR-MEN-003, FR-MEN-004

---

## UC-015: Review Reservations

| Attribute | Description |
|---|---|
| Use Case ID | UC-015 |
| Use Case Name | Review Reservations |
| Primary Actor | Restaurant Manager |
| Description | Manager views restaurant reservations. |
| Preconditions | Manager has authorized access. |
| Trigger | Manager opens reservation management. |
| Postconditions | Reservation records are displayed. |

### Main Flow

1. Manager logs into the staff interface.
2. Manager opens reservation management.
3. System retrieves reservation records.
4. System displays reservation dates, times, party sizes, and statuses.
5. Manager selects a reservation for detailed review.

### Exception Flow

- If reservation information cannot be retrieved, the system displays an error message.

**Related FRS:** FR-RES-003, FR-ADM-002

---

## UC-016: Manage Reservation No-Shows

| Attribute | Description |
|---|---|
| Use Case ID | UC-016 |
| Use Case Name | Manage Reservation No-Shows |
| Primary Actor | Restaurant Manager |
| Description | Manager identifies eligible no-show reservations and releases associated tables. |
| Preconditions | An active reservation has passed its scheduled time and applicable grace period. |
| Trigger | Manager reviews reservations approaching or exceeding their scheduled time. |
| Postconditions | Eligible reservation is marked No-Show and the table is released according to the applicable rules. |

### Main Flow

1. Manager opens reservation management.
2. System displays relevant reservations.
3. Manager identifies a reservation whose customer has not arrived.
4. Manager checks whether the 15-minute grace period has passed.
5. Manager marks the reservation as No-Show.
6. System updates the reservation status.
7. System releases the table allocation.
8. Use case ends.

### Alternative Flow

- If the customer arrives within the grace period, the reservation continues according to normal operational rules.

**Related FRS:** FR-RES-006

---

## UC-017: View Confirmed Kitchen Orders

| Attribute | Description |
|---|---|
| Use Case ID | UC-017 |
| Use Case Name | View Confirmed Kitchen Orders |
| Primary Actor | Kitchen Staff |
| Description | Kitchen staff view orders confirmed by restaurant management. |
| Preconditions | Kitchen staff has authorized dashboard access. |
| Trigger | Kitchen staff opens the kitchen dashboard. |
| Postconditions | Confirmed orders are displayed for preparation. |

### Main Flow

1. Kitchen staff opens the kitchen dashboard.
2. System retrieves confirmed orders.
3. System displays order references and food item details.
4. Kitchen staff reviews the orders.
5. Kitchen staff selects an order for preparation.

### Exception Flow

- If no confirmed orders exist, the dashboard displays an appropriate empty-state message.

**Related FRS:** FR-KIT-001

---

## UC-018: Update Food Preparation Status

| Attribute | Description |
|---|---|
| Use Case ID | UC-018 |
| Use Case Name | Update Food Preparation Status |
| Primary Actor | Kitchen Staff |
| Description | Kitchen staff update the preparation status of an order. |
| Preconditions | A confirmed order is available on the kitchen dashboard. |
| Trigger | Kitchen staff begins or completes a preparation stage. |
| Postconditions | Order status is updated and made available to relevant users. |

### Main Flow

1. Kitchen staff opens the kitchen dashboard.
2. Kitchen staff selects a confirmed order.
3. Kitchen staff starts preparation.
4. Kitchen staff updates the status to Preparing.
5. System records the status change.
6. Kitchen staff completes preparation.
7. Kitchen staff updates the status to Ready for Pickup.
8. System records the updated status.
9. Relevant order information is made available to restaurant staff and customers.

### Exception Flow

- If the status update fails, the system displays an error message and allows an authorized retry.

**Related FRS:** FR-KIT-002, FR-ORD-005

---

## UC-019: Review Payment Information

| Attribute | Description |
|---|---|
| Use Case ID | UC-019 |
| Use Case Name | Review Payment Information |
| Primary Actor | Cashier |
| Description | Cashier views payment information associated with customer orders. |
| Preconditions | Cashier has authorized system access. |
| Trigger | Cashier opens the payment-management section. |
| Postconditions | Relevant payment information is displayed. |

### Main Flow

1. Cashier opens payment management.
2. Cashier selects an order.
3. System retrieves associated payment information.
4. System displays payment method, amount, and available transaction status.
5. Cashier reviews the information.

### Exception Flow

- If payment information is unavailable, the system displays an appropriate message.

**Related FRS:** FR-PAY-002

---

## UC-020: Record Cash Payment

| Attribute | Description |
|---|---|
| Use Case ID | UC-020 |
| Use Case Name | Record Cash Payment |
| Primary Actor | Cashier |
| Description | Cashier records a cash payment received at the restaurant. |
| Preconditions | An applicable order exists and cash payment is accepted for that order. |
| Trigger | Customer makes a cash payment at the restaurant. |
| Postconditions | Cash payment information is recorded against the relevant order. |

### Main Flow

1. Cashier opens the relevant order.
2. Cashier verifies the payable amount.
3. Customer provides cash payment.
4. Cashier records the payment.
5. System updates the payment record.
6. System makes the updated payment information available to authorized users.

### Exception Flow

- If the payment record cannot be saved, the system informs the cashier and prevents an unverified payment status from being treated as successfully recorded.

**Related FRS:** FR-PAY-001, FR-PAY-002

---

## UC-021: Generate Daily Sales Report

| Attribute | Description |
|---|---|
| Use Case ID | UC-021 |
| Use Case Name | Generate Daily Sales Report |
| Primary Actor | Restaurant Manager |
| Description | Manager generates a report of daily sales activity. |
| Preconditions | Manager has reporting access and relevant sales data exists. |
| Trigger | Manager selects the daily sales report. |
| Postconditions | Daily sales information is displayed. |

### Main Flow

1. Manager opens the reporting section.
2. Manager selects Daily Sales Report.
3. Manager selects the required business date.
4. System retrieves relevant sales information.
5. System calculates and displays applicable sales totals.
6. Manager reviews the report.

### Exception Flow

- If no sales records exist for the selected date, the system displays an appropriate message.

**Related FRS:** FR-REP-001

---

## UC-022: Generate Order Summary Report

| Attribute | Description |
|---|---|
| Use Case ID | UC-022 |
| Use Case Name | Generate Order Summary Report |
| Primary Actor | Restaurant Manager |
| Description | Manager generates a summary of order activity. |
| Preconditions | Manager has reporting access. |
| Trigger | Manager selects the order summary report. |
| Postconditions | Order summary information is displayed. |

### Main Flow

1. Manager opens the reporting section.
2. Manager selects Order Summary Report.
3. Manager specifies the reporting period.
4. System retrieves relevant order records.
5. System summarizes order counts and statuses.
6. Manager reviews the report.

### Exception Flow

- If no orders exist for the selected period, the system displays an appropriate message.

**Related FRS:** FR-REP-002

---

## UC-023: Generate Reservation Report

| Attribute | Description |
|---|---|
| Use Case ID | UC-023 |
| Use Case Name | Generate Reservation Report |
| Primary Actor | Restaurant Manager |
| Description | Manager generates a summary of reservation activity. |
| Preconditions | Manager has reporting access. |
| Trigger | Manager selects Reservation Report. |
| Postconditions | Reservation summary information is displayed. |

### Main Flow

1. Manager opens the reporting section.
2. Manager selects Reservation Report.
3. Manager specifies the reporting period.
4. System retrieves reservation records.
5. System summarizes reservation counts and statuses.
6. Manager reviews the report.

### Exception Flow

- If no reservation records exist for the selected period, the system displays an appropriate message.

**Related FRS:** FR-REP-003

---

## UC-024: Manage User Roles

| Attribute | Description |
|---|---|
| Use Case ID | UC-024 |
| Use Case Name | Manage User Roles |
| Primary Actor | Administrator |
| Description | Administrator manages user roles and access permissions. |
| Preconditions | Administrator has authorized system access. |
| Trigger | Administrator opens user management. |
| Postconditions | User role or permission changes are saved. |

### Main Flow

1. Administrator logs into the administrative interface.
2. Administrator opens user management.
3. System displays existing user records.
4. Administrator selects a user.
5. Administrator assigns or updates the user's role.
6. System validates the change.
7. System saves the updated permissions.
8. The updated access rules apply to the user.

### Exception Flow

- If the requested role assignment is invalid, the system rejects the change and displays an appropriate message.

**Related FRS:** FR-ADM-001

---

# 6. Use Case Relationships

## 6.1 Overview

Use cases may share common behaviour or depend on other use cases.

The following relationships are identified for the DineEase platform.

| Relationship | Use Cases | Explanation |
|---|---|---|
| Include | Place Food Order → Browse Menu | Menu browsing is a required part of the ordering journey. |
| Include | Place Food Order → Select Ordering Mode | Ordering mode selection is required for order submission. |
| Include | Create Table Reservation → Check Table Availability | Availability checking is necessary before confirming a reservation. |
| Include | Modify Table Reservation → Check Table Availability | Revised reservation details must be checked. |
| Include | Generate Daily Sales Report → Retrieve Sales Data | Sales information is required to generate the report. |
| Extend | Request Order Cancellation → Review Cancellation Request | Staff review is applicable according to the order's acceptance status and cancellation rules. |
| Extend | Receive Order Notifications → Track Order Status | Notifications provide updates associated with order progress. |

These relationships are preliminary and should be refined during detailed solution design.

---

# 7. Business Rules Applicable to Use Cases

| Rule ID | Business Rule |
|---|---|
| UBR-001 | Customers can place orders using guest checkout. |
| UBR-002 | The initial ordering modes are dine-in and takeaway. |
| UBR-003 | Orders must be manually confirmed by restaurant staff before preparation. |
| UBR-004 | Orders accepted by staff require staff approval for cancellation. |
| UBR-005 | Unavailable menu items must not be available for customer ordering. |
| UBR-006 | Reservations have a duration of 90 minutes. |
| UBR-007 | Customers can modify or cancel eligible reservations up to 2 hours before the scheduled time. |
| UBR-008 | Reservations have a 15-minute arrival grace period. |
| UBR-009 | Reservations are free and do not require advance payment. |
| UBR-010 | Confirmed orders must be visible to kitchen staff. |

---

# 8. Use Case Traceability Matrix

| Use Case ID | Use Case Name | Related Functional Requirements |
|---|---|---|
| UC-001 | Browse Menu | FR-CUS-001, FR-MEN-001 |
| UC-002 | View Food Item Details | FR-MEN-002, FR-MEN-004 |
| UC-003 | Place Food Order | FR-ORD-001, FR-ORD-002, FR-ORD-003, FR-PAY-001, FR-PAY-002 |
| UC-004 | Select Ordering Mode | FR-ORD-002 |
| UC-005 | Request Order Cancellation | FR-ORD-006 |
| UC-006 | Track Order Status | FR-ORD-005 |
| UC-007 | Create Table Reservation | FR-RES-001, FR-RES-002, FR-RES-003 |
| UC-008 | Modify Table Reservation | FR-RES-004 |
| UC-009 | Cancel Table Reservation | FR-RES-005 |
| UC-010 | Receive Booking Confirmation | FR-RES-003, FR-RES-007 |
| UC-011 | Receive Order Notifications | FR-CUS-003, FR-ORD-005 |
| UC-012 | Review Incoming Orders | FR-ORD-003, FR-ORD-007 |
| UC-013 | Confirm or Reject Order | FR-ORD-004 |
| UC-014 | Manage Menu Availability | FR-MEN-003, FR-MEN-004 |
| UC-015 | Review Reservations | FR-RES-003, FR-ADM-002 |
| UC-016 | Manage Reservation No-Shows | FR-RES-006 |
| UC-017 | View Confirmed Kitchen Orders | FR-KIT-001 |
| UC-018 | Update Food Preparation Status | FR-KIT-002, FR-ORD-005 |
| UC-019 | Review Payment Information | FR-PAY-002 |
| UC-020 | Record Cash Payment | FR-PAY-001, FR-PAY-002 |
| UC-021 | Generate Daily Sales Report | FR-REP-001 |
| UC-022 | Generate Order Summary Report | FR-REP-002 |
| UC-023 | Generate Reservation Report | FR-REP-003 |
| UC-024 | Manage User Roles | FR-ADM-001 |

---

# 9. Open Clarifications

| ID | Clarification | Impacted Use Cases |
|---|---|---|
| UC-OQ-001 | Will dine-in ordering use advance ordering, QR-code ordering, or both? | UC-003, UC-004 |
| UC-OQ-002 | What are the individual table capacities and seating configurations? | UC-007, UC-008 |
| UC-OQ-003 | What are the restaurant operating hours and reservation time slots? | UC-007 |
| UC-OQ-004 | Which notification channels will be supported? | UC-010, UC-011 |
| UC-OQ-005 | At what point will digital payment be captured? | UC-003, UC-019, UC-020 |
| UC-OQ-006 | What refund rules apply to cancelled or rejected paid orders? | UC-005 |
| UC-OQ-007 | What are the detailed role-based permissions? | UC-012 to UC-024 |

---

# 10. Review and Approval

This document establishes the initial use case baseline for the DineEase platform.

The use cases should be reviewed by relevant business and technical stakeholders before being treated as an agreed solution specification.

| Review Role | Responsible Stakeholder | Review Status |
|---|---|---|
| Business Sponsor | Mr. Amit Mehta | Pending Review |
| Business Analyst | Mr. Rushikesh Gaikwad (BA) | Prepared |
| Restaurant Operations | Restaurant Manager | Pending Review |
| Development Team | Technical Representatives | Pending Review |
| QA Team | QA Representatives | Pending Review |

---

# 11. Conclusion

The Use Case Document describes how customers, restaurant staff, kitchen personnel, administrators, and external services interact with the DineEase platform.

It provides detailed interaction flows for the major system capabilities and identifies alternative and exception scenarios that must be considered during development and testing.

The documented use cases establish a foundation for subsequent workflow modelling, UI/UX design, and test-case development.

---

**Document End**