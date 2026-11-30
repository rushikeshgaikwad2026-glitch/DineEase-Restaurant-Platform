# DineEase – Sprint 2 Backlog

**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Organization:** TechBridge Solutions  
**Client:** The Urban Tadka  
**Sprint ID:** SPRINT-02  
**Sprint Name:** Online Ordering and Kitchen Operations  
**Sprint Duration:** 16 November 2026 – 27 November 2026  
**Prepared By:** Mr. Rushikesh Gaikwad (BA)  
**Document Date:** 14 November 2026  
**Document Type:** Sprint Backlog

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define the proposed Sprint 2 backlog for the DineEase project.

It translates the selected Product Backlog items into smaller, actionable development and testing tasks.

The document establishes:

- Sprint objective and scope.
- Selected backlog items and user stories.
- Task breakdown and responsible roles.
- Acceptance criteria references.
- Dependencies and open clarifications.
- Testing considerations.
- Sprint completion criteria.

### 1.2 Sprint Overview

| Parameter | Details |
|---|---|
| Sprint ID | SPRINT-02 |
| Sprint Name | Online Ordering and Kitchen Operations |
| Start Date | 16 November 2026 |
| End Date | 27 November 2026 |
| Duration | 2 weeks |
| Sprint Goal | Enable customers to submit food orders and support restaurant and kitchen staff in processing them. |
| Selected Backlog Items | 8 |
| Estimation Method | To be agreed by the delivery team |
| Sprint Status | Proposed planning baseline |

## 2. Sprint Goal

Enable customers to browse selected food items, submit orders through guest checkout, and receive order-status updates.

Provide restaurant staff with the ability to review, confirm, or reject incoming orders and enable kitchen staff to view confirmed orders and update food preparation statuses.

The Sprint aims to establish an end-to-end online ordering workflow from customer order submission to kitchen preparation and order tracking.

## 3. Sprint Scope

### 3.1 Selected Product Backlog Items

| Backlog ID | User Story ID | Backlog Item | Priority |
|---|---|---|---|
| PB-003 | US-003 | Place Food Order | Must Have |
| PB-004 | US-004 | Guest Checkout | Must Have |
| PB-005 | US-005 | Select Ordering Mode | Must Have |
| PB-012 | US-012 | Review Incoming Orders | Must Have |
| PB-013 | US-013 | Confirm or Reject Orders | Must Have |
| PB-006 | US-006 | Track Order Status | Must Have |
| PB-017 | US-017 | View Confirmed Kitchen Orders | Must Have |
| PB-018 | US-018 | Update Food Preparation Status | Must Have |

### 3.2 Scope Inclusions

The Sprint includes:

1. Customer food-item selection and order creation.
2. Cart and order summary functionality.
3. Guest checkout without mandatory registration.
4. Dine-in and takeaway ordering-mode selection, subject to clarification of the dine-in workflow.
5. Incoming order review by authorized restaurant staff.
6. Order confirmation and rejection.
7. Dedicated kitchen order visibility.
8. Food preparation status updates.
9. Customer-facing order tracking.
10. Functional and integration testing of the ordering workflow.

### 3.3 Scope Exclusions

The following are outside the planned scope of this Sprint:

- Table reservation management.
- Payment gateway integration and payment capture.
- Refund processing.
- Home delivery functionality.
- Advanced business reporting.
- Reservation cancellation and no-show management.

These capabilities are addressed in other planned project iterations or remain subject to further business clarification.

## 4. User Stories and Acceptance Criteria References

### 4.1 PB-003 – Place Food Order

**User Story:** US-003

**Description:** Enable customers to select food items, review their order, and submit it.

**Acceptance Criteria References:** AC-003.1 to AC-003.5

**Planned Tasks:**

- S2-T001: Review food-ordering requirements and business rules.
- S2-T002: Define the customer order-selection workflow.
- S2-T003: Design the cart and order summary interface.
- S2-T004: Implement adding food items to the cart.
- S2-T005: Implement quantity selection and applicable customizations.
- S2-T006: Implement order summary calculations.
- S2-T007: Implement order submission functionality.
- S2-T008: Validate submitted order details and item availability.

### 4.2 PB-004 – Guest Checkout

