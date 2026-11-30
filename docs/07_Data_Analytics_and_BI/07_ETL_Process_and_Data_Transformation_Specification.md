# ETL Process and Data Transformation Specification

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | ETL Process and Data Transformation Specification |
| Document ID | DINE-DA-007 |
| Version | 1.0 |
| Document Date | 04 March 2027 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Prepared For | TechBridge Solutions |
| Client | The Urban Tadka, Pune |
| Proposed BI Platform | Microsoft Power BI |
| Proposed Transformation Tool | Power Query / ETL Pipeline |
| Document Status | Proposed – Pending Review |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to define the proposed Extract, Transform, and Load (ETL) process for the DineEase Business Intelligence solution.

The document explains how operational data will be collected, cleaned, standardized, transformed, validated, and loaded into the analytical data model for reporting through Microsoft Power BI.

It establishes:

- Proposed ETL architecture and workflow.
- Operational data extraction requirements.
- Staging and transformation processes.
- Data cleaning and standardization rules.
- Source-to-target mapping.
- Data loading and refresh strategy.
- Error handling and exception management.
- Data quality and reconciliation requirements.
- ETL testing and acceptance criteria.

## 1.2 Background

The DineEase platform is expected to generate operational information across several business functions:

- Customer management.
- Menu management.
- Food ordering.
- Order item management.
- Table reservations.
- Payment processing.
- Kitchen operations.
- Staff activities.

This information must be transformed into a consistent analytical structure before it can be used for business reporting.

For example, operational order records may contain different status formats, incomplete customer details, timestamps, or payment records that need to be standardized before KPI calculations are performed.

The proposed ETL process will address these requirements.

## 1.3 Reference Documents

| Reference Document | Purpose |
|---|---|
| 01_Business_KPI_Framework_and_Metrics_Definition.md | Defines business KPIs |
| 02_Data_Dictionary_and_Data_Mapping.md | Defines proposed data entities and attributes |
| 03_Data_Quality_Assessment_and_Governance_Plan.md | Defines data quality requirements |
| 04_Business_Intelligence_Dashboard_Requirements.md | Defines reporting requirements |
| 05_Power_BI_Dashboard_Wireframes_and_Visual_Design_Specification.md | Defines dashboard layouts |
| 06_Power_BI_Data_Model_and_DAX_Measure_Specification.md | Defines analytical model and DAX measures |

## 1.4 Scope

This document covers the proposed ETL process for:

1. Customer data.
2. Menu category and menu item data.
3. Restaurant table data.
4. Staff data.
5. Food order data.
6. Order item data.
7. Reservation data.
8. Payment data.
9. Kitchen event data.
10. Order and reservation status history.

## 1.5 Out of Scope

- Actual ETL pipeline development.
- Production database configuration.
- Actual Power BI deployment.
- Live payment gateway integration.
- Production data migration execution.
- Final cloud infrastructure selection.
- Approval of unresolved business rules.

---

# 2. ETL Overview

## 2.1 What is ETL?

ETL stands for:

| Stage | Full Form | Description |
|---|---|---|
| E | Extract | Collect data from source systems |
| T | Transform | Clean, standardize, validate and prepare the data |
| L | Load | Store the transformed data in the target analytical model |

ETL ensures that information from operational systems is suitable for consistent analysis and reporting.

## 2.2 Proposed ETL Architecture

The proposed architecture contains five logical layers:

1. Source Layer.
2. Extraction Layer.
3. Staging Layer.
4. Transformation Layer.
5. Analytical Data Model and Reporting Layer.

### Proposed Architecture Diagram

```mermaid
flowchart TD
    A[Operational Source Systems] --> B[Data Extraction]
    B --> C[Raw Staging Layer]
    C --> D[Data Cleaning and Standardization]
    D --> E[Business Rule Transformation]
    E --> F[Data Quality Validation]
    F --> G{Validation Successful?}
    G -->|Yes| H[Analytical Data Model]
    G -->|No| I[Exception and Error Log]
    I --> J[Issue Review and Correction]
    J --> C
    H --> K[Power BI Semantic Model]
    K --> L[Business Dashboards and Reports]
```

## 2.3 Layer Descriptions

| Layer | Description | Expected Output |
|---|---|---|
| Source Layer | Operational databases and approved data sources | Source records |
| Extraction Layer | Retrieves new and updated records | Extracted data |
| Raw Staging Layer | Temporarily stores extracted records | Raw staging datasets |
| Transformation Layer | Applies cleaning, mapping and business rules | Standardized datasets |
| Validation Layer | Checks completeness, accuracy and consistency | Validated datasets |
| Analytical Layer | Stores fact and dimension tables | Reporting-ready data |
| Reporting Layer | Provides analytical information through Power BI | Dashboards and reports |

## 2.4 Proposed Technology

| Component | Proposed Technology | Purpose |
|---|---|---|
| Operational Data Source | Relational Database | Stores restaurant operations |
| Data Extraction | SQL Queries / Database Connectors | Retrieves source records |
| Data Transformation | Power Query / ETL Pipeline | Cleans and transforms data |
| Analytical Model | Star Schema | Organizes facts and dimensions |
| Reporting Platform | Microsoft Power BI | Business intelligence reporting |
| Data Validation | SQL / Power Query / DAX | Validates analytical data |
| Refresh Management | Power BI Refresh / Scheduled Pipeline | Keeps reporting data updated |

The final technology selection depends on the approved application architecture, data volume, infrastructure, and refresh requirements.

