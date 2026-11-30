# DineEase – Stakeholder Interview Notes

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Type | Stakeholder Interview Notes |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Version | 1.0 |
| Document Date | 22 September 2026 |
| Status | Stakeholder Findings Documented |

## 2. Purpose

This document captures stakeholder perspectives, operational expectations, business challenges, and system requirements for the DineEase platform.

The findings are organized by stakeholder role to ensure that the proposed solution addresses the needs of restaurant management, front-office operations, kitchen operations, and customers.

## 3. Stakeholder Interview Schedule

| Interview ID | Stakeholder | Interview Date | Primary Focus |
|---|---|---|---|
| INT-01 | Restaurant Manager | 22 September 2026 | Reservations and restaurant operations |
| INT-02 | Cashier | 23 September 2026 | Order processing and payments |
| INT-03 | Kitchen Staff | 24 September 2026 | Kitchen workflow and order preparation |
| INT-04 | Customer Perspective | 25 September 2026 | Ordering and reservation experience |

---

## 4. Interview INT-01 – Restaurant Manager

### 4.1 Interview Details

| Field | Details |
|---|---|
| Interview ID | INT-01 |
| Stakeholder | Restaurant Manager |
| Interview Date | 22 September 2026 |
| Interviewer | Mr. Rushikesh Gaikwad (BA) |
| Interview Category | Operational Process Analysis |

### 4.2 Current Responsibilities

The restaurant manager oversees daily restaurant operations, coordinates employees, monitors table availability, manages reservation-related activities, and handles operational issues.

### 4.3 Key Discussion Findings

**Q1. How are table reservations currently managed?**

Stakeholder Input:

Reservations are recorded manually using notebooks and Excel spreadsheets. Requests are received through phone calls and WhatsApp.

**Q2. How do employees identify available tables?**

Stakeholder Input:

Employees refer to existing reservation records and coordinate with each other to determine table availability. There is no centralized real-time availability view.

**Q3. What problems occur during reservation management?**

Stakeholder Input:

Duplicate entries, overlapping booking requests, and difficulties tracking changes can create confusion. Employees need to manually verify reservation details before confirming availability.

**Q4. How should the proposed system manage reservations?**

Stakeholder Input:

The system should display available tables based on the requested date, time, and party size. Staff should also be able to view and manage all reservations through a centralized interface.

**Q5. What should happen when a customer does not arrive?**

Stakeholder Input:

Customers should receive a 15-minute grace period. After that, authorized staff should be able to mark the reservation as a no-show and release the table.

**Q6. Who should manage reservation changes?**

Stakeholder Input:

Customers should be able to modify or cancel reservations up to 2 hours before the scheduled booking time. Restaurant staff should also have appropriate reservation management permissions.

**Q7. What information should appear on the manager dashboard?**

Stakeholder Input:

The manager should be able to monitor:

- Today's orders.
- Reservation schedule.
- Available and occupied tables.
- Order status.
- Menu availability.
- Daily sales summaries.
- Reservation cancellation and no-show information.

### 4.4 Requirements Identified

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| MGR-R01 | The system shall provide a centralized reservation management interface. | Must Have |
| MGR-R02 | The system shall display table availability based on reservation date, time, and party size. | Must Have |
| MGR-R03 | Authorized staff shall be able to create, modify, and cancel reservations. | Must Have |
| MGR-R04 | The system shall support a 15-minute reservation grace period. | Must Have |
| MGR-R05 | Authorized staff shall be able to mark reservations as no-show. | Must Have |
| MGR-R06 | The manager dashboard shall display order and reservation summaries. | Should Have |
| MGR-R07 | The manager shall be able to monitor menu availability. | Must Have |
| MGR-R08 | The system shall provide daily sales and reservation reports. | Should Have |

### 4.5 BA Observations

1. Reservation availability must be calculated centrally rather than relying on manual employee coordination.
2. Access permissions should distinguish managers from other restaurant employees.
3. No-show handling should automatically consider the reservation's scheduled time and grace period.
4. Dashboard information should be relevant to operational decision-making.

