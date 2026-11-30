# DineEase – AS-IS Business Process Analysis

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Type | AS-IS Business Process Analysis |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Version | 1.0 |
| Document Date | 3 October 2026 |
| Status | Current-State Analysis |

## 2. Purpose

The purpose of this document is to analyze and document the existing business processes followed by The Urban Tadka for food ordering and table reservations.

The analysis identifies the current activities, stakeholders, information flows, operational dependencies, and process inefficiencies.

These findings will serve as the baseline for designing improved TO-BE processes using the proposed DineEase platform.

## 3. Business Overview

The Urban Tadka operates a single restaurant outlet in Pune with approximately 20 tables.

The restaurant serves Indian, Chinese, and Continental cuisine.

Its current operations include:

- Dine-in orders.
- Takeaway orders.
- Phone-based ordering requests.
- Table reservations through phone calls and WhatsApp.
- Manual reservation records maintained using notebooks and Excel spreadsheets.
- Employee coordination for order processing and kitchen preparation.

The current processes depend heavily on manual communication and employee coordination.

## 4. AS-IS Process 1 – Food Ordering and Kitchen Coordination

### 4.1 Process Objective

To understand how food orders are currently received, recorded, communicated to the kitchen, prepared, and handed over to customers.

### 4.2 Process Participants

| Participant | Responsibility |
|---|---|
| Customer | Places a food order or visits the restaurant. |
| Cashier / Front-Office Staff | Receives order details and coordinates billing. |
| Kitchen Staff | Receives food preparation instructions and prepares items. |
| Restaurant Manager | Supervises operations and handles exceptions. |

### 4.3 Current Process Description

The current food ordering process is primarily dependent on walk-in interactions and phone-based communication.

The process generally follows these steps:

1. Customer visits the restaurant or contacts the restaurant by phone.
2. Front-office staff receives the order request.
3. Staff collects the required food item and quantity details.
4. Order details are communicated to the kitchen.
5. Kitchen staff reviews the requested items.
6. Kitchen staff prepares the food.
7. Staff coordinates order readiness with the front office.
8. Customer receives the completed order.
9. Payment is handled through the restaurant's existing payment process.

### 4.4 AS-IS Process Flow

```mermaid
flowchart TD
    A([Start]) --> B{Customer ordering channel}

    B --> C[Customer visits restaurant]
    B --> D[Customer calls restaurant]
    B --> E[Customer contacts restaurant through WhatsApp]

    C --> F[Staff receives order request]
    D --> F
    E --> F

    F --> G[Staff discusses order details with customer]
    G --> H[Staff checks menu and item availability]
    H --> I{Requested items available?}

    I -->|Yes| J[Staff records order manually]
    I -->|No| K[Staff informs customer about unavailable items]

    K --> L{Customer accepts alternative?}
    L -->|Yes| G
    L -->|No| M[Unavailable item removed or order cancelled]

    J --> N[Staff communicates order to kitchen]
    N --> O[Kitchen reviews order]
    O --> P[Kitchen prepares food]

    P --> Q[Staff coordinates order completion]
    M --> Q

    Q --> R[Order handed over to customer]
    R --> S[Payment handled at restaurant]
    S --> T([End])
```

*Note: This is a high-level representation of the current operating workflow. Detailed payment and order exception rules require further validation.*

### 4.5 Current Process Inputs and Outputs

| Process Stage | Input | Output |
|---|---|---|
| Order Reception | Customer order request | Order details received |
| Order Recording | Food items and quantities | Recorded order |
| Kitchen Communication | Recorded order details | Kitchen preparation request |
| Food Preparation | Preparation instructions | Prepared food |
| Order Handover | Completed order | Customer receives food |
| Payment | Bill amount and payment | Payment transaction record |

### 4.6 Identified Pain Points

| Pain Point ID | Current Challenge | Business Impact |
|---|---|---|
| PP-01 | Orders are received through different channels. | Order information may become fragmented. |
| PP-02 | Order details are communicated manually. | Possibility of communication errors. |
| PP-03 | Limited centralized order visibility. | Difficulties tracking order progress. |
| PP-04 | Manual coordination between cashier and kitchen. | Additional employee workload. |
| PP-05 | Unavailable items require manual communication. | Delays during order processing. |
| PP-06 | No unified digital order history. | Limited visibility into historical order information. |

### 4.7 Business Impact

The existing process can create operational delays, communication gaps, and additional employee workload.

The absence of a centralized order management mechanism also limits the restaurant's ability to monitor order progress efficiently.

## 5. AS-IS Process 2 – Table Reservation Management

### 5.1 Process Objective

To understand how customers currently request table reservations and how restaurant employees record, verify, and manage booking information.

### 5.2 Process Participants

| Participant | Responsibility |
|---|---|
| Customer | Requests a table reservation. |
| Front-Office Staff | Receives reservation requests and records booking details. |
| Restaurant Manager | Monitors reservations and manages table availability. |

### 5.3 Current Process Description

The restaurant currently accepts reservation requests through phone calls and WhatsApp.

Reservation information is recorded manually using notebooks and Excel spreadsheets.

The process generally follows these steps:

1. Customer contacts the restaurant to request a reservation.
2. Staff collects the customer's booking details.
3. Staff checks existing reservation records.
4. Staff coordinates with the manager when necessary to verify table availability.
5. Staff communicates the reservation outcome to the customer.
6. Confirmed reservation details are recorded manually.
7. Restaurant employees refer to reservation records during daily operations.
8. When the customer arrives, staff checks the booking details and coordinates table allocation.
9. If the customer does not arrive, staff handles the situation manually.

### 5.4 AS-IS Process Flow