**User Story:** US-004

**Description:** Allow customers to place orders without mandatory account registration.

**Acceptance Criteria References:** AC-004.1 to AC-004.3

**Planned Tasks:**

- S2-T009: Identify the customer information required for guest checkout.
- S2-T010: Design the guest checkout form.
- S2-T011: Implement guest customer detail entry.
- S2-T012: Validate mandatory checkout fields.
- S2-T013: Integrate guest checkout with the order submission workflow.

### 4.3 PB-005 – Select Ordering Mode

**User Story:** US-005

**Description:** Allow customers to select dine-in or takeaway ordering modes.

**Acceptance Criteria References:** AC-005.1 to AC-005.3

**Planned Tasks:**

- S2-T014: Review dine-in and takeaway business requirements.
- S2-T015: Document the ordering-mode selection workflow.
- S2-T016: Design the ordering-mode selection interface.
- S2-T017: Implement takeaway mode selection.
- S2-T018: Implement the agreed dine-in ordering-mode behavior, subject to business clarification.
- S2-T019: Validate ordering-mode information in the submitted order.

**Open Clarification:** The final dine-in approach remains unresolved. The business must clarify whether dine-in orders will use advance ordering, QR-code ordering at the table, or both.

The dine-in implementation must not be finalized until this decision is available. Takeaway functionality can be developed independently where dependencies permit.

### 4.4 PB-012 – Review Incoming Orders

**User Story:** US-012

**Description:** Provide restaurant managers with a centralized view of incoming orders and their details.

**Acceptance Criteria References:** AC-012.1 to AC-012.3

**Planned Tasks:**

- S2-T020: Define the incoming order dashboard requirements.
- S2-T021: Design the staff order-management interface.
- S2-T022: Implement the incoming order list.
- S2-T023: Implement order-detail viewing.
- S2-T024: Configure access for authorized restaurant staff.

### 4.5 PB-013 – Confirm or Reject Orders

**User Story:** US-013

**Description:** Allow authorized staff to confirm or reject submitted orders.

**Acceptance Criteria References:** AC-013.1 to AC-013.4

**Planned Tasks:**

- S2-T025: Define order confirmation and rejection rules.
- S2-T026: Define order status transitions for staff actions.
- S2-T027: Implement order confirmation functionality.
- S2-T028: Implement order rejection functionality.
- S2-T029: Validate that only authorized staff can perform these actions.
- S2-T030: Verify order status changes after confirmation or rejection.

### 4.6 PB-006 – Track Order Status

**User Story:** US-006

**Description:** Allow customers to view the latest status of their submitted orders.

**Acceptance Criteria References:** AC-006.1 to AC-006.3

**Planned Tasks:**

- S2-T031: Define customer-facing order status requirements.
- S2-T032: Design the order tracking interface.
- S2-T033: Implement retrieval of order status information.
- S2-T034: Display the latest saved order status to customers.
- S2-T035: Validate status visibility and order-reference association.

### 4.7 PB-017 – View Confirmed Kitchen Orders

**User Story:** US-017

**Description:** Display confirmed orders on a dedicated kitchen dashboard.

**Acceptance Criteria References:** AC-017.1 to AC-017.3

**Planned Tasks:**

- S2-T036: Define kitchen dashboard information requirements.
- S2-T037: Design the kitchen order dashboard.
- S2-T038: Implement display of confirmed orders.
- S2-T039: Display relevant order details for kitchen staff.
- S2-T040: Configure kitchen staff access permissions.
- S2-T041: Validate that unconfirmed or rejected orders are not presented as confirmed kitchen orders.

### 4.8 PB-018 – Update Food Preparation Status

**User Story:** US-018

**Description:** Allow kitchen staff to update order preparation statuses.

**Acceptance Criteria References:** AC-018.1 to AC-018.3

**Planned Tasks:**

- S2-T042: Define kitchen preparation status rules.
- S2-T043: Implement preparation status update functionality.
- S2-T044: Implement status transitions for applicable orders.
- S2-T045: Synchronize saved kitchen status updates with order records.
- S2-T046: Validate customer-facing status updates.
- S2-T047: Test the kitchen-to-customer order tracking workflow.

