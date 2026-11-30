# Power BI Data Model and DAX Measure Specification

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | Power BI Data Model and DAX Measure Specification |
| Document ID | DINE-DA-006 |
| Version | 1.0 |
| Document Date | 02 March 2027 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Prepared For | TechBridge Solutions |
| Client | The Urban Tadka, Pune |
| Proposed BI Platform | Microsoft Power BI |
| Document Status | Proposed – Pending Review |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to define the proposed analytical data model, table relationships, data granularity, and DAX measure specifications required to support the DineEase Power BI dashboards.

The document translates the data requirements and KPI definitions established in the previous deliverables into a structured analytical model that can be used by the BI development team.

It provides guidance on:

- Fact and dimension table design.
- Star schema architecture.
- Primary and foreign key relationships.
- Relationship cardinality and filter direction.
- Date and time dimensions.
- DAX measure specifications.
- KPI calculation logic.
- Data validation and reconciliation.
- Power BI model testing.

## 1.2 Background

The proposed DineEase platform will generate operational data across food ordering, reservations, payments, menu management, and kitchen operations.

For meaningful business reporting, this information must be organized into an analytical structure that supports consistent calculations and efficient reporting.

A well-designed Power BI data model will help management analyze business performance without relying on disconnected tables or inconsistent calculations.

## 1.3 Reference Documents

This document is based on the following project deliverables:

| Reference Document | Purpose |
|---|---|
| 01_Business_KPI_Framework_and_Metrics_Definition.md | Defines the 15 business KPIs |
| 02_Data_Dictionary_and_Data_Mapping.md | Defines operational entities and proposed analytical tables |
| 03_Data_Quality_Assessment_and_Governance_Plan.md | Defines data quality rules |
| 04_Business_Intelligence_Dashboard_Requirements.md | Defines dashboard and reporting requirements |
| 05_Power_BI_Dashboard_Wireframes_and_Visual_Design_Specification.md | Defines dashboard layouts and visual placement |

## 1.4 Scope

This document covers the proposed Power BI semantic model for:

1. Food orders.
2. Order items.
3. Payments.
4. Reservations.
5. Kitchen events.
6. Customer information.
7. Menu information.
8. Restaurant tables.
9. Staff information.
10. Date and time analysis.

The document also defines the proposed DAX calculations for KPI-001 through KPI-015.

## 1.5 Out of Scope

- Actual database development.
- Production ETL implementation.
- Live Power BI report development.
- Real payment gateway integration.
- Approval of final financial policies.
- Actual business performance measurement.
- Production deployment and licensing decisions.

---

# 2. Analytical Data Model Overview

## 2.1 Proposed Modeling Approach

The proposed analytical model will follow a **Star Schema** approach.

A star schema separates analytical data into:

- Fact tables: Store measurable business events and transactions.
- Dimension tables: Store descriptive information used to categorize and filter those events.

This structure improves reporting consistency, simplifies DAX calculations, and supports efficient filtering across dashboards.

## 2.2 Proposed Architecture

The analytical model will contain five primary fact tables and supporting dimension tables.

### Fact Tables

| Table Name | Purpose | Proposed Grain |
|---|---|---|
| FactOrders | Stores food order information | One row per order |
| FactOrderItems | Stores individual order line items | One row per order item |
| FactPayments | Stores payment transactions and attempts | One row per payment transaction or attempt |
| FactReservations | Stores reservation information | One row per reservation |
| FactKitchenEvents | Stores kitchen status events | One row per kitchen event |

### Dimension Tables

| Table Name | Purpose |
|---|---|
| DimDate | Calendar and reporting periods |
| DimTime | Time-based analysis |
| DimCustomer | Customer attributes |
| DimMenuItem | Menu item attributes |
| DimOrderingMode | Dine-in and takeaway categories |
| DimPaymentMethod | UPI, card and cash categories |
| DimOrderStatus | Order status descriptions |
| DimReservationStatus | Reservation status descriptions |
| DimTable | Restaurant table details |
| DimStaff | Staff and role information |

## 2.3 Proposed Star Schema

```mermaid
flowchart TB
    subgraph Dimensions
        D1[DimDate]
        D2[DimTime]
        D3[DimCustomer]
        D4[DimMenuItem]
        D5[DimOrderingMode]
        D6[DimPaymentMethod]
        D7[DimOrderStatus]
        D8[DimReservationStatus]
        D9[DimTable]
        D10[DimStaff]
    end

    subgraph Facts
        F1[FactOrders]
        F2[FactOrderItems]
        F3[FactPayments]
        F4[FactReservations]
        F5[FactKitchenEvents]
    end

    D1 --> F1
    D1 --> F2
    D1 --> F3
    D1 --> F4
    D1 --> F5

    D2 --> F1
    D2 --> F4

    D3 --> F1
    D3 --> F4

    D4 --> F2
    D5 --> F1
    D6 --> F3
    D7 --> F1
    D8 --> F4
    D9 --> F4
    D10 --> F1
    D10 --> F5
```

**Note:** This diagram represents a logical target architecture. Actual relationships must be validated against the final source database structure. Multiple date roles and other relationships may require inactive relationships or role-playing dimensions.

---

# 3. Fact Table Specifications

## 3.1 FactOrders

### Purpose

Stores one record for each food order submitted through the DineEase platform.

### Proposed Grain

One row per unique order.