---

## 5. Interview INT-02 – Cashier

### 5.1 Interview Details

| Field | Details |
|---|---|
| Interview ID | INT-02 |
| Stakeholder | Cashier |
| Interview Date | 23 September 2026 |
| Interviewer | Mr. Rushikesh Gaikwad (BA) |
| Interview Category | Order Processing and Payment Analysis |

### 5.2 Current Responsibilities

The cashier handles customer billing, receives takeaway and dine-in order requests, coordinates order confirmations, processes payments, and supports customer enquiries.

### 5.3 Key Discussion Findings

**Q1. How are orders currently received?**

Stakeholder Input:

Orders are received from walk-in customers and through phone calls. Employees coordinate with the kitchen to communicate order details.

**Q2. What information is required when processing an order?**

Stakeholder Input:

The order should contain customer details, selected food items, quantities, customizations, order type, and payment information.

**Q3. How should incoming online orders be handled?**

Stakeholder Input:

The cashier or authorized staff member should review incoming orders and confirm them before the kitchen begins preparation.

**Q4. What happens when an item is unavailable?**

Stakeholder Input:

The restaurant should update the item's availability so that customers cannot place new orders for unavailable items.

**Q5. Which payment methods should be supported?**

Stakeholder Input:

The system should support UPI, debit cards, credit cards, and cash payments at the restaurant.

**Q6. How should order cancellations work?**

Stakeholder Input:

Customers may request cancellation. Once an order has been accepted, staff approval should be required before cancellation is finalized.

**Q7. What should happen when an online payment fails?**

Stakeholder Input:

The system should clearly communicate the payment failure and avoid treating an unsuccessful transaction as a completed payment. The detailed retry and reconciliation process requires further clarification.

**Q8. What information should the cashier dashboard display?**

Stakeholder Input:

The cashier should be able to view new orders, pending confirmations, accepted orders, payment status, cancellations, and completed transactions.

### 5.4 Requirements Identified

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| CSH-R01 | The system shall display incoming online orders to authorized staff. | Must Have |
| CSH-R02 | Authorized staff shall review and confirm orders before kitchen preparation. | Must Have |
| CSH-R03 | The system shall display order details, quantities, and customizations. | Must Have |
| CSH-R04 | The system shall support UPI, debit card, credit card, and cash payment options. | Must Have |
| CSH-R05 | Customers shall be able to submit order cancellation requests. | Must Have |
| CSH-R06 | Staff approval shall be required for cancellation of accepted orders. | Must Have |
| CSH-R07 | The cashier dashboard shall display order and payment statuses. | Should Have |
| CSH-R08 | The system shall communicate unsuccessful payment attempts. | Must Have |

### 5.5 BA Observations

1. Order confirmation and payment processing should be treated as separate workflow events.
2. Payment status must be visible to authorized staff.
3. Cancellation permissions should depend on the order's current status.
4. The system should maintain a consistent order history for operational tracking.

---

## 6. Interview INT-03 – Kitchen Staff

### 6.1 Interview Details

| Field | Details |
|---|---|
| Interview ID | INT-03 |
| Stakeholder | Kitchen Staff |
| Interview Date | 24 September 2026 |
| Interviewer | Mr. Rushikesh Gaikwad (BA) |
| Interview Category | Kitchen Operations Analysis |

### 6.2 Current Responsibilities

Kitchen staff receive food preparation requests, prepare menu items, coordinate with front-office employees, and communicate when orders are ready.

### 6.3 Key Discussion Findings

**Q1. How are food orders currently communicated to the kitchen?**

Stakeholder Input:

Orders are communicated by restaurant employees. Kitchen staff depend on the details passed by the front-office team.

**Q2. What information is required to prepare an order?**

Stakeholder Input:

The kitchen needs the order number, food item names, quantities, selected customizations, and any special preparation instructions.