## 5. Task Allocation

The following table identifies the proposed task ownership by delivery role.

| Task ID Range | Work Area | Responsible Role |
|---|---|---|
| S2-T001 to S2-T008 | Customer Order Creation | Development Team |
| S2-T009 to S2-T013 | Guest Checkout | Development Team |
| S2-T014 to S2-T019 | Ordering Mode Selection | BA / Development Team |
| S2-T020 to S2-T024 | Incoming Order Management | Development Team |
| S2-T025 to S2-T030 | Order Confirmation and Rejection | Development Team |
| S2-T031 to S2-T035 | Order Tracking | Development Team |
| S2-T036 to S2-T041 | Kitchen Dashboard | Development Team |
| S2-T042 to S2-T047 | Preparation Status Management | Development Team |

The QA Team will prepare and execute relevant test scenarios across the Sprint deliverables.

The Business Analyst will support requirement clarification, acceptance criteria reviews, and requirement traceability.

## 6. Sprint Dependencies

| Dependency ID | Dependency Description | Impacted Backlog Items | Required Action |
|---|---|---|---|
| DEP-S2-001 | Sprint 1 menu functionality must be available. | PB-003, PB-004 | Verify menu integration readiness. |
| DEP-S2-002 | Food item availability must be reflected in ordering. | PB-003 | Validate menu availability behavior. |
| DEP-S2-003 | Dine-in ordering method must be clarified. | PB-005 | Obtain a business decision before finalizing dine-in implementation. |
| DEP-S2-004 | Guest checkout information requirements must be defined. | PB-004 | Confirm mandatory customer details. |
| DEP-S2-005 | Staff role permissions must be configured. | PB-012, PB-013 | Verify role-based access. |
| DEP-S2-006 | Order status transition rules must be defined. | PB-006, PB-013, PB-017, PB-018 | Confirm the order lifecycle and permitted transitions. |
| DEP-S2-007 | Kitchen dashboard information requirements must be understood. | PB-017, PB-018 | Confirm the information needed by kitchen staff. |

## 7. Order Lifecycle – Proposed Workflow

The following flow represents the planned high-level order-processing workflow.

```mermaid
flowchart TD
    A([Start]) --> B[Customer browses menu]
    B --> C[Customer selects food items]
    C --> D[Customer reviews order]
    D --> E[Customer enters guest details]
    E --> F[Customer selects ordering mode]
    F --> G[Customer submits order]
    G --> H[Order recorded as Placed]
    H --> I[Restaurant staff reviews order]
    I --> J{Order accepted?}
    J -->|No| K[Order Rejected]
    J -->|Yes| L[Order Confirmed]
    L --> M[Order displayed on kitchen dashboard]
    M --> N[Kitchen starts preparation]
    N --> O[Status: Preparing]
    O --> P[Kitchen completes preparation]
    P --> Q[Status: Ready for Pickup]
    Q --> R[Order handed over]
    R --> S[Status: Completed]
    K --> T([End])
    S --> T
```

**Note:** This is a proposed high-level workflow. Detailed status transition rules, exception handling, and the final dine-in workflow must be validated against the applicable business requirements.

## 8. Order Status Definitions

The following statuses are used in the proposed order lifecycle.

| Status | Description | Responsible Role |
|---|---|---|
| Placed | Customer has submitted an order. | System |
| Confirmed | Restaurant staff has accepted the order. | Restaurant Staff |
| Preparing | Kitchen staff has started food preparation. | Kitchen Staff |
| Ready for Pickup | Order is prepared and ready for handover. | Kitchen Staff |
| Completed | Order has been handed over and completed. | Authorized Staff / System |

**Additional Status:** Rejected – The restaurant has declined the submitted order.

The final rules governing when and by whom each status can be updated must be defined and validated.

## 9. Testing Strategy

### 9.1 Functional Testing

The QA Team should validate:

1. Adding food items to the cart.
2. Updating item quantities.
3. Reviewing order summaries.
4. Submitting orders with valid information.
5. Guest checkout without account registration.
6. Mandatory-field validation.
7. Ordering-mode selection.
8. Staff order review.
9. Order confirmation and rejection.
10. Kitchen dashboard visibility.
11. Preparation status updates.
12. Customer-facing order tracking.