| Column | Description | Data Type | Key / Role |
|---|---|---|---|
| OrderKey | Internal analytical order key | Integer | Primary Key |
| OrderID | Operational order reference | Text | Business Key |
| OrderDateKey | Order date key | Integer | Foreign Key |
| OrderTimeKey | Order time key | Integer | Foreign Key |
| CustomerKey | Customer analytical key | Integer | Foreign Key |
| OrderingModeKey | Ordering mode key | Integer | Foreign Key |
| OrderStatusKey | Order status key | Integer | Foreign Key |
| StaffKey | Responsible staff key, if applicable | Integer | Foreign Key |
| OrderSubtotal | Order subtotal | Decimal | Measure |
| DiscountAmount | Discount amount | Decimal | Measure |
| TaxAmount | Tax amount | Decimal | Measure |
| AdditionalCharges | Other approved charges | Decimal | Measure |
| OrderTotal | Recorded order total | Decimal | Measure |
| IsCancelled | Cancellation indicator | Boolean | Attribute |

### Business Rules

- OrderID must uniquely identify an operational order.
- Order amounts must follow approved financial definitions.
- Cancelled orders must remain identifiable.
- Historical order records must be retained according to the approved retention policy.
- Order status changes should be recorded separately in the status history source.

## 3.2 FactOrderItems

### Purpose

Stores the individual menu items included in each food order.

### Proposed Grain

One row per order line item.

| Column | Description | Data Type | Key / Role |
|---|---|---|---|
| OrderItemKey | Internal order item key | Integer | Primary Key |
| OrderID | Associated order reference | Text | Order Reference |
| MenuItemKey | Menu item key | Integer | Foreign Key |
| OrderDateKey | Order date key | Integer | Foreign Key |
| Quantity | Quantity ordered | Integer | Measure |
| UnitPrice | Unit price at order time | Decimal | Measure |
| LineDiscount | Line-level discount | Decimal | Measure |
| LineTotal | Recorded line amount | Decimal | Measure |

### Business Rules

- Each order item must reference a valid order.
- Each menu item must reference a valid menu dimension record.
- Quantity must be greater than zero.
- Historical unit prices must be retained for accurate historical reporting.
- Line totals must reconcile with the applicable order calculation rules.

## 3.3 FactPayments

### Purpose

Stores payment transactions associated with food orders.

### Proposed Grain

One row per payment attempt or transaction, depending on the final payment system design.

| Column | Description | Data Type | Key / Role |
|---|---|---|---|
| PaymentKey | Internal payment key | Integer | Primary Key |
| PaymentID | Payment reference | Text | Business Key |
| OrderID | Associated order reference | Text | Order Reference |
| PaymentDateKey | Payment date key | Integer | Foreign Key |
| PaymentTimeKey | Payment time key | Integer | Foreign Key |
| PaymentMethodKey | Payment method key | Integer | Foreign Key |
| PaymentAmount | Transaction amount | Decimal | Measure |
| PaymentStatus | Payment outcome | Text | Attribute |
| RefundAmount | Refund amount | Decimal | Measure |
| RefundDateKey | Refund date key, if available | Integer | Date Reference |

### Business Rules

- A payment must be associated with a valid order.
- Payment attempts must be distinguishable from successful collections.
- Refunds must be separately identifiable.
- Payment transaction references must be unique according to the source system's rules.
- Sensitive authentication and card information must not be loaded into the analytical model.

## 3.4 FactReservations

### Purpose

Stores reservation activity for the restaurant.

### Proposed Grain

One row per reservation.

| Column | Description | Data Type | Key / Role |
|---|---|---|---|
| ReservationKey | Internal reservation key | Integer | Primary Key |
| ReservationID | Reservation reference | Text | Business Key |
| ReservationDateKey | Reservation date key | Integer | Foreign Key |
| ReservationTimeKey | Reservation time key | Integer | Foreign Key |
| CustomerKey | Customer key, if identified | Integer | Foreign Key |
| TableKey | Assigned table key | Integer | Foreign Key |
| ReservationStatusKey | Reservation status key | Integer | Foreign Key |
| PartySize | Number of guests | Integer | Measure |
| ReservationDurationMinutes | Planned reservation duration | Integer | Measure |
| CheckInTimestamp | Actual check-in time | DateTime | Attribute |
| NoShowFlag | No-show indicator | Boolean | Attribute |

### Business Rules

- Every reservation must have a unique reservation reference.
- Party size must be greater than zero.
- Reservation duration must follow the approved business rule.
- Cancelled and no-show reservations must remain distinguishable.
- Table assignment must follow the approved allocation rules.
- Reservation conflict logic must be validated before KPI calculation.

## 3.5 FactKitchenEvents

### Purpose

Stores kitchen-related status changes and processing events.

### Proposed Grain

One row per recorded kitchen event.

| Column | Description | Data Type | Key / Role |
|---|---|---|---|
| KitchenEventKey | Internal event key | Integer | Primary Key |
| OrderID | Associated order reference | Text | Order Reference |
| EventDateKey | Event date key | Integer | Foreign Key |
| EventTimeKey | Event time key | Integer | Foreign Key |
| StaffKey | Responsible staff key, if available | Integer | Foreign Key |
| KitchenStatus | Recorded kitchen status | Text | Attribute |
| EventTimestamp | Event timestamp | DateTime | Attribute |

### Business Rules

- Every kitchen event must reference a valid order.
- Event timestamps must be recorded consistently.
- Duplicate event records must be investigated.
- Status progression must follow approved order workflow rules.
- Preparation duration must be calculated using the approved start and end events.

---

# 4. Dimension Table Specifications

## 4.1 DimDate

### Purpose

Provides calendar-based reporting and supports date filtering, grouping, and period comparisons.

| Column | Description |
|---|---|
| DateKey | Integer date key in YYYYMMDD format |
| Date | Actual calendar date |
| Day | Day number |
| DayName | Day name |
| WeekNumber | Week number |
| MonthNumber | Month number |
| MonthName | Month name |
| Quarter | Calendar quarter |
| Year | Calendar year |
| IsWeekend | Weekend indicator |

## 4.2 DimTime

### Purpose

Supports analysis by hour and time of day.