**Q3. How should new confirmed orders appear?**

Stakeholder Input:

Confirmed orders should appear on a dedicated kitchen dashboard so employees can review pending preparation tasks.

**Q4. How should order preparation status be updated?**

Stakeholder Input:

Kitchen staff should be able to update the order status when preparation starts and when the food is ready for pickup.

**Q5. How should unavailable food items be handled?**

Stakeholder Input:

Kitchen staff should communicate item unavailability to authorized restaurant staff so the menu can be updated.

**Q6. Should kitchen staff have access to payment information?**

Stakeholder Input:

Kitchen staff primarily require order and preparation information. Payment management should remain with authorized front-office employees.

**Q7. How should completed orders be communicated?**

Stakeholder Input:

Once an order is ready, its status should be updated so the cashier or relevant restaurant employee can coordinate customer handover.

### 6.4 Requirements Identified

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| KIT-R01 | The system shall provide a dedicated kitchen dashboard. | Must Have |
| KIT-R02 | The kitchen dashboard shall display confirmed orders. | Must Have |
| KIT-R03 | Order details shall include items, quantities, and customizations. | Must Have |
| KIT-R04 | Kitchen staff shall be able to update preparation status. | Must Have |
| KIT-R05 | The system shall support Preparing and Ready for Pickup statuses. | Must Have |
| KIT-R06 | Kitchen staff shall be able to communicate item unavailability. | Should Have |
| KIT-R07 | Kitchen staff access shall be restricted to relevant operational information. | Must Have |

### 6.5 BA Observations

1. The kitchen dashboard should prioritize active orders.
2. Order information must be clear and easy to read.
3. Kitchen staff should not have unnecessary access to customer payment information.
4. Status updates should be reflected in the central order record.

---

## 7. Interview INT-04 – Customer Perspective

### 7.1 Interview Details

| Field | Details |
|---|---|
| Interview ID | INT-04 |
| Stakeholder Group | Restaurant Customers |
| Reference Date | 25 September 2026 |
| Interviewer | Mr. Rushikesh Gaikwad (BA) |
| Interview Category | Customer Experience Analysis |

### 7.2 Customer Expectations

The customer perspective focuses on convenience, ease of use, clear information, and flexibility while ordering food and reserving tables.

### 7.3 Key Findings

**Q1. What information should customers see when browsing the menu?**

Customer Expectation:

Customers should be able to view food names, descriptions, prices, and availability.

**Q2. Should customers be required to register?**

Customer Expectation:

Guest checkout should be available so customers can place orders without creating an account.

**Q3. What customization options should be available?**

Customer Expectation:

Customers should be able to choose quantities and available food customizations before adding items to their order.

**Q4. What information should customers receive after placing an order?**

Customer Expectation:

Customers should receive confirmation and be able to track the order through its defined statuses.

**Q5. What information is required for table reservations?**

Customer Expectation:

Customers should be able to select a reservation date, time, and party size.

**Q6. How should table availability be displayed?**

Customer Expectation:

The system should suggest available tables instead of requiring customers to understand the restaurant's internal table allocation process.

**Q7. Should customers be able to modify or cancel reservations?**

Customer Expectation:

Customers should be able to manage their reservations within the permitted cancellation and modification window.

**Q8. Which payment methods should be available?**

Customer Expectation:

Customers should have convenient payment options, including UPI and cards, while cash payment at the restaurant should also be supported.

**Q9. How should customers receive updates?**

Customer Expectation:

Customers should receive timely order and reservation updates through suitable communication channels. The exact notification channels remain to be finalized.

### 7.4 Requirements Identified

