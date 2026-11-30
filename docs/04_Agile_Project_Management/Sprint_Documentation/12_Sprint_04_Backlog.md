# Sprint 4 Backlog

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Project ID | DINE-BA-001 |
| Document Name | Sprint 4 Backlog |
| Document ID | DINE-AGILE-012 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 12 December 2026 |
| Sprint ID | SPRINT-04 |
| Sprint Name | Payments, Reporting and Release Readiness |
| Sprint Duration | 14 December 2026 – 25 December 2026 |
| Version | 1.0 |
| Status | Proposed Sprint Backlog |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to define the Sprint 4 backlog for the DineEase project.

It identifies the selected Product Backlog Items (PBIs), associated user stories, implementation tasks, dependencies, testing activities, and completion criteria for the sprint.

Sprint 4 is the final sprint in the proposed four-sprint delivery plan.

## 1.2 Sprint Goal

Complete the planned payment and reporting capabilities, validate cross-module workflows, and prepare the initial DineEase release for business review.

## 1.3 Sprint Duration

| Attribute | Details |
|---|---|
| Sprint Start Date | 14 December 2026 |
| Sprint End Date | 25 December 2026 |
| Duration | 2 Weeks |
| Planned Working Days | 10 |
| Primary Focus | Payments, reporting, integration, and release readiness |

# 2. Sprint Scope

## 2.1 Selected Product Backlog Items

The following six backlog items have been selected from the approved Product Backlog baseline for Sprint 4.

| Backlog ID | User Story ID | Description | Priority |
|---|---|---|---|
| PB-019 | US-019 | Review Payment Information | Must Have |
| PB-020 | US-020 | Record Cash Payment | Must Have |
| PB-007 | US-007 | Request Order Cancellation | Should Have |
| PB-022 | US-022 | Generate Daily Sales Report | Should Have |
| PB-023 | US-023 | Generate Order Summary Report | Should Have |
| PB-024 | US-024 | Generate Reservation Report | Should Have |

## 2.2 Sprint Scope Summary

The sprint covers the following functional areas:

1. Payment information visibility for authorized restaurant staff.
2. Recording of cash payments against applicable orders.
3. Customer requests for order cancellation.
4. Daily sales reporting.
5. Order summary reporting.
6. Reservation reporting.
7. Cross-module integration and regression testing.
8. Release readiness assessment and documentation.

## 2.3 Out of Scope

The following activities are not included as committed Sprint 4 functionality unless separately approved through backlog refinement:

- Implementation of new payment methods beyond the existing payment scope.
- Finalization of an automated refund-processing workflow without approved refund rules.
- Introduction of a new customer registration requirement.
- Home delivery fleet or delivery-partner management.
- New reservation functionality beyond the existing reservation backlog.
- Additional analytics dashboards outside the defined reporting backlog items.

# 3. Sprint Backlog Details

## 3.1 PB-019 – Review Payment Information

**User Story:** US-019 – Review Payment Information

**Priority:** Must Have

**Objective:** Enable authorized restaurant staff to review payment information associated with customer orders.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T001 | Review payment-related functional requirements and acceptance criteria | Business Analyst |
| S4-T002 | Identify payment information fields required for staff review | Business Analyst |
| S4-T003 | Review existing order and payment data structures | Development Team |
| S4-T004 | Define payment information display layout | UI/UX Designer |
| S4-T005 | Design payment information retrieval logic | Development Team |
| S4-T006 | Implement payment information retrieval functionality | Development Team |
| S4-T007 | Develop payment details view for authorized staff | Development Team |
| S4-T008 | Apply role-based access restrictions to payment information | Development Team |
| S4-T009 | Validate payment details against associated order records | Development Team |
| S4-T010 | Test payment information visibility and access permissions | QA Team |

### Expected Outcome

Authorized staff can review relevant payment information associated with an order, subject to the finalized payment data and access rules.

---

## 3.2 PB-020 – Record Cash Payment