---

# 3. Source Data Identification

## 3.1 Proposed Source Entities

The following operational entities are expected to provide data for the analytical model.

| Source Entity | Description | Target Analytical Table |
|---|---|---|
| Customer | Customer information | DimCustomer |
| MenuCategory | Menu category details | DimMenuItem / supporting category dimension |
| MenuItem | Menu item information | DimMenuItem |
| RestaurantTable | Restaurant table information | DimTable |
| Staff | Staff and role information | DimStaff |
| FoodOrder | Order header information | FactOrders |
| OrderItem | Individual items in an order | FactOrderItems |
| Reservation | Reservation details | FactReservations |
| Payment | Payment transactions and attempts | FactPayments |
| KitchenEvent | Kitchen status events | FactKitchenEvents |
| OrderStatusHistory | Order status changes | FactOrders / supporting event history |
| ReservationStatusHistory | Reservation status changes | FactReservations / supporting event history |

**Note:** The source-to-target relationships are proposed. The final operational schema and event-history implementation must be confirmed by the development team.

## 3.2 Source Data Attributes

The following fields are examples of expected source attributes.

| Source Entity | Important Attributes |
|---|---|
| Customer | CustomerID, CustomerType, RegistrationDate, CustomerStatus |
| MenuItem | MenuItemID, MenuItemName, CategoryID, Cuisine, Price, AvailabilityStatus |
| RestaurantTable | TableID, TableNumber, SeatingCapacity, TableStatus |
| Staff | StaffID, StaffRole, StaffStatus |
| FoodOrder | OrderID, CustomerID, OrderDateTime, OrderChannel, OrderingMode, OrderStatus, OrderTotal |
| OrderItem | OrderItemID, OrderID, MenuItemID, Quantity, UnitPrice, LineTotal |
| Reservation | ReservationID, CustomerID, TableID, ReservationDateTime, PartySize, ReservationStatus |
| Payment | PaymentID, OrderID, PaymentMethod, PaymentAmount, PaymentStatus |
| KitchenEvent | KitchenEventID, OrderID, KitchenStatus, EventTimestamp |

Additional fields may be required for approved business calculations, such as:

- Order confirmation timestamp.
- Preparation start timestamp.
- Order readiness timestamp.
- Refund amount and refund timestamp.
- Reservation conflict indicator.
- Reservation check-in timestamp.
- Expected readiness target.

These fields must be confirmed against the final application requirements.

---

# 4. Data Extraction Process

## 4.1 Extraction Objective

The extraction process retrieves operational data from approved source systems and makes it available for transformation.

The extraction process should preserve source identifiers, timestamps, and relevant business attributes.

## 4.2 Proposed Extraction Workflow

1. Establish a connection to the approved operational database.
2. Identify the source tables and required columns.
3. Retrieve the initial historical dataset.
4. Identify records created or modified since the previous successful extraction.
5. Extract incremental changes where supported.
6. Capture extraction metadata.
7. Store the extracted records in the staging layer.
8. Record extraction success or failure.

## 4.3 Extraction Methods

| Method | Description | Proposed Application |
|---|---|---|
| Full Extraction | Retrieves the complete source dataset | Initial historical load and selected reference data |
| Incremental Extraction | Retrieves new or modified records | Operational transaction tables |
| Change Data Capture (CDC) | Identifies changes from the source database | Consider if supported by the operational database |
| Timestamp-Based Extraction | Uses CreatedAt or UpdatedAt fields | Suitable for sources with reliable timestamps |

## 4.4 Full Extraction

Full extraction may be used during the initial data load.

Example:

```sql
SELECT
    OrderID,
    CustomerID,
    OrderDateTime,
    OrderStatus,
    OrderTotal
FROM FoodOrder;
```

The query retrieves all available order records and the specified fields.

Full extraction should be evaluated carefully for larger datasets because repeatedly retrieving the entire history may increase processing time.

## 4.5 Incremental Extraction

Incremental extraction retrieves records created or updated after the last successful extraction checkpoint.

Example:

```sql
SELECT
    OrderID,
    CustomerID,
    OrderDateTime,
    OrderStatus,
    OrderTotal,
    UpdatedAt
FROM FoodOrder
WHERE UpdatedAt > @LastSuccessfulExtractionTime;
```

**Important:** A production implementation must handle overlapping extraction windows or an equivalent checkpoint strategy to avoid missing records when timestamps have identical values or source transactions arrive late.

A unique change sequence or CDC position is preferable when available.

## 4.6 Extraction Metadata

Each extraction run should capture:

| Metadata Field | Description |
|---|---|
| ExtractionRunID | Unique extraction run identifier |
| SourceEntity | Name of source entity |
| ExtractionStartTime | Extraction start timestamp |
| ExtractionEndTime | Extraction completion timestamp |
| ExtractedRecordCount | Number of records extracted |
| ExtractionStatus | Success, Partial or Failed |
| LastSuccessfulCheckpoint | Previous successful extraction position |
| ErrorMessage | Error details, if applicable |

---

# 5. Staging Layer Design

## 5.1 Purpose

The staging layer temporarily stores extracted data before business transformations are applied.

It provides a controlled area for data validation and troubleshooting.

## 5.2 Staging Requirements

- Preserve original source identifiers.
- Retain extraction metadata.
- Maintain source timestamps.
- Avoid unnecessary modification of raw values.
- Identify duplicate source records.
- Support reprocessing when transformation failures occur.
- Maintain traceability between source and target records.