| Column | Description |
|---|---|
| TimeKey | Integer time key |
| Time | Time value |
| Hour | Hour number |
| Minute | Minute number |
| TimePeriod | Approved time-of-day category |

Time-period categories such as Morning, Afternoon and Evening must be finalized with business stakeholders.

## 4.3 DimCustomer

| Column | Description |
|---|---|
| CustomerKey | Analytical customer key |
| CustomerID | Operational customer identifier |
| CustomerType | Guest or registered customer |
| RegistrationDate | Registration date |
| CustomerStatus | Customer status |

Only attributes required for approved reporting should be included. Personal contact information should be excluded unless a documented business need and access approval exist.

## 4.4 DimMenuItem

| Column | Description |
|---|---|
| MenuItemKey | Analytical menu item key |
| MenuItemID | Operational menu item identifier |
| MenuItemName | Menu item name |
| Category | Menu category |
| Cuisine | Cuisine type |
| CurrentPrice | Current menu price |
| AvailabilityStatus | Current availability |

Historical transaction prices should be obtained from FactOrderItems rather than replaced with the current menu price.

## 4.5 DimOrderingMode

| Column | Description |
|---|---|
| OrderingModeKey | Primary key |
| OrderingModeCode | Standardized mode code |
| OrderingModeName | Dine-in or Takeaway |
| Description | Mode description |

The final dine-in ordering method remains subject to business clarification.

## 4.6 DimPaymentMethod

| Column | Description |
|---|---|
| PaymentMethodKey | Primary key |
| PaymentMethodCode | Standardized method code |
| PaymentMethodName | UPI, Debit Card, Credit Card or Cash |
| Description | Payment method description |

## 4.7 DimOrderStatus

| Column | Description |
|---|---|
| OrderStatusKey | Primary key |
| OrderStatusCode | Status code |
| OrderStatusName | Status name |
| IsTerminalStatus | Terminal status indicator |
| IsCancelledStatus | Cancellation indicator |

Proposed status categories include Placed, Confirmed, Preparing, Ready for Pickup and Completed. Additional statuses, including cancellation or rejection, must be mapped according to the approved workflow.

## 4.8 DimReservationStatus

| Column | Description |
|---|---|
| ReservationStatusKey | Primary key |
| ReservationStatusCode | Status code |
| ReservationStatusName | Status description |
| IsTerminalStatus | Terminal status indicator |

Proposed categories include Confirmed, Cancelled, Checked In, No-Show and Completed.

## 4.9 DimTable

| Column | Description |
|---|---|
| TableKey | Analytical table key |
| TableID | Operational table identifier |
| TableNumber | Restaurant table number |
| SeatingCapacity | Approved table capacity |
| TableStatus | Current table status |

Table capacities and table availability rules must be confirmed before utilization reporting.

## 4.10 DimStaff

| Column | Description |
|---|---|
| StaffKey | Analytical staff key |
| StaffID | Operational staff identifier |
| StaffRole | Staff role |
| StaffStatus | Employment or account status |

Staff-level performance reporting must follow approved access and employee data policies.

---

# 5. Relationship Design

## 5.1 Proposed Relationship Structure

| One-Side Table | Many-Side Table | Relationship | Filter Direction |
|---|---|---|---|
| DimDate | FactOrders | One-to-Many | Single |
| DimDate | FactOrderItems | One-to-Many | Single |
| DimDate | FactPayments | One-to-Many | Single |
| DimDate | FactReservations | One-to-Many | Single |
| DimDate | FactKitchenEvents | One-to-Many | Single |
| DimTime | FactOrders | One-to-Many | Single |
| DimTime | FactReservations | One-to-Many | Single |
| DimCustomer | FactOrders | One-to-Many | Single |
| DimCustomer | FactReservations | One-to-Many | Single |
| DimMenuItem | FactOrderItems | One-to-Many | Single |
| DimOrderingMode | FactOrders | One-to-Many | Single |
| DimOrderStatus | FactOrders | One-to-Many | Single |
| DimPaymentMethod | FactPayments | One-to-Many | Single |
| DimReservationStatus | FactReservations | One-to-Many | Single |
| DimTable | FactReservations | One-to-Many | Single |
| DimStaff | FactOrders | One-to-Many | Single |
| DimStaff | FactKitchenEvents | One-to-Many | Single |

These relationships are proposed and depend on the final source data structure.

## 5.2 Relationship Cardinality

The preferred relationship between a dimension and a fact table is:

**One-to-Many (1:*)**

Example:

- One menu item can appear in many order item records.
- One customer can place many orders.
- One date can have many orders.
- One payment method can be associated with many payment transactions.

The dimension key must be unique on the one side of the relationship.

## 5.3 Filter Direction

Single-direction filtering from dimension to fact is the preferred default.

Example:

`DimMenuItem → FactOrderItems`

When a user selects a menu category, the filter should flow from the dimension into the relevant fact table.

Bidirectional filtering should only be introduced when there is a clearly documented requirement and its impact on model behavior has been assessed.

## 5.4 Avoiding Many-to-Many Relationships

Many-to-many relationships should not be introduced without a defined business requirement.

Potential risks include:

- Ambiguous filter paths.
- Incorrect totals.
- Duplicate counting.
- Unexpected DAX results.
- Difficult troubleshooting.

Where a genuine many-to-many business relationship exists, an appropriate bridge table should be designed.

## 5.5 Avoiding Direct Fact-to-Fact Joins

Fact tables should not normally be joined directly.

For example, FactOrders and FactPayments should not be connected through a direct many-to-many relationship simply because they contain OrderID.

Instead:

- FactOrders should have one row per order.
- FactPayments should have one row per payment attempt or transaction.
- Shared dimensions and carefully designed measures should be used for analysis.

