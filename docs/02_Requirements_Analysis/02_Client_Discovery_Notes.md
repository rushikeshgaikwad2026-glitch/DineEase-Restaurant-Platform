# DineEase – Client Discovery Notes

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Type | Client Discovery Notes |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Version | 1.0 |
| Document Date | 15 September 2026 |
| Project Start Date | 12 September 2026 |
| Status | Initial Discovery – Simulated Project |



---

## 2. Purpose of Discovery

The purpose of the discovery sessions is to understand the restaurant's existing business operations, identify operational challenges, and gather initial business expectations for the proposed DineEase platform.

The Business Analyst conducted simulated discussions with the restaurant owner to understand the current ordering and reservation processes and identify opportunities for digital transformation.

## 3. Client Background

| Attribute | Details |
|---|---|
| Business Name | The Urban Tadka |
| Business Type | Restaurant |
| Location | Pune, Maharashtra |
| Number of Outlets | 1 |
| Approximate Number of Tables | 20 |
| Cuisine Categories | Indian, Chinese, Continental |
| Current Ordering Channels | Walk-in, Phone Calls |
| Current Reservation Method | Notebook and Excel |
| Customer Communication | Phone Calls and WhatsApp |
| Proposed Solution | DineEase |

## 4. Discovery Session 1 – Business Understanding

### 4.1 Meeting Information

| Field | Details |
|---|---|
| Session ID | DS-01 |
| Meeting Date | 15 September 2026 |
| Meeting Type | Initial Business Discovery |
| Stakeholder | Amit Mehta – Restaurant Owner |
| Conducted By | Mr. Rushikesh Gaikwad (BA) |
| Primary Objective | Understand business operations and challenges |

### 4.2 Discussion Summary

The initial discussion focused on understanding the restaurant's business model, existing operational processes, and the owner's expectations from a digital solution.

The client explained that the restaurant currently handles dine-in customers, takeaway orders, and phone-based ordering requests.

Table reservations are managed manually through notebooks and Excel spreadsheets. Customer enquiries and booking requests are also received through phone calls and WhatsApp.

The client expressed interest in introducing a centralized online platform to simplify these activities and improve the overall customer experience.

### 4.3 Key Questions and Client Responses

**Q1. Can you describe your restaurant business?**

Client Response:

The Urban Tadka is a single-outlet restaurant in Pune serving Indian, Chinese, and Continental cuisine. The restaurant has approximately 20 tables and currently supports dine-in, takeaway, and phone-based orders.

**Q2. How are customers currently placing food orders?**

Client Response:

Customers generally visit the restaurant or contact the restaurant through phone calls. Takeaway orders are also handled through phone-based communication.

**Q3. How are table reservations currently managed?**

Client Response:

Reservations are recorded manually in a notebook and Excel spreadsheets. Customer requests are received through phone calls and WhatsApp.

**Q4. What are the major problems with the current process?**

Client Response:

The restaurant faces missed customer calls, occasional double-booking situations, and difficulties tracking takeaway orders. Manual coordination also creates additional work for employees.

**Q5. What are your primary expectations from the proposed system?**

Client Response:

The client wants a centralized online platform where customers can browse the menu, place food orders, select applicable ordering options, and reserve tables. Restaurant staff should be able to manage orders, reservations, food availability, and customer information.

**Q6. Do you plan to support home delivery?**

Client Response:

Home delivery is not part of the initial requirement. The restaurant does not currently operate its own delivery fleet. Delivery may be considered in the future.

**Q7. What business improvements do you expect?**

Client Response:

The primary expectations are increased online orders, reduced manual work, fewer reservation conflicts, and improved customer experience.

### 4.4 Initial Business Problems Identified

| Problem ID | Business Problem | Current Impact |
|---|---|---|
| BP-01 | Manual reservation recording | Possibility of duplicate bookings and scheduling conflicts. |
| BP-02 | Phone-based order handling | Missed calls and missed ordering opportunities. |
| BP-03 | Limited order tracking | Difficulty monitoring takeaway order progress. |
| BP-04 | Manual employee coordination | Additional workload and communication delays. |
| BP-05 | Limited centralized information | Lack of a unified view of orders and reservations. |

### 4.5 Initial Business Needs Identified

