# Data Dictionary and Data Mapping

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | Data Dictionary and Data Mapping |
| Document ID | DINE-DA-002 |
| Version | 1.0 |
| Document Date | 22 February 2027 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Prepared For | TechBridge Solutions |
| Client | The Urban Tadka, Pune |
| Document Status | Proposed – Pending Review |
| Classification | Project Documentation |

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define the proposed data structure, field definitions, relationships, and data mapping requirements for the DineEase Restaurant Online Ordering & Table Reservation System.

It establishes a common understanding of the data required to support:

- Online food ordering.
- Table reservations and reservation management.
- Restaurant and kitchen operations.
- Customer and staff information.
- Payment tracking.
- Business performance reporting.
- Key Performance Indicator (KPI) calculations.

The document is intended to support business analysis, solution design, database planning, data integration, and analytical reporting.

### 1.2 Scope

This document covers:

1. Proposed logical data entities.
2. Data dictionary and field-level definitions.
3. Primary key and foreign key relationships.
4. Proposed operational data model.
5. Proposed analytical data model.
6. Source-to-target data mapping.
7. Data validation and quality rules.
8. KPI-to-data-field mapping.
9. Data ownership and governance considerations.
10. Outstanding data-related business clarifications.

### 1.3 Important Data Model Note

The structures described in this document represent a proposed logical and analytical data model for DineEase.

They define the information that the solution is expected to capture and use. They do not establish that a production database, deployed data warehouse, or operational integration currently exists.

Final database structures and technical implementation details will be determined during solution design.

---

## 2. Business and Data Context

### 2.1 Business Overview

The Urban Tadka is a single-outlet restaurant in Pune offering Indian, Chinese, and Continental cuisine.

The proposed DineEase platform is intended to support digital food ordering, table reservations, restaurant order management, kitchen operations, payment tracking, and business reporting.

### 2.2 Major Data Domains

| Data Domain | Description | Business Purpose |
|---|---|---|
| Customer | Customer profile and contact information | Customer identification and order history |
| Menu | Menu categories, items, prices and availability | Digital menu management |
| Order | Customer food orders and order status | Order processing and tracking |
| Order Item | Individual products included in an order | Quantity, pricing and item-level analysis |
| Reservation | Table booking information | Reservation management |
| Restaurant Table | Table identification and capacity | Table allocation and availability |
| Payment | Payment method and transaction information | Payment tracking and reconciliation |
| Staff | Restaurant employee information | Operational accountability |
| Kitchen Event | Kitchen processing and status timestamps | Food preparation monitoring |
| Date and Time | Standardized reporting calendar information | Time-based analytics |

### 2.3 Data Flow Overview

The proposed information flow is:

1. Customers browse the digital menu.
2. Customers place food orders or submit reservation requests.
3. The system captures relevant customer, order, and reservation information.
4. Restaurant staff review and manage incoming orders and reservations.
5. Confirmed orders are made available to the kitchen dashboard.
6. Kitchen staff update food preparation statuses.
7. Payment information is recorded according to the applicable payment workflow.
8. Relevant operational data is made available for business reporting.
9. Analytical data is used to calculate business KPIs and support management decisions.

---

## 3. Proposed Operational Data Entities

The following entities represent the proposed logical operational data model.

### 3.1 Entity Overview

| Entity ID | Entity Name | Description | Primary Key |
|---|---|---|---|
| ENT-001 | Customer | Stores customer profile information | customer_id |
| ENT-002 | MenuCategory | Stores menu category details | category_id |
| ENT-003 | MenuItem | Stores food item information | menu_item_id |
| ENT-004 | RestaurantTable | Stores restaurant table details | table_id |
| ENT-005 | Staff | Stores restaurant employee information | staff_id |
| ENT-006 | FoodOrder | Stores customer order header information | order_id |
| ENT-007 | OrderItem | Stores individual items within an order | order_item_id |
| ENT-008 | Reservation | Stores table reservation information | reservation_id |
| ENT-009 | Payment | Stores payment transaction information | payment_id |
| ENT-010 | KitchenEvent | Stores kitchen processing events | kitchen_event_id |
| ENT-011 | OrderStatusHistory | Stores order status changes | status_history_id |
| ENT-012 | ReservationStatusHistory | Stores reservation status changes | reservation_history_id |

### 3.2 Entity Relationships

| Parent Entity | Child Entity | Relationship | Description |
|---|---|---|---|
| Customer | FoodOrder | One-to-Many | A customer may place multiple orders |
| Customer | Reservation | One-to-Many | A customer may create multiple reservations |
| MenuCategory | MenuItem | One-to-Many | A category may contain multiple menu items |
| FoodOrder | OrderItem | One-to-Many | An order may contain multiple order items |
| MenuItem | OrderItem | One-to-Many | A menu item may appear in multiple order items |
| RestaurantTable | Reservation | One-to-Many over time | A table may be associated with multiple reservations at different times |
| FoodOrder | Payment | One-to-Many | An order may have multiple payment records or attempts |
| FoodOrder | KitchenEvent | One-to-Many | An order may generate multiple kitchen events |
| FoodOrder | OrderStatusHistory | One-to-Many | An order may have multiple status changes |
| Reservation | ReservationStatusHistory | One-to-Many | A reservation may have multiple status changes |
| Staff | FoodOrder | One-to-Many | A staff member may process multiple orders |
| Staff | Reservation | One-to-Many | A staff member may manage multiple reservations |
| Staff | KitchenEvent | One-to-Many | A kitchen staff member may record multiple kitchen events |

**Relationship considerations:**

- A customer record may be optional for guest checkout if the business permits orders without creating a persistent customer profile.
- A reservation may initially have no assigned table until staff or the system completes table allocation.
- A payment may have multiple attempts, but successful payments and refunds must be distinguishable.
- Order and reservation history should be retained separately from the current status fields.

---

## 4. Detailed Data Dictionary

The data types below are logical, vendor-neutral examples. Final physical database types and field constraints will be determined during technical design.

### 4.1 Customer Entity