This prevents duplicate order amounts when an order has multiple payment attempts.

---

# 6. Date and Time Modeling

## 6.1 Date Table Requirement

A dedicated DimDate table is required for consistent date-based reporting.

The table should:

- Contain continuous calendar dates.
- Include all dates required for historical and planned reporting.
- Include year, quarter, month and day attributes.
- Be marked as a date table in Power BI.
- Support date slicers and time intelligence.

### Proposed DAX Date Table

```dax
DimDate =
ADDCOLUMNS(
    CALENDAR(
        DATE(2026, 1, 1),
        DATE(2030, 12, 31)
    ),
    "DateKey", YEAR([Date]) * 10000
                + MONTH([Date]) * 100
                + DAY([Date]),
    "Year", YEAR([Date]),
    "MonthNumber", MONTH([Date]),
    "MonthName", FORMAT([Date], "MMMM"),
    "Quarter", "Q" & FORMAT([Date], "Q"),
    "Day", DAY([Date]),
    "DayName", FORMAT([Date], "DDDD"),
    "WeekNumber", WEEKNUM([Date], 2),
    "IsWeekend", WEEKDAY([Date], 2) > 5
)
```

**Implementation Note:** The calendar range is illustrative. The production date range should be based on actual historical records and the approved reporting horizon. The month name must be sorted by MonthNumber in Power BI.

## 6.2 Multiple Date Roles

Different fact tables may contain several relevant dates.

Examples:

- Order Date.
- Payment Date.
- Reservation Date.
- Kitchen Event Date.
- Refund Date.

Where a fact table contains multiple date fields, the BI team should determine whether to use:

1. One active date relationship and additional inactive relationships.
2. Separate role-playing date dimensions, such as DimOrderDate and DimPaymentDate.

The choice must be consistent with the intended report interactions.

## 6.3 Timezone Handling

The operational system should use a consistent business timezone.

Proposed timezone:

**Asia/Kolkata (IST)**

Timestamps should be standardized before analytical calculations. Date keys should be derived using the approved business timezone to prevent records from appearing on incorrect reporting dates.

---

# 7. DAX Measure Development Standards

## 7.1 Calculated Columns vs Measures

| Feature | Calculated Column | Measure |
|---|---|---|
| Calculation Timing | Evaluated during data refresh | Evaluated when the visual or query runs |
| Storage | Stored in the model | Result calculated dynamically |
| Filter Context | Row context during calculation | Responds to filter context |
| Typical Usage | Categories, flags and row-level attributes | KPIs, totals, averages and ratios |
| Example | Year extracted from a date | Total Orders |

### Recommended Approach

Use calculated columns for stable row-level attributes.

Use measures for business KPIs and calculations that must respond dynamically to report filters.

## 7.2 DAX Naming Convention

Proposed naming convention:

| Measure Category | Prefix |
|---|---|
| Basic Measures | m_ |
| KPI Measures | KPI_ |
| Time Intelligence | TI_ |
| Validation Measures | VAL_ |

Examples:

- `m_Total_Orders`
- `KPI_Average_Order_Value`
- `TI_Previous_Month_Sales`
- `VAL_Order_Reconciliation`

## 7.3 Formatting Standards

| Measure Type | Format |
|---|---|
| Order Count | Whole Number |
| Revenue | Indian Rupee (₹) |
| Average Order Value | Indian Rupee (₹) |
| Percentage KPIs | Percentage |
| Preparation Time | Minutes |
| Confirmation Time | Minutes |
| Reservation Duration | Minutes |

Formatting should be applied through Power BI measure properties rather than repeatedly converting numerical values into text.

---

# 8. DAX Measure Specifications

The following measures are proposed starting points for implementation.

They assume the table and column names described in this document. The BI team must adjust them to match the final implemented schema and approved business definitions.

## 8.1 KPI-001 – Total Orders

**Business Purpose:** Measures the number of eligible food orders during the selected period.

**Proposed DAX:**

```dax
m_Total_Orders =
DISTINCTCOUNT(FactOrders[OrderID])
```

**Business Clarification:**

The final measure must define whether cancelled, rejected, test, duplicate, or incomplete orders are included.

## 8.2 KPI-002 – Online Order Percentage

**Business Purpose:** Measures the percentage of eligible orders received through the online ordering channel.

**Proposed DAX:**

```dax
m_Online_Orders =
CALCULATE(
    [m_Total_Orders],
    FactOrders[OrderChannel] = "Online"
)
```

```dax
KPI_Online_Order_Percentage =
DIVIDE(
    [m_Online_Orders],
    [m_Total_Orders],
    0
)
```

**Business Clarification:**

The proposed model needs an OrderChannel attribute that distinguishes online orders from other channels. Ordering mode (dine-in or takeaway) is a separate concept and should not be used as a substitute for order channel.

## 8.3 KPI-003 – Average Order Value

**Business Purpose:** Measures the average value of eligible food orders.

**Proposed DAX:**

```dax
m_Total_Order_Value =
SUM(FactOrders[OrderTotal])
```

```dax
KPI_Average_Order_Value =
DIVIDE(
    [m_Total_Order_Value],
    [m_Total_Orders],
    0
)
```

**Business Clarification:**

The numerator and denominator must use consistent eligibility rules. The treatment of cancelled orders, refunds, taxes, discounts and additional charges must be approved.

## 8.4 KPI-004 – Average Order Confirmation Time

**Business Purpose:** Measures the average time between order submission and staff confirmation.

**Proposed DAX:**

```dax
KPI_Average_Confirmation_Time_Minutes =
AVERAGEX(
    FILTER(
        FactOrders,
        NOT ISBLANK(FactOrders[ConfirmedTimestamp])
        && NOT ISBLANK(FactOrders[OrderTimestamp])
    ),
    DATEDIFF(
        FactOrders[OrderTimestamp],
        FactOrders[ConfirmedTimestamp],
        SECOND
    ) / 60.0
)
```