| Need ID | Business Need | Expected Outcome |
|---|---|---|
| BN-01 | Online ordering platform | Customers can submit orders conveniently. |
| BN-02 | Digital reservation management | Better visibility into table bookings. |
| BN-03 | Centralized order management | Improved operational coordination. |
| BN-04 | Menu availability management | Fewer requests for unavailable items. |
| BN-05 | Operational reporting | Better management visibility. |

---

## 5. Discovery Session 2 – Operational Workflow Understanding

### 5.1 Meeting Information

| Field | Details |
|---|---|
| Session ID | DS-02 |
| Meeting Date | 17 September 2026 |
| Meeting Type | Operational Workflow Discovery |
| Stakeholder | Amit Mehta – Restaurant Owner |
| Conducted By | Mr. Rushikesh Gaikwad (BA) |
| Primary Objective | Understand ordering and reservation business rules |

### 5.2 Discussion Summary

The second discussion focused on understanding the expected functionality of the proposed ordering and reservation platform.

The client provided additional information about order confirmation, kitchen coordination, reservation duration, cancellation conditions, and payment methods.

### 5.3 Online Ordering – Client Responses

**Q1. Should customers be required to register before placing an order?**

Client Response:

Customers should be able to place orders using guest checkout without mandatory account registration.

**Q2. Can customers customize their food orders?**

Client Response:

Customers should be able to select item quantities and available customizations.

**Q3. Should orders go directly to the kitchen after submission?**

Client Response:

No. Restaurant staff should manually review and confirm incoming orders before preparation begins.

**Q4. How should the kitchen receive orders?**

Client Response:

Confirmed orders should be visible through a dedicated kitchen dashboard.

**Q5. What order statuses should the system support?**

Client Response:

The expected order statuses are:

1. Placed.
2. Confirmed.
3. Preparing.
4. Ready for Pickup.
5. Completed.

**Q6. What happens if a food item is unavailable?**

Client Response:

Unavailable food items should be hidden or disabled so that customers cannot place new orders for them.

**Q7. Can customers cancel their orders?**

Client Response:

Customers may request cancellation. Once an order has been accepted by the restaurant, staff approval is required.

### 5.4 Table Reservation – Client Responses

**Q1. What information should customers provide when making a reservation?**

Client Response:

Customers should provide the reservation date, time, and party size.

**Q2. Should customers select a specific table?**

Client Response:

The expected approach is for the system to suggest available tables based on the reservation request.

**Q3. What should be the reservation duration?**

Client Response:

Each reservation should have a default duration of 90 minutes.

**Q4. Can customers modify or cancel reservations?**

Client Response:

Customers should be allowed to modify or cancel a reservation up to 2 hours before the scheduled booking time.

**Q5. What happens when customers arrive late?**

Client Response:

A grace period of 15 minutes should be allowed. After this period, authorized restaurant staff may mark the reservation as a no-show and release the table.

**Q6. Should customers pay an advance amount to reserve a table?**

Client Response:

No. Reservations should be free and should not require advance payment.

**Q7. Should customers receive booking confirmations and reminders?**

Client Response:

Yes. The system should provide reservation confirmations and reminders.

### 5.5 Payment – Client Responses

The client expects the platform to support:

- UPI payments.
- Debit and credit card payments.
- Cash payment at the restaurant.

The detailed payment timing, gateway selection, refund process, and failed-payment scenarios require further clarification.

---

## 6. Consolidated Client Requirements

The following requirements have been identified from the two discovery sessions.

| Requirement ID | Requirement Description | Source Session |
|---|---|---|
| DR-01 | Customers should browse the restaurant menu online. | DS-01 |
| DR-02 | Customers should place orders using guest checkout. | DS-02 |
| DR-03 | Customers should select quantities and available customizations. | DS-02 |
| DR-04 | Restaurant staff must confirm incoming orders before preparation. | DS-02 |
| DR-05 | Confirmed orders should appear on the kitchen dashboard. | DS-02 |
| DR-06 | The system should support defined order statuses. | DS-02 |
| DR-07 | Unavailable food items should not be orderable. | DS-02 |
| DR-08 | Customers should request table reservations online. | DS-01 / DS-02 |
| DR-09 | Customers should provide reservation date, time, and party size. | DS-02 |
| DR-10 | The system should suggest available tables. | DS-02 |
| DR-11 | Reservations should have a default 90-minute duration. | DS-02 |
| DR-12 | Reservation modification and cancellation should be permitted up to 2 hours before booking time. | DS-02 |
| DR-13 | The system should support a 15-minute reservation grace period. | DS-02 |
| DR-14 | Authorized staff should be able to mark no-show reservations. | DS-02 |
| DR-15 | Reservations should not require advance payment. | DS-02 |
| DR-16 | Customers should receive reservation confirmations and reminders. | DS-02 |
| DR-17 | The platform should support UPI, card, and cash payment options. | DS-02 |
| DR-18 | Customers should be able to request order cancellation subject to staff approval after acceptance. | DS-02 |

