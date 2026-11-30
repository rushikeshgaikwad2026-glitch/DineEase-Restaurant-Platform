# Sprint 3 Backlog – Table Reservation Management

## Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Name | Sprint 3 Backlog |
| Document ID | DINE-AGILE-009 |
| Document Version | 1.0 |
| Document Date | 28 November 2026 |
| Sprint ID | SPRINT-03 |
| Sprint Duration | 30 November 2026 – 11 December 2026 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Status | Proposed Sprint Backlog |

---

## 1. Introduction

### 1.1 Purpose

This document defines the proposed Sprint 3 Backlog for the DineEase project.

Sprint 3 focuses on developing online table reservation capabilities for customers and reservation management functionality for restaurant staff.

The backlog identifies:

- Selected Product Backlog Items.
- Sprint Goal.
- User stories and acceptance criteria references.
- Development and testing tasks.
- Dependencies and business clarifications.
- Risks and completion criteria.

### 1.2 Sprint Overview

| Attribute | Details |
|---|---|
| Sprint Name | Table Reservation Management |
| Sprint ID | SPRINT-03 |
| Start Date | 30 November 2026 |
| End Date | 11 December 2026 |
| Duration | 2 Weeks |
| Primary Focus | Online reservations and restaurant seating operations |
| Backlog Source | DINE-AGILE-001 – Product Backlog |

## 2. Sprint Goal

Provide customers with an online table reservation capability and enable restaurant staff to monitor and manage reservation activities.

The sprint aims to support reservation creation, availability checking, booking confirmation, reservation modification, cancellation, and no-show management.

## 3. Selected Product Backlog Items

The following six Product Backlog Items are included in the proposed Sprint 3 scope.

| Backlog ID | User Story | Description | Priority |
|---|---|---|---|
| PB-008 | US-008 | Create Table Reservation | Must Have |
| PB-011 | US-011 | Reservation Confirmation | Must Have |
| PB-015 | US-015 | Review Table Reservations | Must Have |
| PB-009 | US-009 | Modify Table Reservation | Should Have |
| PB-010 | US-010 | Cancel Table Reservation | Should Have |
| PB-016 | US-016 | Manage Reservation No-Shows | Should Have |

### 3.1 Sprint Scope Summary

**Customer-facing capabilities**

- Create a table reservation.
- Check reservation availability.
- Receive a reservation reference and confirmation.
- Modify an eligible reservation.
- Cancel an eligible reservation.

**Restaurant staff capabilities**

- Review reservation records.
- Monitor upcoming reservations.
- Identify customers who have not arrived.
- Mark eligible reservations as no-show.
- Release table allocations after the applicable grace period.

## 4. Sprint Backlog Task Breakdown

The following tasks represent the proposed work required to deliver the selected user stories.

Task ownership is assigned by role. Individual team members and story point estimates will be determined by the delivery team.

### 4.1 PB-008 – Create Table Reservation

**User Story Reference:** US-008

**Acceptance Criteria Reference:** AC-008.1 to AC-008.5

**Objective:** Enable customers to create table reservations by selecting a preferred date, time, and party size.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T001 | Review reservation creation requirements and acceptance criteria | Business Analyst |
| S3-T002 | Define customer reservation form fields | Business Analyst / UI-UX Designer |
| S3-T003 | Design reservation creation interface | UI-UX Designer |
| S3-T004 | Develop reservation form interface | Frontend Developer |
| S3-T005 | Implement date, time, and party-size input validation | Frontend Developer |
| S3-T006 | Define reservation availability-checking logic | Backend Developer |
| S3-T007 | Implement table availability checking using approved allocation rules | Backend Developer |
| S3-T008 | Implement reservation record creation | Backend Developer |
| S3-T009 | Generate a unique reservation reference | Backend Developer |
| S3-T010 | Validate reservation creation against acceptance criteria | QA Engineer |

### 4.2 PB-011 – Reservation Confirmation

**User Story Reference:** US-011

**Acceptance Criteria Reference:** AC-011.1 to AC-011.3

**Objective:** Generate a reservation reference and provide booking confirmation to customers.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T011 | Review reservation confirmation requirements | Business Analyst |
| S3-T012 | Define reservation confirmation information | Business Analyst |
| S3-T013 | Design reservation confirmation screen | UI-UX Designer |
| S3-T014 | Implement reservation confirmation interface | Frontend Developer |
| S3-T015 | Implement confirmation reference retrieval | Backend Developer |
| S3-T016 | Define confirmation notification integration requirements | Business Analyst / Backend Developer |
| S3-T017 | Implement the agreed confirmation notification mechanism, subject to channel clarification | Backend Developer |
| S3-T018 | Test reservation confirmation and reference generation | QA Engineer |

### 4.3 PB-015 – Review Table Reservations

**User Story Reference:** US-015

**Acceptance Criteria Reference:** AC-015.1 to AC-015.3