**Entity Name:** Customer  
**Primary Key:** customer_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| customer_id | BIGINT | PK | Yes | Unique customer identifier |
| customer_name | VARCHAR(150) | — | Conditional | Customer's full name |
| mobile_number | VARCHAR(20) | — | Conditional | Customer contact number |
| email_address | VARCHAR(150) | — | No | Customer email address |
| created_at | TIMESTAMP | — | Yes | Date and time customer record was created |
| updated_at | TIMESTAMP | — | No | Date and time customer record was last updated |
| is_active | BOOLEAN | — | Yes | Indicates whether the customer record is active |

**Business Rules:**

1. Each persistent customer record must have a unique customer_id.
2. Mobile number and email address must follow valid format rules when provided.
3. Guest checkout must remain possible without requiring a registered customer account.
4. Customer personal information must be protected through appropriate access controls.
5. Duplicate customer records should be identified using approved matching rules rather than relying on names alone.

### 4.2 MenuCategory Entity

**Entity Name:** MenuCategory  
**Primary Key:** category_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| category_id | BIGINT | PK | Yes | Unique menu category identifier |
| category_name | VARCHAR(100) | — | Yes | Name of the menu category |
| category_description | VARCHAR(500) | — | No | Description of the category |
| display_order | INTEGER | — | No | Sequence in which the category appears |
| is_active | BOOLEAN | — | Yes | Indicates whether the category is active |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Business Rules:**

1. Each category must have a unique identifier.
2. Category names should not be duplicated within the applicable menu.
3. Inactive categories should not appear in the customer-facing menu.
4. A category may contain multiple menu items.

### 4.3 MenuItem Entity

**Entity Name:** MenuItem  
**Primary Key:** menu_item_id  
**Foreign Key:** category_id references MenuCategory.category_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| menu_item_id | BIGINT | PK | Yes | Unique menu item identifier |
| category_id | BIGINT | FK | Yes | Associated menu category |
| item_name | VARCHAR(150) | — | Yes | Name of the food item |
| item_description | VARCHAR(500) | — | No | Description of the food item |
| cuisine_type | VARCHAR(50) | — | Yes | Cuisine classification |
| current_price | DECIMAL(10,2) | — | Yes | Current selling price |
| is_available | BOOLEAN | — | Yes | Indicates whether the item is available for ordering |
| preparation_notes | VARCHAR(500) | — | No | Additional preparation information |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Business Rules:**

1. Each menu item must belong to a valid menu category.
2. Current price must be greater than or equal to zero.
3. Unavailable items must be hidden or disabled for new orders.
4. The price applied to an order item must be retained as a transaction-time snapshot.
5. Changes to the current menu price must not retrospectively change historical order values.
6. Cuisine type should use an approved list, such as Indian, Chinese, and Continental.

**Additional Design Consideration:**

If the restaurant supports item customizations, a separate customization entity may be introduced to store options, additional charges, and selected values. The exact customization structure remains subject to menu requirements.

### 4.4 RestaurantTable Entity

**Entity Name:** RestaurantTable  
**Primary Key:** table_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| table_id | BIGINT | PK | Yes | Unique restaurant table identifier |
| table_number | VARCHAR(20) | — | Yes | Visible table number or reference |
| seating_capacity | INTEGER | — | Yes | Maximum seating capacity |
| table_status | VARCHAR(30) | — | Yes | Current operational table status |
| is_active | BOOLEAN | — | Yes | Indicates whether the table is available for use |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Business Rules:**

1. Each restaurant table must have a unique identifier.
2. Seating capacity must be a positive integer.
3. Inactive tables must not be considered available for new reservations.
4. Table availability must consider existing reservations and applicable time overlaps.
5. The restaurant is currently expected to operate approximately 20 tables; final table inventory and seating capacities require confirmation.

### 4.5 Staff Entity

**Entity Name:** Staff  
**Primary Key:** staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| staff_id | BIGINT | PK | Yes | Unique staff identifier |
| staff_name | VARCHAR(150) | — | Yes | Staff member's name |
| staff_email | VARCHAR(150) | — | No | Staff email address or login identifier |
| role_name | VARCHAR(50) | — | Yes | Assigned business role |
| is_active | BOOLEAN | — | Yes | Indicates whether the staff record is active |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Proposed Staff Roles:**

- Administrator
- Restaurant Manager
- Cashier
- Kitchen Staff
- Customer

**Business Rules:**

1. Each staff member must have a unique staff identifier.
2. Staff access must be controlled according to assigned roles.
3. Inactive staff members must not retain active operational access.
4. Passwords and authentication secrets must not be stored as plain-text fields in this analytical data model.
5. Final role permissions require an approved role-permission matrix.

### 4.6 FoodOrder Entity

**Entity Name:** FoodOrder  
**Primary Key:** order_id  
**Foreign Keys:** customer_id references Customer.customer_id; processed_by_staff_id references Staff.staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| order_id | BIGINT | PK | Yes | Unique order identifier |
| customer_id | BIGINT | FK | Conditional | Customer associated with the order |
| processed_by_staff_id | BIGINT | FK | No | Staff member responsible for processing or confirmation |
| order_reference | VARCHAR(50) | — | Yes | Customer-facing order reference |
| order_datetime | TIMESTAMP | — | Yes | Date and time order was submitted |
| ordering_mode | VARCHAR(30) | — | Yes | Dine-in or takeaway |
| order_status | VARCHAR(40) | — | Yes | Current order status |
| subtotal_amount | DECIMAL(12,2) | — | Yes | Total value of order items before applicable adjustments |
| tax_amount | DECIMAL(12,2) | — | Conditional | Applicable tax amount |
| discount_amount | DECIMAL(12,2) | — | Conditional | Applicable discount amount |
| additional_charges | DECIMAL(12,2) | — | Conditional | Other approved charges |
| total_amount | DECIMAL(12,2) | — | Yes | Final order amount |
| customer_notes | VARCHAR(500) | — | No | Customer instructions or special requests |
| confirmed_at | TIMESTAMP | — | No | Time order was confirmed |
| completed_at | TIMESTAMP | — | No | Time order was marked completed |
| cancelled_at | TIMESTAMP | — | No | Time order was cancelled, if applicable |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Proposed Order Status Values:**

| Status | Description |
|---|---|
| Placed | Order submitted by customer |
| Confirmed | Order accepted by restaurant staff |
| Preparing | Kitchen preparation has started |
| Ready for Pickup | Order is ready for customer collection or applicable handover |
| Completed | Order has been completed |
| Rejected | Order declined by restaurant staff, if rejection is supported as a separate status |
| Cancelled | Order cancelled according to the applicable cancellation process |

