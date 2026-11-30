# DineEase – TO-BE Business Process Analysis

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Type | TO-BE Business Process Analysis |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Version | 1.0 |
| Document Date | 7 October 2026 |
| Status | Future-State Process Design |

## 2. Purpose

The purpose of this document is to define the proposed future-state business processes for The Urban Tadka after introducing the DineEase platform.

The TO-BE analysis describes how customer ordering, restaurant operations, kitchen coordination, reservations, and payments will be managed through a centralized digital system.

The proposed processes address the operational challenges identified during the AS-IS analysis.

## 3. Proposed Solution Overview

DineEase will provide a centralized restaurant management platform with customer-facing and employee-facing capabilities.

The solution will include:

- Online menu browsing.
- Customer food ordering.
- Guest checkout.
- Order confirmation by authorized restaurant staff.
- Dedicated kitchen dashboard.
- Order status tracking.
- Digital table reservations.
- Automated table availability checks.
- Reservation modification and cancellation.
- Menu availability management.
- Multiple payment options.
- Customer notifications.
- Management reports.

## 4. TO-BE Process 1 – Online Food Ordering and Kitchen Coordination

### 4.1 Process Objective

To enable customers to place food orders digitally while allowing restaurant staff to review orders, coordinate kitchen preparation, and manage order completion through a centralized platform.

### 4.2 Process Participants

| Participant | Responsibility |
|---|---|
| Customer | Browses menu and places an order. |
| DineEase System | Validates order information and records order status. |
| Cashier / Authorized Staff | Reviews and confirms incoming orders. |
| Kitchen Staff | Prepares confirmed orders and updates preparation status. |
| Restaurant Manager | Monitors order operations and handles exceptions. |
| Payment Gateway | Processes eligible online payment transactions. |

### 4.3 Proposed Process Description

1. Customer accesses the DineEase platform.
2. Customer browses the available restaurant menu.
3. Customer selects food items, quantities, and available customizations.
4. Customer selects an applicable ordering mode.
5. Customer proceeds through guest checkout and provides required details.
6. System validates the order and item availability.
7. Customer selects an available payment method.
8. System records the order with an initial Placed status.
9. Authorized restaurant staff reviews the incoming order.
10. Staff confirms or rejects the order.
11. Confirmed orders become visible on the kitchen dashboard.
12. Kitchen staff begins preparation and updates the status to Preparing.
13. After preparation, kitchen staff updates the status to Ready for Pickup.
14. Restaurant staff coordinates order handover.
15. The order is marked Completed.

### 4.4 TO-BE Process Flow

```mermaid
flowchart TD
    A([Start]) --> B[Customer opens DineEase]
    B --> C[Browse available menu]
    C --> D[Select items and customizations]
    D --> E[Select ordering mode]
    E --> F[Guest checkout]
    F --> G[Validate order and availability]
    G --> H{Valid order?}
    H -->|No| I[Display validation message]
    I --> C
    H -->|Yes| J[Select payment method]
    J --> K[Submit order]
    K --> L[Order status: Placed]
    L --> M[Staff reviews order]
    M --> N{Order accepted?}
    N -->|No| O[Reject order and notify customer]
    N -->|Yes| P[Confirm order]
    P --> Q[Send order to kitchen dashboard]
    Q --> R[Kitchen starts preparation]
    R --> S[Status: Preparing]
    S --> T[Food preparation completed]
    T --> U[Status: Ready for Pickup]
    U --> V[Order handed over]
    V --> W[Status: Completed]
    O --> X([End])
    W --> X
```

### 4.5 Proposed Process Inputs and Outputs

| Process Stage | Input | Output |
|---|---|---|
| Menu Browsing | Customer menu request | Available menu items |
| Order Creation | Selected items and quantities | Draft order |
| Checkout | Customer and ordering details | Checkout information |
| Validation | Order details and item availability | Validation result |
| Order Submission | Validated order | Placed order |
| Staff Confirmation | Incoming order | Confirmed or rejected order |
| Kitchen Processing | Confirmed order | Preparing status |
| Order Completion | Prepared food | Ready for Pickup |
| Handover | Completed preparation | Completed order |

### 4.6 Business Benefits

- Reduces dependence on phone-based order intake.
- Provides centralized order information.
- Improves communication between cashier and kitchen.
- Enables customers to monitor order progress.
- Reduces confusion caused by manually communicated order details.
- Improves management visibility into order activity.

---

## 5. TO-BE Process 2 – Digital Table Reservation Management

### 5.1 Process Objective

To enable customers to reserve tables online while providing restaurant employees with centralized reservation visibility and automated availability checking.

### 5.2 Process Participants