**User Story:** US-020 – Record Cash Payment

**Priority:** Must Have

**Objective:** Allow authorized restaurant staff to record cash payments made at the restaurant against applicable orders.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T011 | Review cash-payment acceptance criteria | Business Analyst |
| S4-T012 | Identify required cash-payment record fields | Business Analyst |
| S4-T013 | Define validation rules for cash-payment entry | Business Analyst / Development Team |
| S4-T014 | Design cash-payment entry interface | UI/UX Designer |
| S4-T015 | Develop cash-payment recording functionality | Development Team |
| S4-T016 | Associate cash-payment records with relevant orders | Development Team |
| S4-T017 | Implement payment amount validation | Development Team |
| S4-T018 | Implement authorized staff access for cash-payment recording | Development Team |
| S4-T019 | Handle duplicate or invalid cash-payment entries | Development Team |
| S4-T020 | Test cash-payment recording and order association | QA Team |

### Expected Outcome

Authorized staff can record cash payments against eligible orders, and the recorded information is available for payment review and applicable reporting.

---

## 3.3 PB-007 – Request Order Cancellation

**User Story:** US-007 – Request Order Cancellation

**Priority:** Should Have

**Objective:** Allow customers to request cancellation of an eligible order and enable restaurant staff to review the request.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T021 | Review order cancellation user story and acceptance criteria | Business Analyst |
| S4-T022 | Review existing order lifecycle and status transitions | Business Analyst / Development Team |
| S4-T023 | Define cancellation eligibility conditions for review | Business Analyst |
| S4-T024 | Design customer cancellation request interface | UI/UX Designer |
| S4-T025 | Implement customer cancellation request submission | Development Team |
| S4-T026 | Capture cancellation request details and timestamp | Development Team |
| S4-T027 | Display cancellation requests to authorized staff | Development Team |
| S4-T028 | Implement staff approval or rejection workflow | Development Team |
| S4-T029 | Update order status following an approved cancellation | Development Team |
| S4-T030 | Validate cancellation request handling and status updates | QA Team |

### Expected Outcome

Customers can submit cancellation requests for eligible orders, and authorized staff can review and process those requests.

### Business Rule Considerations

- Cancellation requests must follow the agreed order lifecycle and staff approval process.
- Orders already accepted by restaurant staff require staff approval before cancellation.
- The effect of cancellation on payment and refunds must follow the approved business policy.
- Payment capture timing and refund rules remain open clarifications and must not be assumed.

---

## 3.4 PB-022 – Generate Daily Sales Report

**User Story:** US-022 – Generate Daily Sales Report

**Priority:** Should Have

**Objective:** Enable authorized restaurant management users to generate daily sales reports using available order and payment information.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T031 | Review daily sales reporting requirements | Business Analyst |
| S4-T032 | Identify required daily sales report fields | Business Analyst |
| S4-T033 | Confirm sales calculation rules and reporting filters | Business Analyst / Restaurant Manager |
| S4-T034 | Identify relevant order and payment data sources | Development Team |
| S4-T035 | Design daily sales report layout | UI/UX Designer |
| S4-T036 | Develop daily sales data retrieval logic | Development Team |
| S4-T037 | Implement daily sales calculations using approved rules | Development Team |
| S4-T038 | Develop date-based report filtering | Development Team |
| S4-T039 | Implement daily sales report display | Development Team |
| S4-T040 | Validate sales figures against source order and payment records | QA Team |

### Expected Outcome

Authorized users can generate daily sales reports based on approved reporting definitions and available transaction data.

### Reporting Considerations

The following details require business confirmation before finalizing calculations:

- Definition of a completed sale.
- Treatment of cancelled and rejected orders.
- Treatment of cash and digital payments.
- Whether unpaid or partially paid orders are excluded.
- Date basis for reporting.
- Treatment of refunds, if applicable.

---

## 3.5 PB-023 – Generate Order Summary Report

**User Story:** US-023 – Generate Order Summary Report

**Priority:** Should Have