**Business Rules:**

1. Every order must have a unique order identifier and customer-facing reference.
2. An order must contain at least one valid order item.
3. An order must be reviewed by restaurant staff before preparation begins.
4. Only confirmed orders should be sent to the kitchen workflow.
5. Order status changes must follow approved transition rules.
6. A customer cancellation request must not automatically imply that an order has been cancelled.
7. Historical order amounts must remain consistent with the prices and charges applicable when the order was submitted.
8. The final definitions of subtotal, tax, discount, additional charges, and total amount require business confirmation.
9. The exact dine-in ordering method remains an open clarification.

### 4.7 OrderItem Entity

**Entity Name:** OrderItem  
**Primary Key:** order_item_id  
**Foreign Keys:** order_id references FoodOrder.order_id; menu_item_id references MenuItem.menu_item_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| order_item_id | BIGINT | PK | Yes | Unique order item identifier |
| order_id | BIGINT | FK | Yes | Associated order |
| menu_item_id | BIGINT | FK | Yes | Associated menu item |
| item_name_snapshot | VARCHAR(150) | — | Yes | Menu item name at the time of ordering |
| quantity | INTEGER | — | Yes | Number of units ordered |
| unit_price | DECIMAL(10,2) | — | Yes | Price per unit at order time |
| customization_details | JSON | — | No | Selected item customizations, where supported |
| item_notes | VARCHAR(500) | — | No | Item-specific instructions |
| line_total | DECIMAL(12,2) | — | Yes | Total amount for the order item |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |

**Business Rules:**

1. Each order item must reference a valid order.
2. Each order item must reference a valid menu item.
3. Quantity must be a positive integer.
4. Unit price must be greater than or equal to zero.
5. Line total should equal quantity multiplied by unit price, adjusted for any separately defined item-level charges or discounts.
6. Historical item names and prices must be preserved even when the menu changes.
7. Customization information must be captured only where the relevant feature is supported.

### 4.8 Reservation Entity

**Entity Name:** Reservation  
**Primary Key:** reservation_id  
**Foreign Keys:** customer_id references Customer.customer_id; table_id references RestaurantTable.table_id; managed_by_staff_id references Staff.staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| reservation_id | BIGINT | PK | Yes | Unique reservation identifier |
| customer_id | BIGINT | FK | Conditional | Customer associated with the reservation |
| table_id | BIGINT | FK | Conditional | Assigned restaurant table |
| managed_by_staff_id | BIGINT | FK | No | Staff member managing the reservation |
| reservation_reference | VARCHAR(50) | — | Yes | Customer-facing reservation reference |
| reservation_date | DATE | — | Yes | Date of reservation |
| reservation_start_time | TIMESTAMP | — | Yes | Scheduled reservation start |
| reservation_end_time | TIMESTAMP | — | Conditional | Scheduled reservation end |
| party_size | INTEGER | — | Yes | Number of guests |
| reservation_status | VARCHAR(40) | — | Yes | Current reservation status |
| customer_name_snapshot | VARCHAR(150) | — | Conditional | Customer name at booking time |
| customer_mobile_snapshot | VARCHAR(20) | — | Conditional | Contact number at booking time |
| special_requests | VARCHAR(500) | — | No | Additional customer requests |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |
| cancelled_at | TIMESTAMP | — | No | Cancellation timestamp, if applicable |
| checked_in_at | TIMESTAMP | — | No | Actual customer arrival or check-in time |
| no_show_marked_at | TIMESTAMP | — | No | Time reservation was marked as a no-show |

**Proposed Reservation Status Values:**

| Status | Description |
|---|---|
| Requested | Reservation request submitted |
| Confirmed | Reservation accepted |
| Modified | Reservation details updated |
| Cancelled | Reservation cancelled |
| Checked In | Customer arrived |
| No-Show | Customer did not arrive within the applicable grace period |
| Completed | Reservation visit completed |

**Business Rules:**

1. Each reservation must have a unique reservation identifier.
2. Party size must be a positive integer.
3. The proposed reservation duration is 90 minutes.
4. Customers may modify or cancel reservations up to two hours before the booking time, subject to the final approved boundary rule.
5. A 15-minute grace period is proposed before a reservation may be marked as a no-show.
6. The system must prevent overlapping table allocations where the table is already reserved for the relevant period.
7. A table should be assigned only after checking its seating capacity and availability.
8. Reservation confirmation and cancellation rules must be consistently applied.
9. The exact interpretation of the two-hour cutoff and 15-minute grace-period boundary requires confirmation.

### 4.9 Payment Entity

**Entity Name:** Payment  
**Primary Key:** payment_id  
**Foreign Key:** order_id references FoodOrder.order_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| payment_id | BIGINT | PK | Yes | Unique payment record identifier |
| order_id | BIGINT | FK | Yes | Associated order |
| payment_reference | VARCHAR(100) | — | No | Internal or external transaction reference |
| payment_method | VARCHAR(30) | — | Yes | UPI, card or cash |
| payment_status | VARCHAR(40) | — | Yes | Current payment status |
| payment_amount | DECIMAL(12,2) | — | Yes | Amount associated with the payment |
| payment_datetime | TIMESTAMP | — | No | Time payment was initiated or recorded, as defined |
| transaction_completed_at | TIMESTAMP | — | No | Time transaction reached its final outcome |
| refund_amount | DECIMAL(12,2) | — | No | Amount refunded, if applicable |
| refund_status | VARCHAR(40) | — | No | Refund processing status |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |
| updated_at | TIMESTAMP | — | No | Last update timestamp |

**Proposed Payment Methods:**

- UPI
- Debit Card
- Credit Card
- Cash at Restaurant

**Proposed Payment Status Values:**

- Initiated
- Pending
- Successful
- Failed
- Cancelled
- Partially Refunded
- Refunded

**Business Rules:**

1. Each payment record must have a unique payment identifier.
2. Payment amount must be greater than or equal to zero.
3. Payment status must follow the approved payment lifecycle.
4. Failed payment attempts must not be treated as successful revenue collection.
5. Refunds must be recorded separately from successful payment amounts.
6. Payment transaction references should be stored where available.
7. Sensitive card details, PINs, CVVs, UPI PINs, and authentication credentials must not be stored in the proposed analytical data model.
8. The exact payment capture timing and refund process require business and payment-provider clarification.