**Business Clarification:**

The calculation requires reliable order submission and confirmation timestamps. The treatment of rejected, cancelled and unconfirmed orders must be defined.

## 8.5 KPI-005 – Order Cancellation Rate

**Business Purpose:** Measures the percentage of eligible orders that are cancelled.

**Proposed DAX:**

```dax
m_Cancelled_Orders =
CALCULATE(
    [m_Total_Orders],
    FactOrders[IsCancelled] = TRUE()
)
```

```dax
KPI_Order_Cancellation_Rate =
DIVIDE(
    [m_Cancelled_Orders],
    [m_Total_Orders],
    0
)
```

**Business Clarification:**

The business must confirm whether staff-rejected orders, customer-requested cancellations and payment-related failures are included in the cancellation numerator.

## 8.6 KPI-006 – Reservation Conflict Rate

**Business Purpose:** Measures the percentage of reservations affected by a confirmed table or time-slot conflict.

**Proposed DAX:**

```dax
m_Conflicted_Reservations =
CALCULATE(
    DISTINCTCOUNT(FactReservations[ReservationID]),
    FactReservations[ConflictFlag] = TRUE()
)
```

```dax
m_Total_Reservations =
DISTINCTCOUNT(FactReservations[ReservationID])
```

```dax
KPI_Reservation_Conflict_Rate =
DIVIDE(
    [m_Conflicted_Reservations],
    [m_Total_Reservations],
    0
)
```

**Business Clarification:**

The proposed ConflictFlag requires a validated conflict-detection rule. The business must define whether a conflict includes overlapping reservations, invalid table allocation, or other reservation issues.

## 8.7 KPI-007 – Reservation No-Show Rate

**Business Purpose:** Measures the percentage of eligible reservations that result in a no-show.

**Proposed DAX:**

```dax
m_No_Show_Reservations =
CALCULATE(
    [m_Total_Reservations],
    FactReservations[NoShowFlag] = TRUE()
)
```

```dax
KPI_Reservation_No_Show_Rate =
DIVIDE(
    [m_No_Show_Reservations],
    [m_Total_Reservations],
    0
)
```

**Business Clarification:**

The denominator must include only eligible reservation records. Cancelled reservations and reservations not yet due for attendance should not automatically be treated as eligible.

## 8.8 KPI-008 – Reservation Utilization Rate

**Business Purpose:** Measures the proportion of available table capacity used for reservations.

**Proposed Calculation:**

\[
\text{Reservation Utilization Rate} =
\frac{\text{Reserved Table-Minutes}}
{\text{Available Table-Minutes}} \times 100
\]

**Proposed DAX Structure:**

```dax
m_Reserved_Table_Minutes =
SUM(FactReservations[ReservedTableMinutes])
```

```dax
m_Available_Table_Minutes =
SUM(FactReservations[AvailableTableMinutes])
```

```dax
KPI_Reservation_Utilization_Rate =
DIVIDE(
    [m_Reserved_Table_Minutes],
    [m_Available_Table_Minutes],
    0
)
```

**Business Clarification:**

The numerator and denominator must be sourced from a validated table-availability model. The calculation should avoid overlapping reservations being counted as additional available capacity.

This KPI measures reserved capacity, not necessarily actual physical occupancy.

## 8.9 KPI-009 – Average Food Preparation Time

**Business Purpose:** Measures the average time between kitchen preparation start and order readiness.

**Proposed DAX:**

```dax
KPI_Average_Preparation_Time_Minutes =
AVERAGEX(
    FILTER(
        FactOrders,
        NOT ISBLANK(FactOrders[PreparationStartTimestamp])
        && NOT ISBLANK(FactOrders[ReadyTimestamp])
    ),
    DATEDIFF(
        FactOrders[PreparationStartTimestamp],
        FactOrders[ReadyTimestamp],
        SECOND
    ) / 60.0
)
```

**Business Clarification:**

The proposed timestamps must be sourced from validated kitchen events. The business must confirm whether preparation time is measured at order level or individual item level.

## 8.10 KPI-010 – On-Time Order Readiness Rate

**Business Purpose:** Measures the percentage of eligible orders ready within the approved target time.

**Proposed DAX Structure:**

```dax
m_Eligible_Readiness_Orders =
CALCULATE(
    [m_Total_Orders],
    FactOrders[IsReadinessEligible] = TRUE()
)
```

```dax
m_On_Time_Ready_Orders =
CALCULATE(
    [m_Eligible_Readiness_Orders],
    FactOrders[IsOnTimeReady] = TRUE()
)
```

```dax
KPI_On_Time_Readiness_Rate =
DIVIDE(
    [m_On_Time_Ready_Orders],
    [m_Eligible_Readiness_Orders],
    0
)
```

**Business Clarification:**

The fields `IsReadinessEligible` and `IsOnTimeReady` represent proposed analytical flags. Their calculation depends on an approved expected readiness target and rules for cancelled, rejected and unconfirmed orders.

## 8.11 KPI-011 – Customer Satisfaction Score

**Business Purpose:** Measures customer satisfaction based on recorded customer feedback.

**Proposed DAX Structure:**

```dax
m_Total_Feedback_Rating =
SUM(FactCustomerFeedback[Rating])
```

```dax
m_Feedback_Response_Count =
COUNT(FactCustomerFeedback[FeedbackID])
```

```dax
KPI_Customer_Satisfaction_Score =
DIVIDE(
    [m_Total_Feedback_Rating],
    [m_Feedback_Response_Count],
    0
)
```

**Business Clarification:**