*These are discovery-level requirements. They will be refined, categorized, prioritized, and assigned formal requirement IDs during subsequent analysis.*

---

## 7. BA Observations and Analysis

Based on the discovery discussions, the following observations have been identified.

### 7.1 Process Digitization Opportunity

The current reservation process relies on notebooks and Excel spreadsheets. A centralized reservation module could improve booking visibility and reduce manual coordination.

### 7.2 Order Workflow Standardization

The restaurant requires a structured order lifecycle with explicit confirmation before kitchen preparation begins.

### 7.3 Reservation Conflict Prevention

The system will need availability-checking and table allocation logic that accounts for reservation duration and existing bookings.

### 7.4 Role-Based Access

Different employees perform different operational activities. Role-based access should be considered when defining system functionality.

### 7.5 Exception Handling

Further analysis is needed for scenarios such as:

- Customer arrives after the grace period.
- Restaurant rejects an incoming order.
- Customer requests cancellation after preparation begins.
- Online payment succeeds but the order is rejected.
- Multiple customers request the same table and time slot.

---

## 8. Open Questions and Clarifications

The following questions remain unresolved and should be discussed in future discovery sessions.

| ID | Open Question | Reason for Clarification |
|---|---|---|
| OQ-01 | Should dine-in ordering use advance ordering, QR-code ordering at tables, or both? | The exact dine-in ordering workflow is not finalized. |
| OQ-02 | How should tables be allocated to different party sizes? | Required for accurate availability calculations. |
| OQ-03 | Can customers book multiple tables in one reservation? | Required to understand larger-group bookings. |
| OQ-04 | What are the restaurant's opening hours and reservation time slots? | Required for reservation scheduling. |
| OQ-05 | When should online payments be captured? | Required for payment workflow design. |
| OQ-06 | What is the refund process for rejected or cancelled orders? | Required for payment exception handling. |
| OQ-07 | Which notification channels should be supported? | Required for communication design. |
| OQ-08 | Who can approve order cancellations and refunds? | Required for authorization rules. |
| OQ-09 | What happens when a customer pays successfully but the order is not confirmed? | Required for transaction consistency. |
| OQ-10 | Should customers receive order updates through SMS, email, WhatsApp, or in-app notifications? | Required for notification requirements. |

---

## 9. Decisions and Confirmed Business Rules

The following decisions have been provided by the simulated client:

| ID | Decision |
|---|---|
| DEC-01 | Initial implementation will support one restaurant outlet. |
| DEC-02 | Home delivery is excluded from the initial release. |
| DEC-03 | Guest checkout will be supported. |
| DEC-04 | Staff confirmation is required before kitchen preparation. |
| DEC-05 | Confirmed orders will be available through a kitchen dashboard. |
| DEC-06 | Reservation duration will be 90 minutes by default. |
| DEC-07 | Reservation modification and cancellation are permitted up to 2 hours before booking time. |
| DEC-08 | Reservation grace period will be 15 minutes. |
| DEC-09 | No advance payment is required for table reservations. |
| DEC-10 | Customers may request order cancellation, subject to staff approval after acceptance. |

---

## 10. Next Steps

The Business Analyst will:

1. Prepare a structured interview questionnaire for remaining discovery topics.
2. Conduct further stakeholder discussions with the restaurant manager, cashier, and kitchen staff.
3. Validate the current ordering and reservation workflows.
4. Investigate unresolved business rules and operational exceptions.
5. Document assumptions and constraints.
6. Convert discovery findings into structured business requirements.
7. Review the requirements with the client before finalizing the BRD.

## 11. Document Status

This document captures the initial discovery findings from two simulated client discussions conducted for the DineEase portfolio project.

The information will be refined as further stakeholder elicitation and business analysis activities are completed.

**End of Document**