### 4.10 KitchenEvent Entity

**Entity Name:** KitchenEvent  
**Primary Key:** kitchen_event_id  
**Foreign Keys:** order_id references FoodOrder.order_id; staff_id references Staff.staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| kitchen_event_id | BIGINT | PK | Yes | Unique kitchen event identifier |
| order_id | BIGINT | FK | Yes | Associated food order |
| staff_id | BIGINT | FK | No | Staff member recording the event |
| kitchen_status | VARCHAR(40) | — | Yes | Kitchen processing status |
| event_datetime | TIMESTAMP | — | Yes | Date and time event occurred |
| event_notes | VARCHAR(500) | — | No | Additional operational notes |
| created_at | TIMESTAMP | — | Yes | Record creation timestamp |

**Business Rules:**

1. Each kitchen event must be associated with a valid order.
2. Kitchen status changes must be recorded with timestamps.
3. Only confirmed orders should enter the kitchen preparation workflow.
4. Event timestamps must be retained to support food preparation time analysis.
5. Duplicate status events should be identified and reviewed.

### 4.11 OrderStatusHistory Entity

**Entity Name:** OrderStatusHistory  
**Primary Key:** status_history_id  
**Foreign Keys:** order_id references FoodOrder.order_id; changed_by_staff_id references Staff.staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| status_history_id | BIGINT | PK | Yes | Unique status history identifier |
| order_id | BIGINT | FK | Yes | Associated order |
| previous_status | VARCHAR(40) | — | No | Previous order status |
| new_status | VARCHAR(40) | — | Yes | Newly assigned order status |
| changed_by_staff_id | BIGINT | FK | No | Staff member responsible for the change |
| change_datetime | TIMESTAMP | — | Yes | Time of status change |
| change_reason | VARCHAR(500) | — | No | Reason for the status change |

**Business Rules:**

1. Every recorded status change must reference a valid order.
2. Status history must preserve the sequence of changes.
3. The first status event may have no previous status.
4. Status changes should not be overwritten when a new status is assigned.
5. History must support investigation of order delays, cancellations, and processing issues.

### 4.12 ReservationStatusHistory Entity

**Entity Name:** ReservationStatusHistory  
**Primary Key:** reservation_history_id  
**Foreign Keys:** reservation_id references Reservation.reservation_id; changed_by_staff_id references Staff.staff_id

| Field Name | Logical Data Type | Key | Mandatory | Description |
|---|---|---|---|---|
| reservation_history_id | BIGINT | PK | Yes | Unique reservation history identifier |
| reservation_id | BIGINT | FK | Yes | Associated reservation |
| previous_status | VARCHAR(40) | — | No | Previous reservation status |
| new_status | VARCHAR(40) | — | Yes | Newly assigned reservation status |
| changed_by_staff_id | BIGINT | FK | No | Staff member responsible for the change |
| change_datetime | TIMESTAMP | — | Yes | Time of status change |
| change_reason | VARCHAR(500) | — | No | Reason for status change |

**Business Rules:**

1. Every history record must reference a valid reservation.
2. Reservation status changes must be recorded chronologically.
3. No-show changes must retain the time at which the status was assigned.
4. Historical records must not be deleted merely because the current reservation status changes.

---

## 5. Proposed Operational Data Model

### 5.1 Relationship Overview

The proposed logical relationship structure is:

```text
Customer
   |
   | 1:M
   |
   +---------------- FoodOrder
   |                     |
   |                     | 1:M
   |                     |
   |                  OrderItem
   |                     |
   |                     | M:1
   |                     |
   |                  MenuItem
   |                     |
   |                     | M:1
   |                     |
   |                MenuCategory
   |
   +---------------- Reservation
   |                     |
   |                     | M:1
   |                     |
   |               RestaurantTable
   |
   |
FoodOrder
   |
   +---- Payment
   |
   +---- KitchenEvent
   |
   +---- OrderStatusHistory

Reservation
   |
   +---- ReservationStatusHistory

Staff
   |
   +---- FoodOrder
   |
   +---- Reservation
   |
   +---- KitchenEvent
```

### 5.2 Primary Key and Foreign Key Standards

**Primary Key (PK):**

- Uniquely identifies each record in an entity.
- Must not contain duplicate values.
- Must not be null.
- Should remain stable throughout the record lifecycle.

**Foreign Key (FK):**

- Establishes a relationship between two entities.
- Must reference a valid parent record when populated.
- Supports referential integrity.
- Must not contain references to deleted or nonexistent parent records.

### 5.3 Proposed Referential Integrity Rules

| Rule ID | Entity | Validation Rule |
|---|---|---|
| RI-001 | FoodOrder | customer_id must reference an existing customer when populated |
| RI-002 | OrderItem | order_id must reference an existing food order |
| RI-003 | OrderItem | menu_item_id must reference an existing menu item |
| RI-004 | MenuItem | category_id must reference an existing menu category |
| RI-005 | Reservation | customer_id must reference an existing customer when populated |
| RI-006 | Reservation | table_id must reference an existing restaurant table when assigned |
| RI-007 | Payment | order_id must reference an existing food order |
| RI-008 | KitchenEvent | order_id must reference an existing food order |
| RI-009 | OrderStatusHistory | order_id must reference an existing food order |
| RI-010 | ReservationStatusHistory | reservation_id must reference an existing reservation |
| RI-011 | FoodOrder | processed_by_staff_id must reference an existing staff record when populated |
| RI-012 | KitchenEvent | staff_id must reference an existing staff record when populated |

---

## 6. Proposed Analytical Data Model

### 6.1 Purpose

The analytical data model is intended to organize operational information into a structure suitable for business intelligence and reporting.

It may support reporting tools such as Power BI and enable management to review sales, orders, reservations, payment performance, and operational efficiency.

The final analytical architecture and refresh mechanism will be determined during solution design.

### 6.2 Proposed Fact Tables

| Fact Table | Grain – One Row Represents | Main Measures |
|---|---|---|
| FactOrders | One food order | Order count, subtotal, total amount, discount and charges |
| FactOrderItems | One order line item | Quantity, unit price, line total |
| FactPayments | One payment transaction or attempt | Payment amount, successful amount, refund amount |
| FactReservations | One reservation record | Party size, reserved duration, reservation count |
| FactKitchenEvents | One kitchen processing event | Event count and processing timestamps |