This measure requires a customer feedback source, an approved rating scale, and defined eligibility rules. The proposed FactCustomerFeedback table is a future analytical extension and is not yet part of the confirmed core data model.

## 8.12 KPI-012 – Customer Order Completion Rate

**Business Purpose:** Measures the percentage of eligible orders successfully completed.

**Proposed DAX:**

```dax
m_Completed_Orders =
CALCULATE(
    [m_Total_Orders],
    FactOrders[OrderStatus] = "Completed"
)
```

```dax
KPI_Customer_Order_Completion_Rate =
DIVIDE(
    [m_Completed_Orders],
    [m_Total_Orders],
    0
)
```

**Business Clarification:**

The eligible order population must be approved. The final calculation should distinguish completed orders from orders that are cancelled, rejected, still in progress, or otherwise excluded.

## 8.13 KPI-013 – Total Sales Revenue

**Business Purpose:** Measures sales revenue according to the approved business and financial definition.

**Proposed DAX Structure:**

```dax
KPI_Total_Sales_Revenue =
SUM(FactOrders[ApprovedRevenueAmount])
```

**Business Clarification:**

`ApprovedRevenueAmount` is a proposed analytical field, not an established source column.

Before implementation, management must confirm:

- Whether revenue is gross or net.
- Whether taxes are included.
- How discounts are treated.
- How cancellations are treated.
- How refunds are accounted for.
- Whether unpaid orders are included.
- How partial payments are handled.

Payment collections and order revenue must be treated as distinct business measures unless an approved reconciliation definition establishes otherwise.

## 8.14 KPI-014 – Payment Success Rate

**Business Purpose:** Measures the proportion of eligible payment attempts that are successful.

**Proposed DAX:**

```dax
m_Total_Payment_Attempts =
DISTINCTCOUNT(FactPayments[PaymentID])
```

```dax
m_Successful_Payment_Attempts =
CALCULATE(
    [m_Total_Payment_Attempts],
    FactPayments[PaymentStatus] = "Successful"
)
```

```dax
KPI_Payment_Success_Rate =
DIVIDE(
    [m_Successful_Payment_Attempts],
    [m_Total_Payment_Attempts],
    0
)
```

**Business Clarification:**

The payment system must provide unique identifiers for each payment attempt. If PaymentID identifies a completed transaction rather than an attempt, a separate attempt identifier may be required.

Cash payments may require separate treatment from digital payment attempts.

## 8.15 KPI-015 – Daily Order Trend

**Business Purpose:** Displays the number of eligible orders over time.

**Proposed DAX:**

```dax
KPI_Daily_Order_Trend =
[m_Total_Orders]
```

This measure should be placed in a line chart with DimDate[Date] on the X-axis.

**Expected Output:**

- Daily order count.
- Trend over the selected period.
- Optional comparison with a previous period.

The measure must respond to the selected date range and applicable report filters.

---

# 9. Additional Supporting Measures

The following measures may support the dashboards and management analysis.

## 9.1 Total Order Items

```dax
m_Total_Order_Items =
SUM(FactOrderItems[Quantity])
```

## 9.2 Total Successful Payment Amount

```dax
m_Successful_Payment_Amount =
CALCULATE(
    SUM(FactPayments[PaymentAmount]),
    FactPayments[PaymentStatus] = "Successful"
)
```

This measures successful payment transaction amounts, not necessarily recognized sales revenue.

## 9.3 Total Refund Amount

```dax
m_Total_Refund_Amount =
SUM(FactPayments[RefundAmount])
```

## 9.4 Previous Month Orders

```dax
TI_Previous_Month_Orders =
CALCULATE(
    [m_Total_Orders],
    DATEADD(
        DimDate[Date],
        -1,
        MONTH
    )
)
```

## 9.5 Order Growth Percentage

```dax
KPI_Order_Growth_Percentage =
DIVIDE(
    [m_Total_Orders] - [TI_Previous_Month_Orders],
    [TI_Previous_Month_Orders],
    0
)
```

**Implementation Note:** Time-intelligence measures require a properly configured date table and an appropriate date filter context.

---

# 10. Filter Context and DAX Behavior

## 10.1 Understanding Filter Context

Filter context determines which rows are considered when a DAX measure is evaluated.

For example:

If the user selects February 2027 in the date slicer, the Total Orders measure should return the eligible order count for February 2027.

If the user also selects Takeaway, the same measure should return the eligible takeaway order count for that period.

## 10.2 Example

Assume the following illustrative data:

| Order ID | Date | Ordering Mode | Order Amount |
|---|---|---|---:|
| ORD-001 | 01-Feb-2027 | Takeaway | ₹600 |
| ORD-002 | 01-Feb-2027 | Dine-in | ₹450 |
| ORD-003 | 02-Feb-2027 | Takeaway | ₹850 |
| ORD-004 | 02-Feb-2027 | Dine-in | ₹500 |

If the user filters Ordering Mode to Takeaway:

- Total Orders = 2
- Total Order Value = ₹1,450
- Average Order Value = ₹725

**Illustrative Data Note:** These values demonstrate filter behavior only. They are not actual restaurant results.

## 10.3 CALCULATE Function

`CALCULATE` evaluates an expression under a modified filter context.

Example:

```dax
m_Takeaway_Orders =
CALCULATE(
    [m_Total_Orders],
    DimOrderingMode[OrderingModeName] = "Takeaway"
)
```

This measure calculates the order count for takeaway orders while retaining other applicable report filters.

## 10.4 DIVIDE Function

`DIVIDE` is preferred over the standard division operator when calculating ratios because it allows an alternate result when the denominator is zero or blank.

Example:

```dax
KPI_Cancellation_Rate =
DIVIDE(
    [m_Cancelled_Orders],
    [m_Total_Orders],
    0
)
```