| Participant | Responsibility |
|---|---|
| Customer | Submits and manages reservation requests. |
| DineEase System | Checks table availability and maintains booking records. |
| Restaurant Manager | Monitors reservations and manages exceptions. |
| Front-Office Staff | Handles customer arrivals and reservation-related activities. |

### 5.3 Proposed Process Description

1. Customer opens the reservation section of DineEase.
2. Customer selects the reservation date.
3. Customer selects the preferred time.
4. Customer enters the party size.
5. System checks table availability.
6. System suggests available tables based on configured allocation rules.
7. Customer selects an available option.
8. Customer submits the reservation request.
9. System records the reservation.
10. Customer receives booking confirmation.
11. The reservation becomes visible on the staff dashboard.
12. Customer receives a reminder before the scheduled reservation.
13. On arrival, staff verifies the booking.
14. Staff allocates the table.
15. Reservation status is updated according to the restaurant's operational process.

### 5.4 TO-BE Process Flow

```mermaid
flowchart TD
    A([Start]) --> B[Customer opens reservation module]
    B --> C[Select date and time]
    C --> D[Enter party size]
    D --> E[System checks availability]
    E --> F{Available table?}
    F -->|No| G[Display alternative availability]
    G --> H{Customer selects alternative?}
    H -->|Yes| E
    H -->|No| I[End without booking]
    F -->|Yes| J[Display available table options]
    J --> K[Customer selects option]
    K --> L[Submit reservation]
    L --> M[System records booking]
    M --> N[Send confirmation]
    N --> O[Reservation appears on staff dashboard]
    O --> P[Send reminder]
    P --> Q[Customer arrives]
    Q --> R[Staff verifies reservation]
    R --> S[Allocate table]
    S --> T[Update reservation status]
    T --> U([End])
    I --> U
```

### 5.5 Reservation Business Rules

| Rule ID | Business Rule |
|---|---|
| BR-01 | Reservations shall have a default duration of 90 minutes. |
| BR-02 | Customers shall be able to modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-03 | A 15-minute grace period shall apply to customer arrival. |
| BR-04 | Authorized staff may mark a reservation as no-show after the grace period. |
| BR-05 | No advance payment shall be required for reservations. |
| BR-06 | Customers shall receive reservation confirmations and reminders. |
| BR-07 | The system shall check availability before accepting a reservation. |
| BR-08 | The system shall prevent conflicting confirmed reservations for the same table and overlapping time periods. |

### 5.6 Reservation Statuses

| Status | Description |
|---|---|
| Pending | Reservation request is being processed. |
| Confirmed | Reservation has been successfully recorded. |
| Seated | Customer has arrived and been assigned a table. |
| Cancelled | Reservation has been cancelled. |
| No-Show | Customer did not arrive within the permitted grace period. |
| Completed | Reservation visit has concluded. |

### 5.7 Business Benefits

- Centralized reservation information.
- Improved table availability visibility.
- Reduced manual booking verification.
- Better handling of reservation changes.
- Improved customer communication.
- Reduced possibility of double-booking.

---

## 6. TO-BE Process 3 – Payment Processing

### 6.1 Process Objective

To provide customers with convenient payment options and ensure that payment outcomes are recorded accurately.

### 6.2 Supported Payment Methods

| Payment Method | Description |
|---|---|
| UPI | Customers can pay using supported UPI applications. |
| Debit Card | Customers can use supported debit cards. |
| Credit Card | Customers can use supported credit cards. |
| Cash | Customers can pay at the restaurant. |

### 6.3 Proposed Process Description

1. Customer reaches the order checkout stage.
2. System displays available payment methods.
3. Customer selects a payment method.
4. For online payment, the system initiates the payment process through the configured payment gateway.
5. Payment outcome is received.
6. The system records the payment status.
7. For cash payment, the transaction is recorded according to the restaurant's cash collection process.
8. Authorized staff can view the payment information.
9. Payment-related exceptions are handled according to approved business rules.

### 6.4 TO-BE Payment Flow

```mermaid
flowchart TD
    A([Start]) --> B[Customer selects payment method]
    B --> C{Payment type}
    C -->|Online| D[Initiate payment]
    D --> E[Payment gateway processes transaction]
    E --> F{Payment successful?}
    F -->|Yes| G[Record successful payment]
    F -->|No| H[Record payment failure]
    H --> I[Display failure message]
    I --> J[Customer retries or exits]
    C -->|Cash| K[Select cash payment]
    K --> L[Record cash payment workflow]
    G --> M[Continue order workflow]
    L --> M
    M --> N([End])
```

### 6.5 Payment Exception Scenarios