## 5.3 Proposed Staging Tables

| Staging Table | Source |
|---|---|
| StgCustomer | Customer |
| StgMenuItem | MenuItem |
| StgRestaurantTable | RestaurantTable |
| StgStaff | Staff |
| StgFoodOrder | FoodOrder |
| StgOrderItem | OrderItem |
| StgReservation | Reservation |
| StgPayment | Payment |
| StgKitchenEvent | KitchenEvent |
| StgOrderStatusHistory | OrderStatusHistory |
| StgReservationStatusHistory | ReservationStatusHistory |

## 5.4 Raw Data Preservation

The staging layer should retain source values wherever possible.

For example, if the source contains an unexpected order status value, the raw value should be retained and recorded as an exception rather than silently replaced with an assumed status.

This makes it easier to trace transformation errors and correct source data issues.

---

# 6. Data Cleaning and Standardization

## 6.1 Data Cleaning Objectives

Data cleaning ensures that the extracted records are consistent and suitable for analytical processing.

The following activities are proposed:

- Duplicate detection.
- Missing value identification.
- Data type correction.
- Text standardization.
- Date and time normalization.
- Invalid record identification.
- Referential integrity checks.
- Monetary value validation.

## 6.2 Data Cleaning Rules

| Rule ID | Data Attribute | Transformation Rule | Expected Result |
|---|---|---|---|
| ETL-001 | CustomerID | Trim unwanted spaces | Standardized identifier |
| ETL-002 | Customer Name | Remove leading/trailing spaces | Clean text |
| ETL-003 | Email | Trim spaces and standardize case | Consistent email format |
| ETL-004 | Phone Number | Standardize according to approved format | Consistent phone value |
| ETL-005 | OrderID | Validate uniqueness | Unique order identifier |
| ETL-006 | OrderStatus | Map valid source values to standard statuses | Standardized status |
| ETL-007 | PaymentMethod | Map source values to approved categories | Standardized payment method |
| ETL-008 | PaymentStatus | Standardize status values | Consistent payment status |
| ETL-009 | Quantity | Validate positive numeric values | Valid quantity |
| ETL-010 | Order Amount | Validate numeric data and approved ranges | Valid monetary value |
| ETL-011 | DateTime | Convert to approved business timezone | Consistent timestamp |
| ETL-012 | MenuItemID | Validate reference to menu data | Valid menu reference |
| ETL-013 | ReservationID | Validate uniqueness | Unique reservation reference |
| ETL-014 | EventTimestamp | Check event sequence and validity | Consistent event history |

## 6.3 Duplicate Handling

Duplicate detection should be based on the business key and source-system behavior.

Examples:

- Duplicate OrderID in the order header.
- Duplicate ReservationID in the reservation dataset.
- Repeated payment transaction identifiers.
- Repeated kitchen events with identical source event identifiers.

**Important:** Multiple payment attempts for the same order are not necessarily duplicates. They must be retained when they represent separate valid attempts.

Likewise, multiple order item rows for the same order may be legitimate.

## 6.4 Missing Value Handling

| Field | Proposed Handling |
|---|---|
| CustomerID | Allow a designated unknown or guest customer key where permitted |
| MenuItemID | Quarantine or reject records with invalid references |
| OrderID | Reject or quarantine records without a valid identifier |
| PaymentMethod | Map to Unknown only if business rules permit |
| Reservation TableID | Retain as unassigned only if supported by reservation workflow |
| EventTimestamp | Quarantine records required for duration calculations |
| Order Amount | Investigate missing values; do not silently replace with zero |
| Optional Customer Attributes | Retain blank values where appropriate |

## 6.5 Text Standardization

Examples:

| Source Value | Standardized Value |
|---|---|
| `upi` | UPI |
| `UPI ` | UPI |
| `Debit Card` | Debit Card |
| `debit_card` | Debit Card |
| `take away` | Takeaway |
| `TAKEAWAY` | Takeaway |

The mapping must be based on an approved reference list. Unknown values should be recorded as exceptions.

---

# 7. Data Transformation Rules

## 7.1 Transformation Objectives

Transformation converts the cleaned operational records into the analytical structure defined in Document 06.

The process should:

- Standardize data types.
- Map source attributes to target fields.
- Generate surrogate keys.
- Apply approved business rules.
- Calculate required analytical attributes.
- Preserve historical transaction values.
- Maintain data lineage.

## 7.2 Source-to-Target Mapping

### Customer Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| CustomerID | DimCustomer | CustomerID | Direct mapping |
| CustomerType | DimCustomer | CustomerType | Standardize category |
| RegistrationDate | DimCustomer | RegistrationDate | Convert to date |
| CustomerStatus | DimCustomer | CustomerStatus | Standardize status |

### Menu Item Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| MenuItemID | DimMenuItem | MenuItemID | Direct mapping |
| MenuItemName | DimMenuItem | MenuItemName | Trim text |
| Category | DimMenuItem | Category | Standardize category |
| Cuisine | DimMenuItem | Cuisine | Standardize cuisine |
| Price | DimMenuItem | CurrentPrice | Decimal conversion |
| AvailabilityStatus | DimMenuItem | AvailabilityStatus | Standardize status |