**Objective:** Enable authorized restaurant users to generate reports summarizing order activity.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T041 | Review order summary reporting requirements | Business Analyst |
| S4-T042 | Identify required order summary fields | Business Analyst |
| S4-T043 | Define order status filters and reporting criteria | Business Analyst |
| S4-T044 | Identify order data sources and relationships | Development Team |
| S4-T045 | Design order summary report layout | UI/UX Designer |
| S4-T046 | Develop order summary data retrieval logic | Development Team |
| S4-T047 | Implement order status and date filters | Development Team |
| S4-T048 | Develop order summary report display | Development Team |
| S4-T049 | Validate order counts and summary information | QA Team |

### Expected Outcome

Authorized users can view an order summary report containing relevant order information and status-based summaries.

### Reporting Considerations

The report should be reviewed for:

- Total orders within the selected period.
- Order status distribution.
- Ordering mode, where available.
- Order date and reference.
- Relevant order amounts.
- Treatment of rejected and cancelled orders.

Final report fields and calculations require business confirmation.

---

## 3.6 PB-024 – Generate Reservation Report

**User Story:** US-024 – Generate Reservation Report

**Priority:** Should Have

**Objective:** Enable authorized restaurant users to generate reports summarizing reservation activities.

### Planned Tasks

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T050 | Review reservation reporting requirements | Business Analyst |
| S4-T051 | Identify required reservation report fields | Business Analyst |
| S4-T052 | Define reservation status categories for reporting | Business Analyst |
| S4-T053 | Identify reservation data sources | Development Team |
| S4-T054 | Design reservation report layout | UI/UX Designer |
| S4-T055 | Develop reservation data retrieval logic | Development Team |
| S4-T056 | Implement date-based reservation filtering | Development Team |
| S4-T057 | Develop reservation report display | Development Team |
| S4-T058 | Validate reservation counts and status summaries | QA Team |

### Expected Outcome

Authorized restaurant users can review reservation activity through a structured report based on approved reservation data and reporting rules.

### Reporting Considerations

The report should consider:

- Total reservations within a selected period.
- Confirmed reservations.
- Cancelled reservations.
- No-show reservations.
- Reservation date and time.
- Party size.
- Booking reference.

Final report fields and calculations require business confirmation.

# 4. Cross-Module Integration and Release Readiness

In addition to the individual backlog items, the sprint includes integration and release-readiness activities.

These activities support validation of the combined DineEase solution.

| Task ID | Task Description | Suggested Owner |
|---|---|---|
| S4-T059 | Review integration dependencies across ordering, reservations, payments, and reporting | Business Analyst / Development Team |
| S4-T060 | Validate order and payment data consistency | Development Team / QA Team |
| S4-T061 | Validate cash-payment records in relevant reporting outputs | QA Team |
| S4-T062 | Validate cancellation request and order status integration | QA Team |
| S4-T063 | Validate daily sales report calculations against available source records | QA Team |
| S4-T064 | Validate order summary report against order records | QA Team |
| S4-T065 | Validate reservation report against reservation records | QA Team |
| S4-T066 | Execute end-to-end functional testing across relevant modules | QA Team |
| S4-T067 | Execute regression testing for previously developed functionality | QA Team |
| S4-T068 | Record, prioritize, and track defects identified during testing | QA Team / Development Team |
| S4-T069 | Validate resolution of critical release-blocking defects | QA Team |
| S4-T070 | Review role-based access and operational permissions | QA Team / Business Analyst |
| S4-T071 | Prepare release-readiness checklist | Business Analyst / QA Team |
| S4-T072 | Review outstanding business clarifications and release dependencies | Business Analyst |
| S4-T073 | Prepare sprint review demonstration and supporting documentation | Business Analyst / Development Team |

# 5. Sprint Task Summary

## 5.1 Task Distribution