**Objective:** Enable authorized restaurant staff to review reservation records and monitor upcoming bookings.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T019 | Review staff reservation management requirements | Business Analyst |
| S3-T020 | Define reservation listing fields and filters | Business Analyst |
| S3-T021 | Design restaurant reservation management dashboard | UI-UX Designer |
| S3-T022 | Develop reservation listing interface | Frontend Developer |
| S3-T023 | Implement reservation retrieval functionality | Backend Developer |
| S3-T024 | Implement reservation filtering by date and status | Backend Developer |
| S3-T025 | Configure role-based access to reservation records | Backend Developer |
| S3-T026 | Test reservation listing and filtering functionality | QA Engineer |

### 4.4 PB-009 – Modify Table Reservation

**User Story Reference:** US-009

**Acceptance Criteria Reference:** AC-009.1 to AC-009.4

**Objective:** Allow customers to modify eligible reservations subject to the two-hour cut-off and availability.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T027 | Review reservation modification requirements | Business Analyst |
| S3-T028 | Define modification eligibility and cut-off validation | Business Analyst |
| S3-T029 | Design reservation modification interface | UI-UX Designer |
| S3-T030 | Develop reservation modification interface | Frontend Developer |
| S3-T031 | Implement reservation lookup and modification functionality | Backend Developer |
| S3-T032 | Implement two-hour modification cut-off validation | Backend Developer |
| S3-T033 | Validate updated reservation availability | Backend Developer |
| S3-T034 | Test eligible and ineligible modification scenarios | QA Engineer |

### 4.5 PB-010 – Cancel Table Reservation

**User Story Reference:** US-010

**Acceptance Criteria Reference:** AC-010.1 to AC-010.4

**Objective:** Allow customers to cancel eligible table reservations and release the associated allocation.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T035 | Review reservation cancellation requirements | Business Analyst |
| S3-T036 | Define cancellation eligibility and cut-off rules | Business Analyst |
| S3-T037 | Design reservation cancellation interface | UI-UX Designer |
| S3-T038 | Develop cancellation functionality | Frontend Developer |
| S3-T039 | Implement reservation cancellation processing | Backend Developer |
| S3-T040 | Implement two-hour cancellation cut-off validation | Backend Developer |
| S3-T041 | Release associated table allocation after eligible cancellation | Backend Developer |
| S3-T042 | Test cancellation and table availability scenarios | QA Engineer |

### 4.6 PB-016 – Manage Reservation No-Shows

**User Story Reference:** US-016

**Acceptance Criteria Reference:** AC-016.1 to AC-016.3

**Objective:** Enable restaurant staff to identify reservation no-shows and release tables after the applicable grace period.

| Task ID | Task Description | Responsible Role |
|---|---|---|
| S3-T043 | Review no-show management requirements | Business Analyst |
| S3-T044 | Define no-show identification and status rules | Business Analyst |
| S3-T045 | Design staff no-show management interface | UI-UX Designer |
| S3-T046 | Develop no-show management functionality | Frontend Developer |
| S3-T047 | Implement 15-minute grace-period validation | Backend Developer |
| S3-T048 | Implement staff action to mark eligible reservations as no-show | Backend Developer |
| S3-T049 | Implement table release after eligible no-show processing | Backend Developer |
| S3-T050 | Test no-show scenarios and table availability updates | QA Engineer |

## 5. Business Rules and Validation Requirements

The following business rules must be considered during implementation and testing.

| Rule ID | Business Rule | Description |
|---|---|---|
| BR-S3-01 | Reservation Duration | Each reservation is planned for a duration of 90 minutes. |
| BR-S3-02 | Modification Cut-off | Customers can modify eligible reservations up to two hours before the booking time. |
| BR-S3-03 | Cancellation Cut-off | Customers can cancel eligible reservations up to two hours before the booking time. |
| BR-S3-04 | No-show Grace Period | Customers are allowed a 15-minute grace period after the scheduled reservation time. |
| BR-S3-05 | No-show Processing | Staff can mark a reservation as no-show after the applicable grace period. |
| BR-S3-06 | Table Release | A table can be released after eligible cancellation or no-show processing. |
| BR-S3-07 | Reservation Confirmation | A reservation reference must be generated for a successfully created booking. |
| BR-S3-08 | Availability Validation | The system must check availability before confirming a reservation. |
| BR-S3-09 | Reservation Payment | Reservations are free and do not require advance payment. |

**Important:** Table capacities, seating arrangements, operating hours, reservation time slots, and table allocation rules must be clarified before finalizing the detailed availability logic.

## 6. Dependencies

### 6.1 Business Dependencies

| Dependency ID | Dependency | Impact |
|---|---|---|
| DEP-S3-01 | Table capacities and seating arrangements | Required for accurate table allocation |
| DEP-S3-02 | Restaurant operating hours | Required to determine eligible reservation times |
| DEP-S3-03 | Reservation time-slot rules | Required for availability checking |
| DEP-S3-04 | Notification channel clarification | Required for finalizing confirmation notifications |
| DEP-S3-05 | Reservation duration of 90 minutes | Required for allocation and overlap validation |
| DEP-S3-06 | Two-hour modification and cancellation cut-off | Required for customer eligibility validation |
| DEP-S3-07 | Fifteen-minute no-show grace period | Required for no-show processing |