### Order Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| OrderID | FactOrders | OrderID | Direct mapping |
| OrderDateTime | FactOrders | OrderTimestamp | Convert timezone and datetime |
| OrderDateTime | FactOrders | OrderDateKey | Generate date key |
| CustomerID | FactOrders | CustomerKey | Lookup DimCustomer |
| OrderingMode | FactOrders | OrderingModeKey | Lookup DimOrderingMode |
| OrderStatus | FactOrders | OrderStatusKey | Lookup DimOrderStatus |
| OrderTotal | FactOrders | OrderTotal | Decimal conversion |
| OrderChannel | FactOrders | OrderChannel | Standardize channel |

### Order Item Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| OrderItemID | FactOrderItems | OrderItemKey | Generate analytical key |
| OrderID | FactOrderItems | OrderID | Direct mapping |
| MenuItemID | FactOrderItems | MenuItemKey | Lookup DimMenuItem |
| Quantity | FactOrderItems | Quantity | Integer conversion |
| UnitPrice | FactOrderItems | UnitPrice | Decimal conversion |
| LineTotal | FactOrderItems | LineTotal | Validate calculation |

### Payment Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| PaymentID | FactPayments | PaymentID | Direct mapping |
| OrderID | FactPayments | OrderID | Validate order reference |
| PaymentDateTime | FactPayments | PaymentDateKey | Generate date key |
| PaymentMethod | FactPayments | PaymentMethodKey | Lookup DimPaymentMethod |
| PaymentAmount | FactPayments | PaymentAmount | Decimal conversion |
| PaymentStatus | FactPayments | PaymentStatus | Standardize status |
| RefundAmount | FactPayments | RefundAmount | Decimal conversion |

### Reservation Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| ReservationID | FactReservations | ReservationID | Direct mapping |
| ReservationDateTime | FactReservations | ReservationDateKey | Generate date key |
| CustomerID | FactReservations | CustomerKey | Lookup DimCustomer |
| TableID | FactReservations | TableKey | Lookup DimTable |
| ReservationStatus | FactReservations | ReservationStatusKey | Lookup DimReservationStatus |
| PartySize | FactReservations | PartySize | Integer conversion |
| NoShowFlag | FactReservations | NoShowFlag | Standardize Boolean |

### Kitchen Event Data

| Source Field | Target Table | Target Field | Transformation |
|---|---|---|---|
| KitchenEventID | FactKitchenEvents | KitchenEventKey | Generate analytical key |
| OrderID | FactKitchenEvents | OrderID | Validate order reference |
| EventTimestamp | FactKitchenEvents | EventDateKey | Generate date key |
| EventTimestamp | FactKitchenEvents | EventTimeKey | Generate time key |
| KitchenStatus | FactKitchenEvents | KitchenStatus | Standardize status |
| StaffID | FactKitchenEvents | StaffKey | Lookup DimStaff |

**Mapping Note:** The source fields above represent expected fields. Where the final operational system uses different names or structures, the mapping must be updated before implementation.

## 7.3 Surrogate Key Generation

A surrogate key is an internally generated unique identifier used in the analytical model.

Example:

| CustomerID | CustomerKey |
|---|---:|
| CUST-001 | 1001 |
| CUST-002 | 1002 |
| CUST-003 | 1003 |

Surrogate keys should be used for dimension relationships where appropriate.

The source business identifier should also be retained for traceability.

## 7.4 Unknown Dimension Members

Where a source record contains a missing optional dimension reference, a designated Unknown or Not Available dimension member may be used if approved.

Example:

| CustomerKey | CustomerID | CustomerType |
|---:|---|---|
| 0 | UNKNOWN | Unknown |

This prevents unnecessary loss of valid fact records.

However, mandatory relationships such as a missing OrderID should not be resolved by automatically assigning an unknown member. Such records should be investigated or quarantined.

## 7.5 Derived Fields

Some analytical fields may need to be derived during ETL.

| Derived Field | Source Attributes | Purpose |
|---|---|---|
| OrderDateKey | OrderDateTime | Date relationship |
| OrderTimeKey | OrderDateTime | Time analysis |
| PaymentDateKey | PaymentDateTime | Payment reporting |
| EventDateKey | EventTimestamp | Kitchen event analysis |
| PreparationDurationMinutes | PreparationStartTimestamp, ReadyTimestamp | Preparation KPI |
| ConfirmationDurationMinutes | OrderTimestamp, ConfirmedTimestamp | Confirmation KPI |
| IsCancelled | OrderStatus / cancellation event | Cancellation analysis |
| NoShowFlag | Reservation status history | No-show reporting |
| IsOnTimeReady | Target readiness and actual readiness | Readiness KPI |

Derived fields should only be populated after the relevant business definitions have been approved.

---

# 8. Power Query Transformation Examples

## 8.1 Purpose

Power Query can be used to connect to source data and apply repeatable data preparation steps before loading the analytical model.

The following examples demonstrate possible transformations.

## 8.2 Remove Unnecessary Spaces

```powerquery
= Table.TransformColumns(
    Source,
    {
        {
            "CustomerName",
            each if _ = null then null else Text.Trim(_),
            type text
        }
    }
)
```

**Purpose:** Removes leading and trailing spaces from customer names.

## 8.3 Standardize Payment Method

```powerquery
= Table.TransformColumns(
    Source,
    {
        {
            "PaymentMethod",
            each
                if _ = null then null
                else if Text.Upper(Text.Trim(_)) = "UPI" then "UPI"
                else if Text.Upper(Text.Trim(_)) = "DEBIT_CARD" then "Debit Card"
                else if Text.Upper(Text.Trim(_)) = "DEBIT CARD" then "Debit Card"
                else if Text.Upper(Text.Trim(_)) = "CREDIT_CARD" then "Credit Card"
                else if Text.Upper(Text.Trim(_)) = "CREDIT CARD" then "Credit Card"
                else if Text.Upper(Text.Trim(_)) = "CASH" then "Cash"
                else "Unknown",
            type text
        }
    }
)
```