| Workstream | Task Range | Planned Tasks |
|---|---|---:|
| PB-019 – Review Payment Information | S4-T001 to S4-T010 | 10 |
| PB-020 – Record Cash Payment | S4-T011 to S4-T020 | 10 |
| PB-007 – Request Order Cancellation | S4-T021 to S4-T030 | 10 |
| PB-022 – Daily Sales Report | S4-T031 to S4-T040 | 10 |
| PB-023 – Order Summary Report | S4-T041 to S4-T049 | 9 |
| PB-024 – Reservation Report | S4-T050 to S4-T058 | 9 |
| Integration and Release Readiness | S4-T059 to S4-T073 | 15 |
| **Total** | **S4-T001 to S4-T073** | **73** |

## 5.2 Suggested Role Allocation

| Role | Primary Responsibilities |
|---|---|
| Business Analyst | Requirement clarification, business rules, report definitions, acceptance criteria, and traceability |
| UI/UX Designer | Payment and reporting interface layouts |
| Development Team | Payment visibility, cash-payment recording, cancellation workflow, reporting, and integration |
| QA Team | Functional testing, data validation, integration testing, regression testing, and defect tracking |
| Restaurant Manager | Review of operational payment and reporting requirements |
| Product Owner | Priority decisions and review of product outcomes |
| Scrum Master | Sprint coordination, impediment tracking, and Agile ceremonies |

Individual team members and task estimates will be assigned during Sprint Planning.

# 6. Sprint Dependencies

The following dependencies must be considered during Sprint 4 execution.

| Dependency ID | Dependency | Impacted Backlog Items | Required Action |
|---|---|---|---|
| DEP-S4-01 | Payment capture timing is not finalized | PB-019, PB-020 | Confirm the applicable payment workflow |
| DEP-S4-02 | Refund and cancellation payment rules remain open | PB-007, PB-019 | Confirm business rules before implementing related payment effects |
| DEP-S4-03 | Cash-payment data fields require confirmation | PB-020 | Validate required payment record information |
| DEP-S4-04 | Daily sales calculations require business definitions | PB-022 | Confirm sales calculation and exclusion rules |
| DEP-S4-05 | Order summary report fields require confirmation | PB-023 | Confirm required fields and filters |
| DEP-S4-06 | Reservation report fields require confirmation | PB-024 | Confirm reporting fields and reservation categories |
| DEP-S4-07 | Existing order and reservation data must be available | PB-022, PB-023, PB-024 | Validate source data and relationships |
| DEP-S4-08 | Role-specific permissions must be configured | PB-019, PB-020, PB-022, PB-023, PB-024 | Validate access permissions |
| DEP-S4-09 | Earlier sprint functionality must be sufficiently integrated | All Sprint 4 items | Complete integration checks before release review |

# 7. Open Business Clarifications

The following items require business clarification and should be tracked during Sprint 4.

| Clarification ID | Open Question | Related Area | Priority |
|---|---|---|---|
| S4-OQ-001 | At what point should digital payment be captured? | Payment Management | High |
| S4-OQ-002 | What refund rules should apply to cancelled orders? | Order Cancellation / Payments | High |
| S4-OQ-003 | What exact payment fields should staff be allowed to review? | Payment Management | Medium |
| S4-OQ-004 | How should daily sales be calculated? | Daily Sales Report | High |
| S4-OQ-005 | Which order statuses should be included in order summary reporting? | Order Summary Report | Medium |
| S4-OQ-006 | Which reservation fields and status categories are required in the reservation report? | Reservation Report | Medium |
| S4-OQ-007 | Which staff roles can view payment and business reports? | Access Management | High |

Unresolved clarifications must remain visible as dependencies. Implementation decisions affecting business rules should not be finalized without appropriate review.