| Requirement ID | Requirement Description | Priority |
|---|---|---|
| CUS-R01 | Customers shall be able to browse the restaurant menu. | Must Have |
| CUS-R02 | Customers shall be able to view item prices and availability. | Must Have |
| CUS-R03 | The system shall support guest checkout. | Must Have |
| CUS-R04 | Customers shall be able to select item quantities and available customizations. | Must Have |
| CUS-R05 | Customers shall be able to view order progress. | Should Have |
| CUS-R06 | Customers shall be able to submit reservation requests. | Must Have |
| CUS-R07 | Customers shall be able to view suggested table availability. | Must Have |
| CUS-R08 | Customers shall be able to modify or cancel eligible reservations. | Must Have |
| CUS-R09 | The system shall provide order and reservation notifications. | Should Have |

### 7.5 BA Observations

1. Guest checkout reduces unnecessary barriers during ordering.
2. Menu availability should be clearly communicated before checkout.
3. Reservation functionality should minimize the number of steps required from customers.
4. Customer-facing language should avoid exposing internal restaurant terminology.

---

## 8. Consolidated Cross-Stakeholder Findings

The following requirements emerged across multiple stakeholder perspectives.

| Area | Consolidated Finding | Stakeholders |
|---|---|---|
| Reservation Management | Centralized booking and table availability management are required. | Owner, Manager, Customers |
| Order Management | Incoming orders require staff confirmation. | Owner, Cashier, Kitchen |
| Kitchen Operations | Confirmed orders must be accessible through a kitchen dashboard. | Cashier, Kitchen |
| Menu Management | Unavailable items must not be available for new orders. | Manager, Cashier, Kitchen, Customers |
| Payments | Multiple payment methods are required. | Owner, Cashier, Customers |
| Reporting | Management requires sales and operational reports. | Owner, Manager |
| Access Control | Different employees require role-specific permissions. | Manager, Cashier, Kitchen |

## 9. Requirement Conflicts and Dependencies

| ID | Area | Finding | Required Action |
|---|---|---|---|
| CF-01 | Dine-in Ordering | The preferred method could be advance ordering, QR-code ordering, or both. | Obtain a final business decision. |
| CF-02 | Table Allocation | Party-size-based table allocation rules are not fully defined. | Establish table capacity and allocation rules. |
| CF-03 | Payment | Payment capture and refund procedures are not finalized. | Define payment lifecycle and exceptions. |
| CF-04 | Notifications | Preferred customer communication channels remain open. | Confirm notification channels and triggers. |
| CF-05 | Order Cancellation | Cancellation approval rules need additional detail. | Define permissions and status-based cancellation rules. |

## 10. Requirement Elicitation Summary

The stakeholder findings indicate that DineEase should provide four major capabilities:

1. **Customer Ordering:** Menu browsing, guest checkout, customization, payment, and order tracking.
2. **Reservation Management:** Table availability, booking, modification, cancellation, and no-show handling.
3. **Restaurant Operations:** Order confirmation, kitchen coordination, menu availability, and staff access control.
4. **Business Reporting:** Sales summaries, order reports, and reservation reports.

These capabilities will form the basis for the business requirements and subsequent functional requirements.

## 11. Follow-Up Actions

| Action ID | Action | Responsible Role | Target Date |
|---|---|---|---|
| ACT-01 | Finalize dine-in ordering approach. | Business Analyst / Restaurant Owner | 28 September 2026 |
| ACT-02 | Define table capacity and allocation rules. | Business Analyst / Restaurant Manager | 29 September 2026 |
| ACT-03 | Document payment failure and refund scenarios. | Business Analyst / Cashier | 30 September 2026 |
| ACT-04 | Define customer notification channels. | Business Analyst / Restaurant Owner | 1 October 2026 |
| ACT-05 | Prepare AS-IS process flow diagrams. | Business Analyst | 3 October 2026 |
| ACT-06 | Consolidate elicited requirements for review. | Business Analyst | 5 October 2026 |

## 12. Conclusion

The stakeholder analysis provides a broader understanding of the restaurant's operational requirements and customer expectations.

The findings establish a foundation for documenting existing business processes, identifying improvement opportunities, and preparing structured business requirements.

**End of Document**