<CodeBlock language="mermaid" editable>
flowchart TD
    A([Start]) --> B[Customer contacts restaurant]
    B --> C[Staff receives reservation request]
    C --> D[Collect date, time and party size]
    D --> E[Check notebook or Excel records]
    E --> F{Table appears available?}
    F -->|Yes| G[Confirm reservation with customer]
    F -->|No| H[Communicate unavailability]
    H --> I{Alternative time acceptable?}
    I -->|Yes| E
    I -->|No| J[Reservation request not confirmed]
    G --> K[Record reservation manually]
    K --> L[Customer arrives]
    L --> M[Staff verifies booking]
    M --> N[Coordinate table allocation]
    N --> O([End])
    J --> P([End])
</CodeBlock>

*Note: The current process does not have a centralized automated reservation availability mechanism.*

### 5.5 Current Process Inputs and Outputs

| Process Stage | Input | Output |
|---|---|---|
| Reservation Request | Customer enquiry | Reservation request |
| Information Collection | Date, time, party size | Booking details |
| Availability Verification | Existing reservation records | Availability decision |
| Confirmation | Availability decision | Customer confirmation |
| Record Maintenance | Confirmed booking details | Notebook / Excel entry |
| Customer Arrival | Booking reference or details | Reservation verification |
| Table Allocation | Confirmed reservation | Table assigned |

### 5.6 Identified Pain Points

| Pain Point ID | Current Challenge | Business Impact |
|---|---|---|
| PP-07 | Reservations are recorded manually. | Possibility of duplicate or inconsistent records. |
| PP-08 | Availability is checked using separate records. | Time-consuming booking verification. |
| PP-09 | Booking changes require manual updates. | Possibility of outdated information. |
| PP-10 | No centralized reservation calendar. | Limited visibility into upcoming bookings. |
| PP-11 | Staff must coordinate manually during customer arrival. | Additional operational effort. |
| PP-12 | No automated reservation reminders. | Greater dependence on manual customer communication. |

### 5.7 Business Impact

The existing reservation process depends on accurate manual recordkeeping and employee coordination.

This can increase the likelihood of booking conflicts, delayed confirmations, and difficulties maintaining consistent reservation information.

## 6. Cross-Process Analysis

The ordering and reservation processes operate as separate manual activities but depend on many of the same employees and restaurant resources.

| Analysis Area | Food Ordering | Table Reservations |
|---|---|---|
| Customer Interaction | Walk-in and phone | Phone and WhatsApp |
| Information Recording | Manual order details | Notebook and Excel |
| Main Responsible Staff | Cashier / Front Office | Front Office / Manager |
| Operational Dependency | Kitchen coordination | Table availability |
| Main Challenge | Order tracking | Reservation conflicts |
| Reporting | Limited centralized visibility | Limited centralized visibility |

## 7. Root Cause Analysis

The following table identifies potential root causes behind the observed operational challenges.

| Problem | Potential Root Cause | Resulting Impact |
|---|---|---|
| Missed ordering opportunities | Dependence on phone-based requests | Potential loss of orders |
| Order tracking difficulties | Lack of centralized order records | Limited operational visibility |
| Reservation conflicts | Manual availability verification | Booking inconsistencies |
| Employee coordination delays | Information shared through separate channels | Additional workload |
| Unavailable item confusion | Manual menu availability communication | Customer inconvenience |
| Limited business reporting | Operational information is not centrally consolidated | Reduced management visibility |

## 8. Improvement Opportunities

The analysis indicates several opportunities for improving existing restaurant operations.

| Improvement ID | Improvement Opportunity | Expected Benefit |
|---|---|---|
| IMP-01 | Introduce centralized online ordering. | More convenient customer ordering. |
| IMP-02 | Provide a centralized order management dashboard. | Better order visibility. |
| IMP-03 | Introduce a dedicated kitchen dashboard. | Improved kitchen coordination. |
| IMP-04 | Digitize table reservation management. | Better reservation tracking. |
| IMP-05 | Introduce automated table availability checks. | Reduced possibility of booking conflicts. |
| IMP-06 | Provide menu availability controls. | Better communication of unavailable items. |
| IMP-07 | Introduce operational reports. | Improved management decision-making. |
| IMP-08 | Introduce customer notifications. | Better customer communication. |

## 9. Business Analysis Conclusions

The current-state analysis identifies two major operational areas requiring improvement:

**1. Food Ordering and Kitchen Coordination**

The existing process relies on manual order intake and communication. A centralized ordering and kitchen management solution can improve order visibility and coordination.

**2. Table Reservation Management**

The existing reservation process depends on notebooks, Excel records, and manual availability checks. A centralized reservation system can improve booking management and reduce operational inconsistencies.

The findings provide the foundation for designing the future-state TO-BE processes.

## 10. Dependencies and Items Requiring Further Analysis

| ID | Item | Required Clarification |
|---|---|---|
| DEP-01 | Dine-in ordering | Decide between advance ordering, QR-code ordering, or both. |
| DEP-02 | Table allocation | Establish table capacities and party-size allocation rules. |
| DEP-03 | Order processing | Define detailed order acceptance and rejection rules. |
| DEP-04 | Payments | Define payment capture, failure, and refund handling. |
| DEP-05 | Notifications | Confirm customer communication channels. |
| DEP-06 | Operational reporting | Finalize management reporting requirements. |

## 11. Next Steps

1. Review the current-state process flows.
2. Validate identified pain points and root causes.
3. Define the future-state TO-BE processes.
4. Identify system capabilities required to address existing inefficiencies.
5. Map improvement opportunities to business requirements.
6. Prepare supporting process diagrams.

**End of Document**