# 8. Sprint Risks and Mitigation

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| R-S4-01 | Payment workflow decisions remain unresolved | Payment functionality may be delayed or require rework | Prioritize payment clarification before implementation |
| R-S4-02 | Refund rules are not finalized | Incorrect cancellation and payment handling | Keep refund-related behavior pending approved rules |
| R-S4-03 | Reporting calculations are unclear | Inconsistent or inaccurate reports | Confirm report definitions and sample calculations |
| R-S4-04 | Source data contains inconsistent records | Incorrect reporting outputs | Validate source records and data relationships |
| R-S4-05 | Integration defects occur across modules | Release-readiness delays | Conduct incremental integration testing |
| R-S4-06 | Testing effort is underestimated | Critical defects may remain unresolved | Reserve sufficient time for regression and end-to-end testing |
| R-S4-07 | Outstanding work from earlier sprints affects integration | Final validation may be delayed | Review earlier sprint carry-forwards before planning release activities |

# 9. Definition of Ready

A backlog item should be considered ready for Sprint execution when:

1. The user story is understandable and sufficiently detailed.
2. Acceptance criteria are documented.
3. Business rules are identified.
4. Dependencies are visible.
5. Required data and interface considerations are understood.
6. Open clarifications are either resolved or explicitly managed.
7. Development and QA teams understand the expected outcome.
8. The team has reviewed implementation feasibility and estimates.

# 10. Definition of Done

A backlog item should be considered complete when:

1. The agreed functionality has been implemented.
2. Relevant acceptance criteria have been verified.
3. Functional testing has been completed.
4. Applicable integration testing has been completed.
5. Identified critical defects have been resolved.
6. Role-based access has been validated where applicable.
7. Data consistency has been checked.
8. Relevant documentation has been updated.
9. The completed functionality is ready for Sprint Review.

Formal business acceptance remains subject to the applicable review and approval process.

# 11. Sprint Monitoring and Tracking

The following measures are proposed for Sprint 4 monitoring.

| Metric | Purpose |
|---|---|
| Planned Tasks | Establishes the initial sprint workload |
| Completed Tasks | Tracks completed implementation and testing activities |
| Remaining Tasks | Identifies unfinished work |
| Blocked Tasks | Highlights dependencies preventing progress |
| Defect Count | Monitors quality issues |
| Acceptance Criteria Completion | Tracks functional verification |
| Sprint Goal Progress | Evaluates progress toward the sprint objective |
| Release-blocking Defects | Supports release-readiness assessment |

The sprint backlog and burndown information should be reviewed regularly. Any changes to scope should be documented and communicated to the relevant team members.

# 12. Expected Sprint Deliverables

At the end of Sprint 4, the expected deliverables are:

1. Payment information review functionality.
2. Cash-payment recording functionality.
3. Customer order cancellation request workflow.
4. Daily sales report.
5. Order summary report.
6. Reservation report.
7. Cross-module integration test results.
8. Functional and regression testing results.
9. Defect summary and resolution status.
10. Release-readiness assessment.
11. Updated requirement and traceability documentation.
12. Sprint Review and Retrospective documentation.

# 13. Sprint Completion Criteria

Sprint 4 will be considered complete when:

- Planned payment information functionality has been developed and tested.
- Cash payments can be recorded against applicable orders.
- Customer cancellation requests can be reviewed by authorized staff.
- Daily sales reports can be generated using approved calculations.
- Order summary reports can be generated using approved filters.
- Reservation reports can be generated using approved reservation data.
- Relevant cross-module integration tests are completed.
- Critical release-blocking defects are resolved or formally documented with an agreed disposition.
- Release readiness is reviewed against the agreed criteria.
- Sprint outcomes and outstanding items are documented.

The completion of the sprint does not automatically constitute production deployment or formal business acceptance.

# 14. Conclusion

Sprint 4 represents the final planned development iteration in the proposed DineEase Agile delivery plan.

The sprint focuses on completing payment-related functionality, enabling customer order cancellation requests, delivering essential business reports, and validating the integrated solution.

The defined backlog provides a structured basis for task assignment, implementation, testing, and release-readiness review.

Outstanding payment and reporting clarifications will be tracked throughout the sprint to reduce ambiguity and avoid unsupported implementation assumptions.

---

**End of Document**