**Important:** FactOrders and FactOrderItems have different grains. Order-level amounts must not be summed from a joined order-item dataset without appropriate aggregation, because this could duplicate order-level values.

### 6.3 Proposed Dimension Tables

| Dimension Table | Description | Example Attributes |
|---|---|---|
| DimDate | Calendar reporting information | Date, day, month, quarter, year |
| DimTime | Time reporting information | Hour, minute, time period |
| DimCustomer | Customer reporting attributes | Customer identifier, customer segment |
| DimMenuItem | Menu item information | Item name, category, cuisine |
| DimOrderingMode | Ordering mode classification | Dine-in, takeaway |
| DimPaymentMethod | Payment method classification | UPI, debit card, credit card, cash |
| DimOrderStatus | Order status classification | Placed, Confirmed, Preparing, Completed |
| DimReservationStatus | Reservation status classification | Confirmed, Cancelled, No-Show |
| DimTable | Restaurant table information | Table number, seating capacity |
| DimStaff | Staff reporting attributes | Staff identifier, role |

### 6.4 Proposed Star Schema Relationships

The analytical model may use a star-schema approach:

1. FactOrders connects to relevant date, time, customer, ordering mode, status, and staff dimensions.
2. FactOrderItems connects to menu item and order-related dimensions.
3. FactPayments connects to payment method, date, time, and order dimensions.
4. FactReservations connects to reservation date, time, customer, table, and reservation status dimensions.
5. FactKitchenEvents connects to order, staff, date, time, and kitchen status dimensions.

**Design Considerations:**

- Dimension tables should use appropriate surrogate keys where required.
- Operational identifiers should be retained as business keys for traceability.
- Historical changes to important reporting attributes should be handled through an agreed history strategy.
- Reservation and kitchen duration measures must be calculated from clearly defined timestamps.
- The final model must prevent double-counting when multiple fact tables are used together.

---

## 7. Source-to-Target Data Mapping

### 7.1 Mapping Purpose

Source-to-target mapping defines how operational data fields are expected to populate analytical reporting fields.

It provides a reference for developers, data engineers, and BI developers when designing data extraction, transformation, and loading processes.

The mappings below are proposed and subject to technical validation.

### 7.2 Order Data Mapping

| Source Entity | Source Field | Target Entity | Target Field | Transformation / Mapping Rule |
|---|---|---|---|---|
| FoodOrder | order_id | FactOrders | order_id | Direct mapping |
| FoodOrder | order_datetime | FactOrders | order_datetime | Direct mapping |
| FoodOrder | order_datetime | FactOrders | order_date_key | Convert to reporting date key |
| FoodOrder | customer_id | FactOrders | customer_key | Lookup customer dimension |
| FoodOrder | ordering_mode | FactOrders | ordering_mode_key | Lookup ordering mode dimension |
| FoodOrder | order_status | FactOrders | order_status_key | Lookup order status dimension |
| FoodOrder | subtotal_amount | FactOrders | subtotal_amount | Direct mapping after validation |
| FoodOrder | tax_amount | FactOrders | tax_amount | Direct mapping where available |
| FoodOrder | discount_amount | FactOrders | discount_amount | Direct mapping where available |
| FoodOrder | total_amount | FactOrders | total_amount | Direct mapping after business-rule validation |
| OrderItem | order_item_id | FactOrderItems | order_item_id | Direct mapping |
| OrderItem | order_id | FactOrderItems | order_id | Direct mapping |
| OrderItem | menu_item_id | FactOrderItems | menu_item_key | Lookup menu item dimension |
| OrderItem | quantity | FactOrderItems | quantity | Direct mapping |
| OrderItem | unit_price | FactOrderItems | unit_price | Direct mapping |
| OrderItem | line_total | FactOrderItems | line_total | Direct mapping after calculation validation |

### 7.3 Reservation Data Mapping

| Source Entity | Source Field | Target Entity | Target Field | Transformation / Mapping Rule |
|---|---|---|---|---|
| Reservation | reservation_id | FactReservations | reservation_id | Direct mapping |
| Reservation | reservation_date | FactReservations | reservation_date_key | Convert to date key |
| Reservation | reservation_start_time | FactReservations | reservation_start_time | Direct mapping |
| Reservation | reservation_end_time | FactReservations | reservation_end_time | Direct mapping where populated |
| Reservation | customer_id | FactReservations | customer_key | Lookup customer dimension |
| Reservation | table_id | FactReservations | table_key | Lookup table dimension |
| Reservation | party_size | FactReservations | party_size | Direct mapping |
| Reservation | reservation_status | FactReservations | reservation_status_key | Lookup reservation status dimension |
| Reservation | checked_in_at | FactReservations | checked_in_at | Direct mapping |
| Reservation | no_show_marked_at | FactReservations | no_show_marked_at | Direct mapping |

### 7.4 Payment Data Mapping

| Source Entity | Source Field | Target Entity | Target Field | Transformation / Mapping Rule |
|---|---|---|---|---|
| Payment | payment_id | FactPayments | payment_id | Direct mapping |
| Payment | order_id | FactPayments | order_id | Direct mapping |
| Payment | payment_method | FactPayments | payment_method_key | Lookup payment method dimension |
| Payment | payment_status | FactPayments | payment_status | Direct mapping |
| Payment | payment_amount | FactPayments | payment_amount | Direct mapping |
| Payment | payment_datetime | FactPayments | payment_datetime | Direct mapping |
| Payment | refund_amount | FactPayments | refund_amount | Direct mapping where available |
| Payment | refund_status | FactPayments | refund_status | Direct mapping where available |

### 7.5 Kitchen Data Mapping

| Source Entity | Source Field | Target Entity | Target Field | Transformation / Mapping Rule |
|---|---|---|---|---|
| KitchenEvent | kitchen_event_id | FactKitchenEvents | kitchen_event_id | Direct mapping |
| KitchenEvent | order_id | FactKitchenEvents | order_id | Direct mapping |
| KitchenEvent | staff_id | FactKitchenEvents | staff_key | Lookup staff dimension |
| KitchenEvent | kitchen_status | FactKitchenEvents | kitchen_status | Standardize approved status values |
| KitchenEvent | event_datetime | FactKitchenEvents | event_datetime | Direct mapping |
| KitchenEvent | event_datetime | FactKitchenEvents | event_date_key | Convert to date key |