**Purpose:** Converts recognized payment method values into consistent categories.

**Control:** Unknown values should also be logged for review rather than silently accepted as valid categories.

## 8.4 Change Data Types

```powerquery
= Table.TransformColumnTypes(
    Source,
    {
        {"OrderID", type text},
        {"CustomerID", type text},
        {"Quantity", Int64.Type},
        {"UnitPrice", Currency.Type},
        {"OrderTotal", Currency.Type},
        {"OrderDateTime", type datetime}
    }
)
```

**Purpose:** Ensures that identifiers, quantities, monetary values and timestamps use suitable data types.

## 8.5 Identify Duplicate Orders

```powerquery
= Table.Distinct(
    Source,
    {"OrderID"}
)
```

**Important:** This example is appropriate only after confirming that OrderID must be unique and determining which source record should be retained if duplicates exist.

A production transformation should identify and log duplicate records before applying a retention rule. It should not arbitrarily discard records.

## 8.6 Add Order Date Key

```powerquery
= Table.AddColumn(
    Source,
    "OrderDateKey",
    each
        Date.Year(Date.From([OrderDateTime])) * 10000
        + Date.Month(Date.From([OrderDateTime])) * 100
        + Date.Day(Date.From([OrderDateTime])),
    Int64.Type
)
```

**Purpose:** Generates an integer date key in YYYYMMDD format.

**Implementation Note:** The timestamp must first be converted to the approved business timezone.

---

# 9. Business Rule Transformation

## 9.1 Order Status Mapping

The following mapping is proposed.

| Source Status | Standardized Status | Notes |
|---|---|---|
| placed | Placed | Initial order status |
| confirmed | Confirmed | Staff-confirmed order |
| preparing | Preparing | Kitchen preparation |
| ready | Ready for Pickup | Order ready |
| completed | Completed | Order completed |
| cancelled | Cancelled | Requires approved cancellation mapping |
| rejected | Rejected | Requires approved rejection mapping |

Unknown status values should be flagged for investigation.

## 9.2 Payment Status Mapping

| Source Status | Standardized Status |
|---|---|
| success | Successful |
| successful | Successful |
| failed | Failed |
| pending | Pending |
| refunded | Refunded |
| partially_refunded | Partially Refunded |

The mapping must distinguish a successful original transaction from a later refund.

## 9.3 Reservation Status Mapping

| Source Status | Standardized Status |
|---|---|
| confirmed | Confirmed |
| cancelled | Cancelled |
| checked_in | Checked In |
| no_show | No-Show |
| completed | Completed |

The final mapping must follow the approved reservation lifecycle.

## 9.4 Financial Transformation Rules

Financial values require particular care.

The ETL process must preserve:

- Original order subtotal.
- Discounts.
- Taxes.
- Additional charges.
- Order total.
- Payment amounts.
- Refund amounts.

The ETL process should not assume that the payment amount and order revenue are identical.

For example, an order may have a partial payment, multiple payment attempts, or a refund.

The final revenue calculation must follow the approved financial policy.

## 9.5 Timestamp Transformation Rules

The following timestamps may be required:

| Timestamp | Purpose |
|---|---|
| OrderTimestamp | Order submission |
| ConfirmedTimestamp | Staff confirmation |
| PreparationStartTimestamp | Kitchen preparation start |
| ReadyTimestamp | Order readiness |
| PaymentTimestamp | Payment transaction |
| ReservationTimestamp | Reservation creation |
| CheckInTimestamp | Customer arrival |
| KitchenEventTimestamp | Kitchen event tracking |

Rules:

1. Use a consistent timezone.
2. Preserve the original source timestamp where necessary for traceability.
3. Convert reporting timestamps to Asia/Kolkata for business reporting.
4. Validate event order.
5. Flag missing or impossible timestamp sequences.
6. Avoid calculating durations from incomplete timestamps.

---

# 10. Data Loading Strategy

## 10.1 Load Process

After transformation and validation, the data will be loaded into the analytical model.

Proposed sequence:

1. Load or update dimension tables.
2. Generate or resolve surrogate keys.
3. Validate dimension key uniqueness.
4. Load fact tables.
5. Validate fact-to-dimension relationships.
6. Reconcile record counts.
7. Refresh the Power BI semantic model.
8. Record load completion status.

## 10.2 Dimension Loading

Dimensions should be loaded before their dependent fact tables.

Example:

- DimCustomer before FactOrders.
- DimMenuItem before FactOrderItems.
- DimPaymentMethod before FactPayments.
- DimTable before FactReservations.

This ensures that valid foreign keys can be resolved during fact loading.

## 10.3 Fact Loading

Fact records should only be loaded after required validation.

Examples:

- An order must have a valid OrderID.
- An order item must reference a valid order.
- A payment must reference an order according to the approved relationship.
- A kitchen event must reference a valid order.
- Reservation references must be validated against the reservation source.

## 10.4 Load Types

| Load Type | Description | Proposed Use |
|---|---|---|
| Initial Load | Loads historical data for the first time | Initial analytical setup |
| Full Refresh | Replaces or reloads the full dataset | Small reference datasets or controlled reloads |
| Incremental Load | Loads new or changed records | Transactional fact tables |
| Historical Correction | Updates previously loaded records | Approved source corrections |