### 9.2 Integration Testing

The following integrations should be validated:

- Menu and order creation.
- Order creation and guest checkout.
- Order submission and staff dashboard.
- Order confirmation and kitchen dashboard.
- Kitchen status updates and customer order tracking.

### 9.3 Negative Testing

The team should also verify:

- Unavailable food items cannot be ordered.
- Incomplete mandatory checkout information is rejected.
- Unauthorized staff cannot access restricted order functions.
- Rejected orders do not appear as confirmed kitchen orders.
- Invalid or unauthorized status transitions are prevented.

## 10. Sprint Risks and Mitigation

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| R-S2-001 | Dine-in ordering method remains unresolved. | Delays or rework in PB-005. | Obtain clarification and isolate dependent implementation tasks. |
| R-S2-002 | Menu integration is not ready. | Order creation may be delayed. | Validate Sprint 1 dependencies before development. |
| R-S2-003 | Order status rules are incomplete. | Inconsistent order tracking. | Document and review status transitions before implementation. |
| R-S2-004 | Staff permissions are incorrectly configured. | Unauthorized access to order functions. | Validate role permissions and access scenarios. |
| R-S2-005 | Kitchen dashboard integration issues occur. | Confirmed orders may not appear correctly. | Conduct incremental integration testing. |
| R-S2-006 | Acceptance criteria are interpreted differently. | Rework and inconsistent test results. | Review acceptance criteria with BA, development, and QA roles. |

## 11. Definition of Ready

A backlog item should be considered ready for Sprint execution when:

- Its business objective is understood.
- The user story is clearly documented.
- Acceptance criteria are available and testable.
- Dependencies are identified.
- Important business rules are clarified.
- Required data and interfaces are understood.
- The development team has reviewed the item.
- The QA Team can identify relevant test scenarios.

PB-005 requires particular attention because its dine-in workflow remains subject to business clarification.

## 12. Definition of Done

A Sprint backlog item should be considered complete when:

- Development activities are completed.
- Applicable acceptance criteria are satisfied.
- Functional testing is completed.
- Relevant integration testing is completed.
- Critical defects are resolved.
- Role-based access is verified where applicable.
- Documentation is updated.
- The functionality is ready for demonstration during the Sprint Review.

## 13. Sprint Monitoring

The Sprint should be monitored through:

| Metric | Purpose |
|---|---|
| Task Completion | Track completed development and testing tasks. |
| Remaining Tasks | Monitor outstanding work. |
| Blockers | Identify issues affecting progress. |
| Acceptance Criteria Coverage | Track requirement validation. |
| Defect Count | Monitor quality issues. |
| Sprint Burndown | Monitor remaining work over time. |
| Sprint Goal Progress | Evaluate progress toward the overall objective. |

Daily task updates should be maintained by the delivery team.

## 14. Sprint Review Preparation

Before the Sprint Review, the team should prepare demonstrations covering:

- Customer order creation.
- Guest checkout.
- Ordering-mode selection where clarified.
- Restaurant staff order review.
- Order confirmation and rejection.
- Kitchen dashboard.
- Preparation status updates.
- Customer order tracking.

Any incomplete functionality, unresolved business decisions, and defects should be recorded for review.

## 15. Sprint Retrospective Considerations

The team should evaluate:

1. Whether the order workflow requirements were sufficiently clear.
2. Whether dependencies from Sprint 1 were available on time.
3. Whether the kitchen workflow was integrated effectively.
4. Whether testing began early enough.
5. Whether open business clarifications affected development.
6. What improvements should be carried into Sprint 3.

## 16. Conclusion

The Sprint 2 Backlog translates the proposed online ordering and kitchen operations scope into actionable development and testing tasks.

It establishes traceability between the Product Backlog, user stories, acceptance criteria, and planned delivery activities.

The backlog also highlights the dine-in ordering clarification as a dependency requiring attention before the related functionality can be finalized.

This document provides the working baseline for Sprint 2 planning, task allocation, progress monitoring, and review preparation.

---

**Document Owner:** Mr. Rushikesh Gaikwad (BA)  
**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Organization:** TechBridge Solutions