### 7.6 Dimension Data Mapping

| Source Entity | Source Field | Target Dimension | Target Attribute | Transformation / Mapping Rule |
|---|---|---|---|---|
| Customer | customer_id | DimCustomer | customer_business_key | Direct mapping |
| Customer | customer_name | DimCustomer | customer_name | Apply privacy and access rules |
| MenuItem | menu_item_id | DimMenuItem | menu_item_business_key | Direct mapping |
| MenuItem | item_name | DimMenuItem | item_name | Standardize text |
| MenuItem | cuisine_type | DimMenuItem | cuisine_type | Map to approved cuisine values |
| MenuCategory | category_name | DimMenuItem | category_name | Lookup associated category |
| RestaurantTable | table_id | DimTable | table_business_key | Direct mapping |
| RestaurantTable | table_number | DimTable | table_number | Direct mapping |
| RestaurantTable | seating_capacity | DimTable | seating_capacity | Direct mapping |
| Staff | staff_id | DimStaff | staff_business_key | Direct mapping |
| Staff | role_name | DimStaff | staff_role | Standardize approved role values |
| FoodOrder | ordering_mode | DimOrderingMode | ordering_mode | Standardize dine-in/takeaway values |
| Payment | payment_method | DimPaymentMethod | payment_method | Standardize payment method values |

---

## 8. KPI-to-Data-Field Mapping

The following mapping connects the proposed data model with the 15 KPIs defined in the Business KPI Framework and Metrics Definition document.

| KPI ID | KPI Name | Primary Data Entities | Required Fields |
|---|---|---|---|
| KPI-001 | Total Orders | FoodOrder | order_id, order_datetime, order_status |
| KPI-002 | Online Order Percentage | FoodOrder | order_id, ordering_mode, order_datetime, order_status |
| KPI-003 | Average Order Value | FoodOrder | order_id, total_amount, order_status |
| KPI-004 | Average Order Confirmation Time | FoodOrder, OrderStatusHistory | order_datetime, confirmed_at, order status timestamps |
| KPI-005 | Order Cancellation Rate | FoodOrder, OrderStatusHistory | order_id, order_status, cancelled_at |
| KPI-006 | Reservation Conflict Rate | Reservation, RestaurantTable | reservation_id, table_id, reservation_start_time, reservation_end_time |
| KPI-007 | Reservation No-Show Rate | Reservation, ReservationStatusHistory | reservation_id, reservation_status, no_show_marked_at |
| KPI-008 | Reservation Utilization Rate | Reservation, RestaurantTable | table_id, reservation_start_time, reservation_end_time, seating_capacity, is_active |
| KPI-009 | Average Food Preparation Time | FoodOrder, KitchenEvent | order_id, confirmed_at, kitchen status timestamps |
| KPI-010 | On-Time Order Readiness Rate | FoodOrder, KitchenEvent | order_id, expected_ready_time, actual_ready_time, order status timestamps |
| KPI-011 | Customer Satisfaction Score | Customer, FoodOrder, CustomerFeedback (proposed) | feedback_score, feedback_datetime, customer_id, order_id |
| KPI-012 | Customer Order Completion Rate | FoodOrder, OrderStatusHistory | order_id, order_status, completed_at |
| KPI-013 | Total Sales Revenue | FoodOrder, Payment | total_amount, payment_amount, payment_status, refund_amount |
| KPI-014 | Payment Success Rate | Payment | payment_id, payment_status, payment_datetime |
| KPI-015 | Daily Order Trend | FoodOrder, DimDate | order_id, order_datetime, order_status |

### 8.1 Additional Data Requirements for KPI Calculation

Some KPIs require data not fully represented in the current operational entities.

| KPI ID | Additional Requirement | Reason |
|---|---|---|
| KPI-006 | Confirmed table allocation and reservation overlap rules | Needed to identify actual reservation conflicts |
| KPI-008 | Approved operating hours and table availability intervals | Needed to calculate available table-minutes |
| KPI-010 | Expected readiness time or agreed readiness target | Needed to calculate on-time readiness |
| KPI-011 | Customer feedback entity and approved rating scale | Needed to calculate customer satisfaction |
| KPI-013 | Approved revenue, payment and refund definitions | Needed to avoid overstating collected revenue |
| KPI-014 | Clear distinction between payment attempts and final transactions | Needed for an accurate success-rate denominator |

**Note:** CustomerFeedback is a proposed additional entity. It is not part of the initial operational entity list and must be confirmed if customer satisfaction reporting is required.

---

## 9. Data Validation Rules

### 9.1 General Data Validation

| Validation ID | Data Area | Validation Rule | Expected Outcome |
|---|---|---|---|
| DV-001 | Primary Keys | Primary key values must be unique | No duplicate primary keys |
| DV-002 | Mandatory Fields | Mandatory fields must not be null | Required information is captured |
| DV-003 | Foreign Keys | Foreign keys must reference valid records | Referential integrity maintained |
| DV-004 | Timestamps | End timestamps must not precede start timestamps | Chronologically valid records |
| DV-005 | Numeric Fields | Quantity and capacity values must be positive where required | Invalid negative values rejected |
| DV-006 | Financial Fields | Financial values must use approved decimal precision | Consistent monetary values |
| DV-007 | Status Fields | Status values must belong to approved lists | No unrecognized statuses |
| DV-008 | Date Fields | Business dates must follow the approved operating timezone | Consistent reporting periods |
| DV-009 | Duplicate Records | Duplicate business references must be identified | Duplicate records investigated |
| DV-010 | Historical Data | Historical transactions must retain original transaction values | Accurate historical reporting |

### 9.2 Order Validation

1. An order must contain at least one order item.
2. Each order item must reference a valid menu item.
3. Quantity must be greater than zero.
4. Unit price must be non-negative.
5. The order total must reconcile with its applicable components.
6. Unavailable menu items must not be accepted for new orders.
7. Order status changes must follow approved transition rules.
8. Order confirmation and kitchen preparation timestamps must be captured consistently.

### 9.3 Reservation Validation