The alternate result must be selected according to the business reporting requirement. A displayed zero should not be interpreted as evidence that data is complete or that no activity occurred.

---

# 11. Data Validation and Reconciliation

## 11.1 Fact Table Validation

| Validation ID | Validation Rule | Expected Result |
|---|---|---|
| VAL-001 | OrderID uniqueness in FactOrders | No duplicate order records |
| VAL-002 | OrderItem references valid orders | All order items link to valid orders |
| VAL-003 | MenuItemKey references valid menu items | No invalid menu references |
| VAL-004 | Payment references valid orders | No orphan payment records |
| VAL-005 | ReservationID uniqueness | No duplicate reservation records |
| VAL-006 | Kitchen event references valid orders | No orphan kitchen events |
| VAL-007 | Fact table date keys link to DimDate | All date keys valid |
| VAL-008 | Quantity greater than zero | No invalid order item quantities |
| VAL-009 | Monetary values valid | No unexpected negative or invalid values |
| VAL-010 | Event timestamps valid | No impossible event sequence |

## 11.2 KPI Reconciliation

| KPI ID | Validation Approach |
|---|---|
| KPI-001 | Compare Power BI order count with eligible source order records |
| KPI-002 | Compare online orders with total eligible orders |
| KPI-003 | Independently calculate average order value |
| KPI-004 | Compare timestamp differences with the DAX measure |
| KPI-005 | Compare cancelled orders with eligible orders |
| KPI-006 | Validate flagged conflicts against approved conflict rules |
| KPI-007 | Compare no-show records with eligible reservations |
| KPI-008 | Independently validate reserved and available table-minutes |
| KPI-009 | Compare preparation durations with kitchen event timestamps |
| KPI-010 | Validate readiness flags against approved time targets |
| KPI-011 | Compare average rating with eligible feedback records |
| KPI-012 | Compare completed orders with eligible order records |
| KPI-013 | Reconcile revenue against approved financial calculations |
| KPI-014 | Compare successful attempts with eligible payment attempts |
| KPI-015 | Compare daily chart values with eligible daily order counts |

## 11.3 Reconciliation Principles

- Use the same date range in source and Power BI comparisons.
- Apply identical eligibility rules.
- Validate the underlying record population.
- Check duplicate records and missing keys.
- Investigate differences before accepting KPI values.
- Document approved exclusions and adjustments.
- Retain reconciliation evidence.

---

# 12. Power BI Model Performance and Optimization

## 12.1 Model Optimization Requirements

The BI development team should:

1. Use a star schema wherever practical.
2. Remove unnecessary columns.
3. Use appropriate data types.
4. Prefer integer surrogate keys for relationships.
5. Avoid unnecessary calculated columns.
6. Optimize DAX measures.
7. Avoid unnecessary bidirectional relationships.
8. Reduce high-cardinality columns where appropriate.
9. Use aggregations when justified by data volume.
10. Validate refresh and report performance.

## 12.2 Storage Mode Considerations

| Storage Mode | Description | Proposed Use |
|---|---|---|
| Import | Data is loaded into the Power BI model | Preferred initial approach, subject to data volume and refresh needs |
| DirectQuery | Queries are sent to the underlying data source | Consider if freshness or source constraints require it |
| Composite | Combines Import and DirectQuery | Consider only when justified by architecture |

The final storage mode must be selected after evaluating data volume, freshness requirements, infrastructure, and licensing.

## 12.3 Refresh Requirements

- Configure refresh schedules according to approved business requirements.
- Monitor refresh failures.
- Display the last successful refresh timestamp.
- Validate refreshed records.
- Ensure date and timezone consistency.
- Use a gateway if required by the selected architecture and data source location.

Incremental refresh may be considered when historical data volume makes full refresh inefficient.

---

# 13. Security and Data Governance

## 13.1 Access Requirements

| User Role | Proposed Access |
|---|---|
| Restaurant Owner | Executive and financial dashboards |
| Restaurant Manager | Operational, reservation and sales dashboards |
| Cashier | Approved order and payment information |
| Kitchen Staff | Relevant kitchen and order status information |
| Business Analyst | Approved analytical reporting access |
| BI Developer | Development and maintenance access according to environment permissions |

Final permissions must be approved through the project's role-permission matrix.

## 13.2 Row-Level Security

Row-Level Security (RLS) may be used if users must see different subsets of data.

For example:

- Restricting access to particular operational records.
- Limiting reporting to authorized business areas.
- Separating access between development and business users.

The initial project scope covers one restaurant outlet, so outlet-based RLS may not be necessary initially. It may become relevant if the solution expands to multiple outlets.

## 13.3 Sensitive Data Protection

- Do not load card numbers, PINs, CVVs or authentication credentials.
- Restrict customer personal information.
- Restrict staff-level data.
- Control export permissions.
- Apply approved retention policies.
- Review workspace access periodically.

---

# 14. DAX and Data Model Testing Requirements

## 14.1 Model Testing Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| DM-TS-001 | Validate DimDate relationships | All valid fact date keys are linked |
| DM-TS-002 | Validate DimMenuItem relationship | Menu filtering works correctly |
| DM-TS-003 | Validate order count | Order count matches the eligible source records |
| DM-TS-004 | Validate average order value | Measure matches independent calculation |
| DM-TS-005 | Apply date slicer | Measures respond to the selected period |
| DM-TS-006 | Apply ordering mode filter | Relevant order measures are filtered |
| DM-TS-007 | Validate payment relationship | Payment records are not duplicated |
| DM-TS-008 | Validate reservation count | Reservation totals reconcile |
| DM-TS-009 | Validate preparation time | Duration calculation matches event timestamps |
| DM-TS-010 | Validate payment success rate | Success ratio follows approved attempt rules |
| DM-TS-011 | Validate date comparison | Previous-period calculations return correct results |
| DM-TS-012 | Validate zero denominator | Ratio measure handles zero or blank denominator |
| DM-TS-013 | Validate RLS | Unauthorized data is not visible |
| DM-TS-014 | Validate model refresh | Data refresh completes and timestamp updates |
| DM-TS-015 | Validate order-item totals | Order-level and item-level values reconcile under approved rules |