| Scenario ID | Scenario | Expected System Behaviour |
|---|---|---|
| PAY-01 | Payment fails | Display failure message and record the outcome. |
| PAY-02 | Customer retries payment | Allow another payment attempt according to gateway rules. |
| PAY-03 | Order is rejected after payment | Trigger the approved refund or reversal process. |
| PAY-04 | Payment confirmation is delayed | Avoid treating an unconfirmed transaction as successful. |
| PAY-05 | Cash payment is selected | Record the cash payment according to the restaurant's process. |

*Payment capture timing, retry limits, and refund processing rules require final business confirmation.*

---

## 7. TO-BE Process 4 – Order Cancellation and Exception Handling

### 7.1 Process Objective

To establish a controlled process for handling customer cancellation requests and restaurant-side order exceptions.

### 7.2 Proposed Process Description

1. Customer opens the order details.
2. Customer submits a cancellation request.
3. System records the request.
4. If the order has already been accepted, authorized staff reviews the request.
5. Staff approves or rejects the cancellation.
6. System updates the order status.
7. Payment reversal or refund is initiated where applicable, according to the approved payment rules.
8. Customer receives the cancellation outcome.

### 7.3 TO-BE Cancellation Flow

```mermaid
flowchart TD
    A([Start]) --> B[Customer submits cancellation request]
    B --> C[System records request]
    C --> D{Order already accepted?}
    D -->|No| E[Process request under applicable order rules]
    D -->|Yes| F[Send request for staff review]
    F --> G{Staff approves?}
    G -->|Yes| H[Update cancellation status]
    G -->|No| I[Reject cancellation request]
    H --> J{Payment reversal required?}
    J -->|Yes| K[Initiate approved refund process]
    J -->|No| L[Notify customer]
    K --> L
    I --> L
    E --> L
    L --> M([End])
```

### 7.4 Expected Benefits

- Clear cancellation workflow.
- Better control over accepted orders.
- Consistent order status updates.
- Improved customer communication.
- Better payment exception traceability.

---

## 8. Role-Based System Responsibilities

| Role | Proposed Responsibilities |
|---|---|
| Administrator | Manage system users, roles, and configuration. |
| Restaurant Manager | Monitor operations, manage reservations, menu availability, and reports. |
| Cashier | Review orders, manage payment records, and handle customer-facing order activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse menu, place orders, make reservations, and view updates. |

## 9. AS-IS vs TO-BE Comparison

| Business Area | AS-IS Process | TO-BE Process |
|---|---|---|
| Order Intake | Walk-in and phone-based requests | Centralized online ordering and existing walk-in operations |
| Order Recording | Manual recording and communication | Digital order records |
| Kitchen Coordination | Employee-to-employee communication | Dedicated kitchen dashboard |
| Order Tracking | Limited centralized visibility | Defined digital order statuses |
| Reservations | Notebook and Excel | Centralized digital reservation module |
| Table Availability | Manual checking | System-based availability checking |
| Reservation Updates | Manual changes | Customer and staff reservation management |
| Menu Availability | Manual communication | Centralized availability controls |
| Reporting | Limited consolidated reporting | Digital operational reports |

## 10. Expected Business Outcomes

| Outcome ID | Expected Outcome | Measurement Approach |
|---|---|---|
| BO-01 | Increase online ordering activity. | Number and percentage of online orders. |
| BO-02 | Reduce manual order coordination. | Staff feedback and process time comparison. |
| BO-03 | Reduce reservation conflicts. | Number of conflicting reservation incidents. |
| BO-04 | Improve order visibility. | Percentage of orders with updated statuses. |
| BO-05 | Improve reservation visibility. | Percentage of reservations maintained digitally. |
| BO-06 | Improve management reporting. | Availability and completeness of operational reports. |

*Baseline values and numerical improvement targets will be established during business requirement validation.*

## 11. Dependencies and Pending Decisions

| ID | Dependency / Decision | Required Action |
|---|---|---|
| TBD-01 | Dine-in ordering approach | Confirm advance ordering, QR-code ordering, or both. |
| TBD-02 | Table capacity and allocation | Define table sizes and allocation logic. |
| TBD-03 | Reservation time slots | Confirm operating hours and booking intervals. |
| TBD-04 | Payment capture timing | Finalize when online payments are captured. |
| TBD-05 | Refund workflow | Define refund approval and processing rules. |
| TBD-06 | Notification channels | Confirm SMS, email, WhatsApp, or other supported channels. |
| TBD-07 | Order rejection rules | Define reasons and authorization for order rejection. |

## 12. Conclusion

The proposed TO-BE processes establish a more structured and centralized operating model for The Urban Tadka.

DineEase is expected to improve customer convenience, streamline restaurant operations, provide better order and reservation visibility, and support data-driven management decisions.

The future-state workflows will serve as the foundation for detailed functional requirements, system design, and solution development.

**End of Document**