1. Reservation party size must be greater than zero.
2. Reservation date and time must be valid.
3. Reservation end time must be later than start time.
4. Proposed reservation duration should be 90 minutes unless an approved exception applies.
5. Assigned table capacity must support the reservation party size.
6. Conflicting table allocations must be identified.
7. The two-hour modification/cancellation cutoff must follow the approved boundary rule.
8. No-show status must only be assigned after the approved grace period.
9. Cancelled reservations must not be counted as active confirmed reservations.

### 9.4 Payment Validation

1. Payment records must be linked to valid orders.
2. Payment amounts must be non-negative.
3. Successful, failed, pending, and refunded transactions must be distinguishable.
4. Failed transactions must not be counted as successful collections.
5. Refund values must not exceed the approved refundable amount.
6. Duplicate payment references must be investigated.
7. Cash payments must be distinguishable from digital payments.

### 9.5 Menu Validation

1. Every menu item must have a valid category.
2. Item prices must be non-negative.
3. Item names should be populated.
4. Inactive or unavailable items must not be offered for new orders.
5. Historical order prices must remain unchanged after menu price updates.

---

## 10. Data Quality and Transformation Considerations

### 10.1 Data Quality Dimensions

| Dimension | Description | DineEase Example |
|---|---|---|
| Accuracy | Data correctly represents the business event | Correct order amount |
| Completeness | Required information is available | Order contains required item details |
| Consistency | Values remain consistent across related records | Same order reference across order and payment records |
| Validity | Data follows defined rules and formats | Valid reservation date and party size |
| Uniqueness | Duplicate records are minimized | Unique payment transaction reference |
| Timeliness | Data is captured and available when required | Order status updated promptly |

### 10.2 Proposed Data Transformation Activities

| Activity | Description | Example |
|---|---|---|
| Data Extraction | Retrieve relevant operational data | Extract order records |
| Data Cleaning | Correct or flag invalid values | Identify missing order status |
| Data Standardization | Apply consistent formats | Standardize payment method names |
| Data Validation | Apply business and technical rules | Validate order totals |
| Data Enrichment | Add useful reporting attributes | Derive month and year from order date |
| Data Integration | Combine related datasets | Join order and payment information |
| Data Aggregation | Calculate reporting measures | Daily order count |
| Data Loading | Populate analytical structures | Load FactOrders |

### 10.3 Historical Data Handling

The analytical solution should preserve relevant historical transaction information.

Examples include:

- Original menu item name and price at the time of order.
- Original order amount and transaction status.
- Historical reservation status changes.
- Payment attempt and refund history.
- Kitchen processing timestamps.

Historical records should not be silently overwritten when current operational information changes.

---

## 11. Data Ownership and Governance

### 11.1 Proposed Data Ownership

| Data Domain | Proposed Business Owner | Supporting Role |
|---|---|---|
| Customer Data | Restaurant Manager | Cashier |
| Menu Data | Restaurant Manager | Administrator |
| Order Data | Restaurant Manager | Cashier |
| Reservation Data | Restaurant Manager | Cashier |
| Payment Data | Restaurant Manager | Cashier |
| Kitchen Data | Restaurant Manager | Kitchen Staff |
| Staff Data | Restaurant Owner / Administrator | Restaurant Manager |
| Analytical Data | Restaurant Owner / Management | Business Analyst / BI Team |

These ownership assignments are proposed and require confirmation by the relevant business stakeholders.

### 11.2 Governance Principles

1. **Data Accuracy:** Business information must be captured correctly.
2. **Data Ownership:** Each data domain must have an accountable owner.
3. **Data Security:** Sensitive information must be protected from unauthorized access.
4. **Data Consistency:** Standardized formats and approved values must be used.
5. **Data Traceability:** Important changes should be auditable.
6. **Data Retention:** Records must be retained according to applicable business and legal requirements.
7. **Data Minimization:** Only information required for business operations and reporting should be collected.
8. **Access Control:** Data access must be granted according to role and business responsibility.

### 11.3 Proposed Access Considerations

| Role | Customer Data | Order Data | Reservation Data | Payment Data | Reports |
|---|---|---|---|---|---|
| Administrator | Authorized access | Full operational access | Full operational access | Authorized access | Full access |
| Restaurant Manager | Operational access | Full management access | Full management access | Management access | Full access |
| Cashier | Limited operational access | Create/review as authorized | Create/review as authorized | Record/review as authorized | Limited access |
| Kitchen Staff | No general access | Kitchen-relevant order details | No general access | No general access | Kitchen-relevant operational information |
| Customer | Own information only | Own orders only | Own reservations only | Own payment information | No internal reports |

Final permissions must be defined and approved in the role-permission matrix.

### 11.4 Privacy and Security Considerations

- Customer contact details should only be available to authorized roles.
- Payment card credentials and authentication secrets must not be stored in analytical datasets.
- Reporting datasets should avoid unnecessary personal identifiers.
- Access to customer information should be logged where appropriate.
- Data retention and deletion policies must comply with applicable legal and business requirements.
- Any data sharing with external payment or notification providers must follow approved integration and security practices.

---

## 12. Data Refresh and Reporting Considerations

### 12.1 Proposed Data Refresh Requirements

| Data Area | Proposed Refresh Frequency | Business Reason |
|---|---|---|
| Orders | Near real-time or frequent refresh | Monitor current order activity |
| Order Status | Near real-time or frequent refresh | Track order progress |
| Reservations | Frequent refresh | Monitor table availability |
| Payments | Frequent refresh | Support payment monitoring and reconciliation |
| Menu | On change or scheduled refresh | Reflect current menu information |
| Kitchen Events | Frequent refresh | Monitor food preparation |
| Historical Reports | Daily refresh | Management reporting and trend analysis |

These frequencies are preliminary requirements, not confirmed technical service levels.

### 12.2 Reporting Considerations

The analytical model should support:

- Daily sales reporting.
- Order summaries.
- Reservation reports.
- Ordering mode analysis.
- Menu item performance.
- Payment method analysis.
- Order cancellation analysis.
- Kitchen preparation performance.
- Reservation no-show analysis.
- Customer satisfaction reporting, if feedback collection is approved.

### 12.3 Reporting Timezone

The proposed business reporting timezone is **Asia/Kolkata (IST)** because the restaurant operates in Pune, India.