## 10.5 Idempotency

The ETL process should be designed to be idempotent.

This means that rerunning the same extraction and transformation process should not create duplicate analytical records or inconsistent totals.

Recommended controls:

- Use stable source identifiers.
- Use deterministic matching keys.
- Apply controlled upsert logic where supported.
- Track processed source records.
- Maintain load checkpoints.
- Reconcile affected records after reprocessing.

## 10.6 Late-Arriving Data

Some operational records may arrive after the initial extraction.

Examples:

- A payment status update.
- A refund transaction.
- A reservation status change.
- A delayed kitchen event.
- A correction to an order record.

The ETL process should support controlled updates to previously loaded records.

The exact historical correction window must be established during technical design.

---

# 11. Refresh Strategy

## 11.1 Refresh Requirements

The analytical model should be refreshed according to the approved business reporting needs.

Proposed refresh options:

| Refresh Type | Purpose |
|---|---|
| Scheduled Refresh | Refresh data at predefined intervals |
| Manual Refresh | Trigger refresh when required |
| Incremental Refresh | Refresh selected historical partitions |
| Event-Driven Refresh | Trigger refresh after a defined operational event, if supported |

## 11.2 Proposed Refresh Frequency

The following frequencies are initial recommendations for discussion, not approved service commitments.

| Dataset | Proposed Frequency | Reason |
|---|---|---|
| Food Orders | Every 30–60 minutes | Operational sales monitoring |
| Payments | Every 30–60 minutes | Payment reporting |
| Reservations | Every 30–60 minutes | Reservation monitoring |
| Kitchen Events | Every 30 minutes | Operational performance |
| Customer | Daily | Customer information updates |
| Menu Items | Daily or on change | Menu information updates |
| Staff | Daily or on change | Staff information updates |

The actual refresh frequency must be validated against Power BI licensing, infrastructure, source-system capacity, and business expectations.

## 11.3 Incremental Refresh Considerations

Incremental refresh may be considered for larger transaction datasets.

Potential benefits:

- Reduced refresh duration.
- Lower source database load.
- More efficient historical data processing.

Potential requirements:

- A reliable date/time column.
- Appropriate partition configuration.
- A defined historical retention period.
- A defined refresh period.
- Handling of updates to older records.
- Validation of late-arriving transactions.

## 11.4 Refresh Monitoring

The refresh process should record:

- Refresh start time.
- Refresh completion time.
- Refresh status.
- Records processed.
- Records rejected.
- Error details.
- Last successful refresh timestamp.

The Power BI dashboards should display the last successful data refresh timestamp where appropriate.

---

# 12. Error Handling and Exception Management

## 12.1 Error Categories

| Error ID | Error Category | Example |
|---|---|---|
| ERR-001 | Source Connection Error | Database unavailable |
| ERR-002 | Extraction Error | Query execution failure |
| ERR-003 | Data Type Error | Text received in numeric field |
| ERR-004 | Missing Mandatory Field | OrderID is blank |
| ERR-005 | Duplicate Record | Duplicate source identifier |
| ERR-006 | Referential Integrity Error | Invalid MenuItemID |
| ERR-007 | Business Rule Violation | Negative quantity |
| ERR-008 | Timestamp Error | Confirmation before order creation |
| ERR-009 | Transformation Error | Invalid status mapping |
| ERR-010 | Load Error | Target table write failure |
| ERR-011 | Refresh Error | Power BI refresh failure |

## 12.2 Error Handling Strategy

| Error Type | Proposed Action |
|---|---|
| Critical source connection failure | Stop dependent processing and notify support |
| Missing mandatory identifier | Quarantine affected record |
| Invalid data type | Log record and investigate |
| Duplicate business key | Identify duplicate and apply approved resolution |
| Invalid foreign key | Quarantine or resolve through approved unknown-member handling |
| Unknown status | Log exception and request mapping review |
| Invalid timestamp | Exclude from affected duration calculations and investigate |
| Load failure | Roll back or isolate failed load according to platform capability |
| Refresh failure | Retain last successful refresh and notify responsible team |

## 12.3 Exception Log Structure

| Field | Description |
|---|---|
| ExceptionID | Unique exception identifier |
| ExtractionRunID | Related ETL run |
| SourceEntity | Source table |
| SourceRecordID | Affected source record |
| ErrorCategory | Error classification |
| ErrorDescription | Detailed error |
| DetectedTimestamp | Detection time |
| Severity | Critical, High, Medium or Low |
| ResolutionStatus | Open, In Progress, Resolved or Closed |
| ResolutionNotes | Corrective action |

## 12.4 Retry and Recovery

- Retry temporary connection failures according to approved retry limits.
- Avoid unlimited retries.
- Preserve failed records for investigation.
- Do not advance extraction checkpoints after an unsuccessful load.
- Reprocess corrected records through a controlled process.
- Validate record counts after recovery.
- Record recovery actions.

---

# 13. Data Quality and Reconciliation

## 13.1 Data Quality Checks