### 6.2 Technical Dependencies

- Reservation database structure.
- Customer reservation form.
- Availability-checking service.
- Table allocation logic.
- Reservation status management.
- Staff access permissions.
- Notification integration.
- Date and time validation.

## 7. Open Business Clarifications

The following questions must be addressed before the related functionality is finalized.

| Clarification ID | Business Question | Related Backlog Item | Priority |
|---|---|---|---|
| OQ-S3-01 | What are the seating capacities of each restaurant table? | PB-008 | High |
| OQ-S3-02 | What are the restaurant's operating hours for reservations? | PB-008 | High |
| OQ-S3-03 | What reservation time slots should customers be allowed to select? | PB-008 | High |
| OQ-S3-04 | How should the system allocate tables for different party sizes? | PB-008 | High |
| OQ-S3-05 | Which notification channels should be used for booking confirmation and updates? | PB-011 | Medium |
| OQ-S3-06 | Should staff be allowed to override an existing table allocation? | PB-015 | Medium |

These clarifications should be resolved through business review before dependent functionality is finalized.

## 8. Sprint Risks and Mitigation

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| R-S3-01 | Table capacity information is unavailable | Incorrect reservation availability | Obtain table-wise capacity information before finalizing allocation logic |
| R-S3-02 | Operating hours are not confirmed | Invalid reservation time slots | Confirm restaurant operating hours |
| R-S3-03 | Table allocation rules are unclear | Double booking or incorrect table assignment | Define and validate allocation rules |
| R-S3-04 | Notification channels remain undecided | Incomplete confirmation workflow | Finalize notification requirements |
| R-S3-05 | Date and time validation issues occur | Incorrect modification or no-show eligibility | Include boundary and time-based test cases |
| R-S3-06 | Integration issues occur between reservation and staff modules | Inconsistent reservation information | Perform incremental integration testing |

## 9. Definition of Ready

A backlog item should be considered ready for Sprint execution when:

- Its business objective is clearly understood.
- User story and acceptance criteria are available.
- Required business rules are documented.
- Dependencies are identified.
- Required designs and data inputs are available.
- Major business clarifications are resolved or explicitly managed.
- The delivery team understands the expected outcome.

## 10. Definition of Done

A task or backlog item should be considered complete when:

- Development activities are completed.
- Functional requirements are implemented.
- Applicable acceptance criteria are verified.
- Relevant functional tests are passed.
- Integration tests are completed where applicable.
- Identified critical defects are resolved.
- Required documentation is updated.
- The completed increment is available for review.

## 11. Sprint Monitoring

The following measures are proposed for Sprint 3 monitoring.

| Metric | Purpose |
|---|---|
| Planned vs Completed Tasks | Track execution against the sprint backlog |
| Remaining Tasks | Monitor outstanding work |
| Sprint Burndown | Track progress throughout the sprint |
| Defect Count | Monitor quality issues |
| Blocked Items | Identify unresolved dependencies |
| Acceptance Criteria Status | Monitor functional readiness |
| Sprint Goal Achievement | Assess progress toward reservation capabilities |

Actual estimates and delivery targets should be established by the delivery team during Sprint Planning.

## 12. Expected Sprint Deliverables

By the end of Sprint 3, the planned deliverables include:

1. Customer reservation creation interface.
2. Reservation availability-checking functionality.
3. Reservation reference generation.
4. Booking confirmation capability.
5. Restaurant staff reservation management dashboard.
6. Reservation modification functionality.
7. Reservation cancellation functionality.
8. No-show identification and management capability.
9. Table release after eligible cancellation or no-show processing.
10. Applicable functional and integration test results.

## 13. Sprint Completion Criteria

Sprint 3 will be evaluated against the following criteria:

- Customers can submit eligible reservations.
- The system checks availability using approved table allocation rules.
- Reservation references are generated.
- Customers can receive booking confirmation through the agreed notification mechanism.
- Staff can review reservation records.
- Eligible reservation modifications and cancellations are handled correctly.
- The two-hour modification and cancellation cut-offs are enforced.
- Staff can manage no-shows after the applicable grace period.
- Table availability is updated after eligible cancellation and no-show processing.
- Applicable functional and integration tests are completed.

## 14. Conclusion

Sprint 3 focuses on establishing the DineEase table reservation management capabilities.

The proposed backlog covers six Product Backlog Items across customer reservation creation, confirmation, modification, cancellation, staff reservation review, and no-show management.

The successful delivery of these capabilities depends on the clarification of table capacities, operating hours, reservation time slots, table allocation rules, and notification channels.

The sprint backlog provides the delivery team with a structured view of the proposed work, dependencies, responsibilities, and expected outcomes.

---

**Document Prepared By:** Mr. Rushikesh Gaikwad (BA)  
**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Document ID:** DINE-AGILE-009