The final technical design should ensure that timestamps are stored and interpreted consistently, with reporting periods calculated using the approved business timezone.

---

## 13. Assumptions and Dependencies

### 13.1 Assumptions

| Assumption ID | Assumption | Impact |
|---|---|---|
| ASM-DA-001 | DineEase will support one restaurant outlet initially | Data model does not require multi-outlet reporting as a baseline |
| ASM-DA-002 | Each order will have a unique identifier | Supports transaction tracking |
| ASM-DA-003 | Each reservation will have a unique identifier | Supports reservation tracking |
| ASM-DA-004 | Historical order values will be retained | Supports accurate historical analysis |
| ASM-DA-005 | Staff access will be role-based | Supports data security |
| ASM-DA-006 | The analytical model will use operational data as its primary source | Supports consistent reporting |
| ASM-DA-007 | The proposed logical model will be reviewed before technical implementation | Prevents unapproved database assumptions |

### 13.2 Dependencies

| Dependency ID | Dependency | Responsible Area |
|---|---|---|
| DEP-DA-001 | Approval of business KPI definitions | Business Stakeholders |
| DEP-DA-002 | Confirmation of dine-in ordering method | Restaurant Owner / Management |
| DEP-DA-003 | Confirmation of table inventory and capacity | Restaurant Management |
| DEP-DA-004 | Confirmation of payment and refund rules | Restaurant Management / Payment Integration Team |
| DEP-DA-005 | Confirmation of order status transition rules | Restaurant Management / Development Team |
| DEP-DA-006 | Final database design | Development / Database Team |
| DEP-DA-007 | Data integration and refresh design | Development / Data Team |
| DEP-DA-008 | Role and permission approval | Restaurant Owner / Administrator |

---

## 14. Open Data-Related Clarifications

The following items require business or technical confirmation before the data model can be finalized.

| Clarification ID | Clarification Required | Reason | Priority |
|---|---|---|---|
| ODC-001 | Will dine-in orders use advance online ordering, QR code ordering at the table, or both? | Determines ordering and table-reference data requirements | High |
| ODC-002 | What are the final table numbers and seating capacities? | Required for reservation allocation and utilization | High |
| ODC-003 | What are the restaurant operating hours and reservation time slots? | Required for reservation availability calculations | High |
| ODC-004 | Is the two-hour reservation modification/cancellation cutoff inclusive or exclusive? | Required for boundary validation | High |
| ODC-005 | Is the 15-minute no-show grace period inclusive at the exact boundary? | Required for consistent no-show calculation | High |
| ODC-006 | When should digital payments be captured or considered successful? | Required for payment and revenue reporting | High |
| ODC-007 | What are the cancellation and refund rules? | Required for accurate payment and revenue calculations | High |
| ODC-008 | How should revenue be defined for management reporting? | Required to distinguish order value, paid amount and net revenue | High |
| ODC-009 | What is the approved order cancellation and rejection status lifecycle? | Required for consistent order history and reporting | Medium |
| ODC-010 | Which notification channels will be supported? | May introduce notification event data | Medium |
| ODC-011 | Will customer feedback or ratings be collected? | Required to support Customer Satisfaction Score | Medium |
| ODC-012 | What is the required data retention period? | Required for privacy and governance planning | Medium |
| ODC-013 | How should guest customer identity be managed across repeat orders? | Required for customer-level reporting | Medium |
| ODC-014 | What are the approved reporting fields and filters? | Required for final analytical model design | Medium |

---

## 15. Risks and Mitigation

| Risk ID | Risk | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| RSK-DA-001 | Incomplete data capture | Incorrect reporting | Define mandatory fields and validation rules |
| RSK-DA-002 | Duplicate customer or payment records | Incorrect counts and reconciliation | Introduce duplicate detection and unique references |
| RSK-DA-003 | Inconsistent order status updates | Incorrect operational KPIs | Define controlled status transitions |
| RSK-DA-004 | Incorrect timestamp capture | Inaccurate duration calculations | Standardize timestamp handling |
| RSK-DA-005 | Unclear revenue definitions | Misleading financial reports | Obtain approved financial calculation rules |
| RSK-DA-006 | Incorrect table allocation data | Reservation conflicts | Validate table capacity and time overlaps |
| RSK-DA-007 | Uncontrolled access to personal data | Privacy and security exposure | Apply role-based access and data minimization |
| RSK-DA-008 | Incorrect joins between fact tables | Double-counting of measures | Define fact table grain and validate relationships |
| RSK-DA-009 | Missing historical transaction values | Inaccurate trend analysis | Preserve transaction-time snapshots |
| RSK-DA-010 | Unclear customer feedback requirements | KPI-011 cannot be calculated reliably | Confirm feedback collection requirements |

---

## 16. Review and Approval

### 16.1 Review Participants

| Role | Responsibility | Review Status |
|---|---|---|
| Business Analyst | Prepare and maintain the data dictionary and mapping | Prepared |
| Restaurant Owner / Sponsor | Review business data requirements | Pending |
| Restaurant Manager | Validate operational data requirements | Pending |
| Development Team | Review logical model and technical feasibility | Pending |
| Database / Data Team | Review data structures and mapping | Pending |
| BI / Reporting Team | Review analytical model and KPI mapping | Pending |

### 16.2 Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Restaurant Owner / Sponsor | Mr. Amit Mehta | Pending Review | — |
| Restaurant Manager | To Be Confirmed | Pending Review | — |
| Technical Representative | To Be Confirmed | Pending Review | — |

### 16.3 Document Status

**Current Status:** Proposed – Pending Review

This document provides the proposed logical data dictionary, operational entity relationships, analytical model, and source-to-target mapping requirements.

The data structures, transformation rules, and reporting definitions must be reviewed by the relevant business and technical stakeholders before they are treated as approved implementation specifications.

---

## 17. Conclusion

The proposed DineEase data dictionary and mapping framework establishes a structured foundation for capturing, organizing, validating, and analyzing restaurant business information.

It connects operational entities such as customers, orders, menu items, reservations, payments, and kitchen events with the analytical structures required for business reporting.

The document also establishes data validation rules, relationship definitions, governance considerations, and KPI mappings to support consistent reporting.

The next stage should focus on defining data quality assessment, monitoring, ownership, and governance controls to improve the reliability of the proposed analytical solution.

---

**Document End**