| Check ID | Validation | Expected Result |
|---|---|---|
| DQ-ETL-001 | Mandatory OrderID check | No blank order identifiers |
| DQ-ETL-002 | OrderID uniqueness | No duplicate order headers |
| DQ-ETL-003 | Order item relationship | Every order item links to a valid order |
| DQ-ETL-004 | Payment relationship | Payment references are valid |
| DQ-ETL-005 | Menu item relationship | Valid menu item references |
| DQ-ETL-006 | Quantity validation | Quantity greater than zero |
| DQ-ETL-007 | Monetary validation | Values follow approved rules |
| DQ-ETL-008 | Timestamp validation | Valid event sequence |
| DQ-ETL-009 | Date key validation | Every required date key exists |
| DQ-ETL-010 | Status mapping | No unreviewed status values |
| DQ-ETL-011 | Reservation validation | Valid reservation identifiers |
| DQ-ETL-012 | Kitchen event validation | Valid order and event references |

## 13.2 Record Count Reconciliation

For each source entity, compare:

- Source record count.
- Extracted record count.
- Staging record count.
- Validated record count.
- Loaded record count.
- Rejected record count.

Example reconciliation structure:

| Entity | Source Count | Extracted Count | Loaded Count | Rejected Count |
|---|---:|---:|---:|---:|
| FoodOrder | To Be Measured | To Be Measured | To Be Measured | To Be Measured |
| OrderItem | To Be Measured | To Be Measured | To Be Measured | To Be Measured |
| Payment | To Be Measured | To Be Measured | To Be Measured | To Be Measured |
| Reservation | To Be Measured | To Be Measured | To Be Measured | To Be Measured |
| KitchenEvent | To Be Measured | To Be Measured | To Be Measured | To Be Measured |

The table is a proposed reconciliation template. Actual counts will be populated during implementation and testing.

## 13.3 Financial Reconciliation

Financial reconciliation should compare source and analytical values using approved business rules.

Examples:

- Order subtotal.
- Discount total.
- Tax total.
- Order total.
- Successful payment amount.
- Refund amount.

Differences must be investigated rather than automatically adjusted.

The reconciliation process must account for multiple payment attempts, partial payments, refunds, and cancelled orders where applicable.

## 13.4 Data Lineage

Each analytical record should be traceable to its operational source.

Recommended lineage attributes:

- Source system.
- Source entity.
- Source record identifier.
- Extraction run identifier.
- Load timestamp.
- Transformation version.
- Exception status, where applicable.

This supports troubleshooting, auditability and data governance.

---

# 14. Security and Privacy Requirements

## 14.1 Data Protection

The ETL process must follow approved data access and privacy requirements.

Controls include:

- Restrict source database access.
- Use approved service credentials.
- Avoid storing credentials in query text or source files.
- Exclude unnecessary personal information.
- Protect staging data.
- Restrict exported datasets.
- Apply approved retention and deletion policies.

## 14.2 Payment Data Protection

The analytical model must not store sensitive payment authentication data.

The following information must not be extracted into the reporting model:

- Card PIN.
- CVV.
- Full card authentication details.
- Payment gateway credentials.
- Passwords or one-time passwords.

Only approved payment references, transaction statuses, amounts, methods, and related analytical attributes should be considered.

## 14.3 Access Control

Access to source data, staging, transformation pipelines, and Power BI datasets should be limited according to approved roles and responsibilities.

---

# 15. ETL Testing Requirements

## 15.1 Testing Objectives

ETL testing will verify that:

- Source data is extracted correctly.
- Transformations follow approved rules.
- Invalid records are identified.
- Valid records are loaded successfully.
- No unintended duplicates are introduced.
- Fact and dimension relationships remain valid.
- KPI inputs reconcile with source records.
- Refresh processes work as expected.

## 15.2 ETL Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| ETL-TS-001 | Perform initial source extraction | Expected source records are extracted |
| ETL-TS-002 | Perform incremental extraction | New and updated records are retrieved |
| ETL-TS-003 | Validate staging record counts | Counts reconcile with extraction output |
| ETL-TS-004 | Trim customer text fields | Unwanted spaces are removed |
| ETL-TS-005 | Standardize payment methods | Valid values map to approved categories |
| ETL-TS-006 | Validate duplicate OrderID | Duplicate source records are flagged |
| ETL-TS-007 | Validate missing mandatory identifier | Invalid records are quarantined |
| ETL-TS-008 | Validate data type conversion | Fields use expected data types |
| ETL-TS-009 | Generate date keys | Date keys match approved business dates |
| ETL-TS-010 | Validate dimension lookup | Correct surrogate keys are assigned |
| ETL-TS-011 | Validate order item loading | Order items link to valid orders |
| ETL-TS-012 | Validate payment loading | Payment records are not unintentionally duplicated |
| ETL-TS-013 | Validate reservation loading | Reservation references remain valid |
| ETL-TS-014 | Validate kitchen event loading | Events link to valid orders |
| ETL-TS-015 | Validate unknown status handling | Unknown values are logged |
| ETL-TS-016 | Validate invalid timestamp handling | Invalid records are flagged |
| ETL-TS-017 | Validate late-arriving update | Existing analytical records are corrected |
| ETL-TS-018 | Reprocess failed extraction | Reprocessing does not create duplicates |
| ETL-TS-019 | Validate record count reconciliation | Source and target counts reconcile under documented exclusions |
| ETL-TS-020 | Validate financial reconciliation | Approved financial calculations reconcile |
| ETL-TS-021 | Validate refresh failure handling | Failure is recorded and reported |
| ETL-TS-022 | Validate successful refresh | Refresh timestamp and status update correctly |

## 15.3 ETL Acceptance Criteria

The ETL process may be considered ready for business validation when:

1. Required source entities are connected.
2. Mandatory source attributes are available.
3. Extraction completes successfully.
4. Transformation rules are implemented and reviewed.
5. Data quality checks are completed.
6. Invalid records are handled through an approved process.
7. Fact and dimension relationships are validated.
8. Record counts reconcile.
9. Financial values reconcile according to approved definitions.
10. Refresh and error handling are tested.
11. Data security controls are reviewed.
12. Relevant testing evidence is documented.

Final acceptance requires review by the relevant business and technical stakeholders.

---

# 16. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Business Analyst | Document business rules, transformation requirements and data mappings |
| Development Team | Provide source schema and application data access |
| Database / Data Engineer | Design and implement extraction and loading processes |
| BI Developer | Develop Power Query transformations and analytical model |
| Restaurant Manager | Review operational data and business rules |
| Restaurant Owner | Review business definitions and reporting requirements |
| QA Team | Validate ETL scenarios and data reconciliation |
| System Administrator | Manage infrastructure, access and refresh configuration |

---

# 17. Assumptions and Dependencies

## 17.1 Assumptions

| Assumption ID | Assumption | Impact |
|---|---|---|
| ASM-ETL-001 | Operational data will be stored in an accessible structured source | Enables extraction |
| ASM-ETL-002 | Source records will have stable business identifiers | Supports record matching |
| ASM-ETL-003 | Required timestamps will be available | Supports time-based KPIs |
| ASM-ETL-004 | Source data can be accessed through approved connectors | Supports extraction |
| ASM-ETL-005 | Power Query or an approved ETL tool will be available | Supports transformation |
| ASM-ETL-006 | Data refresh requirements will be approved | Defines refresh configuration |
| ASM-ETL-007 | Business transformation rules will be approved before implementation | Prevents incorrect KPI calculations |

## 17.2 Dependencies

| Dependency ID | Dependency | Responsible Area |
|---|---|---|
| DEP-ETL-001 | Final operational database schema | Development Team |
| DEP-ETL-002 | Source database access | Database Administrator |
| DEP-ETL-003 | Approved data dictionary | Business / Technical Teams |
| DEP-ETL-004 | Approved KPI definitions | Restaurant Management |
| DEP-ETL-005 | Data quality rules | Business Analyst / QA |
| DEP-ETL-006 | ETL tool and infrastructure | Technical Team |
| DEP-ETL-007 | Power BI environment | BI / Technical Team |
| DEP-ETL-008 | Security and access policies | System Administrator |
| DEP-ETL-009 | Refresh frequency approval | Restaurant Management |

---

# 18. Open Clarifications

| Clarification ID | Clarification Required | Impact |
|---|---|---|
| ODC-ETL-001 | What is the final operational database technology? | Extraction design |
| ODC-ETL-002 | Are CreatedAt and UpdatedAt fields available for all required entities? | Incremental extraction |
| ODC-ETL-003 | Does the database support Change Data Capture? | Extraction efficiency |
| ODC-ETL-004 | What is the expected historical data volume? | Storage and refresh design |
| ODC-ETL-005 | What is the approved refresh frequency? | Refresh architecture |
| ODC-ETL-006 | What is the historical retention period? | Incremental refresh |
| ODC-ETL-007 | How should unknown customer records be handled? | Customer dimension |
| ODC-ETL-008 | What are the final order and reservation status mappings? | Data standardization |
| ODC-ETL-009 | How should late-arriving payments and refunds be handled? | FactPayments |
| ODC-ETL-010 | What is the final dine-in ordering method? | Ordering mode and order channel |
| ODC-ETL-011 | What are the approved financial calculation rules? | Revenue reconciliation |
| ODC-ETL-012 | What is the final table allocation and availability model? | Reservation analytics |
| ODC-ETL-013 | What is the required handling for historical corrections? | Data reload strategy |
| ODC-ETL-014 | What are the approved data retention and privacy policies? | Data governance |

---

# 19. Review and Approval

## 19.1 Review Participants

| Role | Responsibility | Review Status |
|---|---|---|
| Business Analyst | Prepare ETL requirements and transformation specifications | Prepared |
| Restaurant Owner / Sponsor | Review business data requirements | Pending |
| Restaurant Manager | Validate operational transformation rules | Pending |
| Development Team | Review source data availability | Pending |
| Database / Data Engineer | Review extraction and loading approach | Pending |
| BI Developer | Review Power Query and analytical transformations | Pending |
| QA Team | Review ETL testing and reconciliation requirements | Pending |

## 19.2 Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Restaurant Owner / Sponsor | Mr. Amit Mehta | Pending Review | — |
| Restaurant Manager | To Be Confirmed | Pending Review | — |
| Technical Representative | To Be Confirmed | Pending Review | — |

## 19.3 Document Status

**Current Status:** Proposed – Pending Review

This document defines the proposed ETL architecture, extraction approach, staging requirements, data transformation rules, loading strategy, refresh process, exception handling and validation requirements.

Final implementation must be aligned with the approved operational database structure, technical architecture, business rules and data governance policies.

---

# 20. Conclusion

The ETL Process and Data Transformation Specification establishes how DineEase operational data can be prepared for analytical reporting.

It connects the operational data dictionary and Power BI data model through a structured process covering extraction, staging, cleaning, transformation, validation and loading.

The proposed approach also establishes controls for duplicate detection, missing data, invalid records, financial reconciliation, refresh failures and data lineage.

The next stage should focus on defining the actual Power BI report development and implementation approach, including how the approved analytical model and KPI measures will be used to create interactive dashboards.

---

**Document End**