## 14.2 DAX Validation Checklist

- [ ] All KPI measures are documented.
- [ ] Measure names follow the naming convention.
- [ ] Data types and formats are correct.
- [ ] Division-by-zero scenarios are handled.
- [ ] Measures respond to expected filters.
- [ ] Measures do not double-count records.
- [ ] Date-based calculations are validated.
- [ ] Financial calculations are reconciled.
- [ ] Conditional KPIs are not presented as finalized.
- [ ] Security behavior is tested.

---

# 15. Assumptions and Dependencies

## 15.1 Assumptions

| Assumption ID | Assumption | Impact |
|---|---|---|
| ASM-DM-001 | A relational operational data source will be available | Supports fact and dimension development |
| ASM-DM-002 | Unique operational identifiers will be maintained | Supports relationship integrity |
| ASM-DM-003 | Historical transaction values will be preserved | Supports accurate historical reporting |
| ASM-DM-004 | Date and timestamp fields will be available | Supports time-based KPIs |
| ASM-DM-005 | Power BI will be used for the proposed BI model | Defines the measure implementation approach |
| ASM-DM-006 | Business KPI definitions will be approved | Ensures consistent DAX calculations |
| ASM-DM-007 | Reporting timezone will follow Asia/Kolkata | Supports accurate business-date calculations |

## 15.2 Dependencies

| Dependency ID | Dependency | Responsible Area |
|---|---|---|
| DEP-DM-001 | Final operational database schema | Development Team |
| DEP-DM-002 | Approval of data dictionary | Business / Technical Teams |
| DEP-DM-003 | Approval of KPI calculation rules | Restaurant Management |
| DEP-DM-004 | Availability of reliable event timestamps | Development Team |
| DEP-DM-005 | Final payment transaction structure | Payment / Development Team |
| DEP-DM-006 | Reservation availability and conflict rules | Restaurant Management |
| DEP-DM-007 | Power BI environment setup | Technical Team |
| DEP-DM-008 | Role-permission matrix | Restaurant Owner / Administrator |
| DEP-DM-009 | Data quality validation | Data / QA Team |

---

# 16. Open Business and Technical Clarifications

| Clarification ID | Clarification Required | Impact |
|---|---|---|
| ODC-DM-001 | What is the approved order eligibility rule for total order calculations? | KPI-001 and KPI-003 |
| ODC-DM-002 | How should online ordering channels be distinguished from ordering modes? | KPI-002 |
| ODC-DM-003 | What is the approved revenue definition? | KPI-003 and KPI-013 |
| ODC-DM-004 | Which events define order confirmation time? | KPI-004 |
| ODC-DM-005 | Which cancellation categories should be included? | KPI-005 |
| ODC-DM-006 | What constitutes a reservation conflict? | KPI-006 |
| ODC-DM-007 | Which reservations are eligible for no-show calculations? | KPI-007 |
| ODC-DM-008 | What are the approved table availability intervals? | KPI-008 |
| ODC-DM-009 | Which kitchen events define preparation duration? | KPI-009 |
| ODC-DM-010 | What is the expected order readiness target? | KPI-010 |
| ODC-DM-011 | Will customer feedback be collected? | KPI-011 |
| ODC-DM-012 | Which orders are eligible for completion calculations? | KPI-012 |
| ODC-DM-013 | How should taxes, discounts, cancellations and refunds affect revenue? | KPI-013 |
| ODC-DM-014 | What is the payment success-rate denominator? | KPI-014 |
| ODC-DM-015 | What is the final dine-in ordering method? | Ordering mode model |
| ODC-DM-016 | Does the payment system provide unique payment attempt identifiers? | FactPayments grain |
| ODC-DM-017 | What is the final reservation table-allocation model? | FactReservations |
| ODC-DM-018 | What is the required data refresh frequency? | Power BI architecture |

---

# 17. Review and Approval

## 17.1 Review Participants

| Role | Responsibility | Review Status |
|---|---|---|
| Business Analyst | Prepare data model and DAX specifications | Prepared |
| Restaurant Owner / Sponsor | Review business KPI definitions | Pending |
| Restaurant Manager | Validate operational calculations | Pending |
| Development Team | Review source schema and integration feasibility | Pending |
| Database / Data Team | Review fact and dimension structures | Pending |
| BI / Reporting Team | Review relationships and DAX measures | Pending |
| QA Team | Review validation and reconciliation approach | Pending |

## 17.2 Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Restaurant Owner / Sponsor | Mr. Amit Mehta | Pending Review | — |
| Restaurant Manager | To Be Confirmed | Pending Review | — |
| Technical Representative | To Be Confirmed | Pending Review | — |

## 17.3 Document Status

**Current Status:** Proposed – Pending Review

This document defines the proposed analytical data model, fact and dimension structures, relationship design, DAX measure specifications, and validation requirements.

The final model and calculations must be aligned with the approved operational schema, business KPI definitions, data quality rules, and technical architecture before implementation.

---

# 18. Conclusion

The Power BI Data Model and DAX Measure Specification establishes the analytical foundation for DineEase business reporting.

It defines how operational information can be organized into fact and dimension tables, how those tables should relate, and how business KPIs can be calculated using DAX.

The document also identifies critical data dependencies and business clarifications that must be resolved before the proposed calculations can be finalized.

The next stage should focus on defining the ETL process, data transformation rules, and the process for loading and validating operational data into the analytical model.

---

**Document End**