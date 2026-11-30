# Sprint 3 Review and Retrospective

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Project ID | DINE-BA-001 |
| Document ID | DINE-AGILE-011 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 12 December 2026 |
| Sprint | Sprint 3 |
| Sprint Duration | 30 November 2026 – 11 December 2026 |
| Version | 1.0 |
| Status | Draft for Review |

---

## 1. Introduction

This document presents the Sprint 3 Review and Retrospective for the DineEase project.

Sprint 3 focused on implementing online table reservation capabilities for customers and reservation management functionality for restaurant staff.

The review summarizes sprint progress against the planned backlog, evaluates the completion of selected user stories, identifies outstanding work, and records improvement actions for the next sprint.

The retrospective captures observations about the sprint process, collaboration, dependencies, and areas requiring improvement.

## 2. Sprint Overview

### 2.1 Sprint Goal

To provide customers with online table reservation capabilities and enable restaurant staff to monitor and manage reservation activities efficiently.

### 2.2 Sprint Scope

The following product backlog items were selected for Sprint 3:

| Backlog ID | User Story | Priority |
|---|---|---|
| PB-008 | US-008 – Create Table Reservation | Must Have |
| PB-011 | US-011 – Reservation Confirmation | Must Have |
| PB-015 | US-015 – Review Table Reservations | Must Have |
| PB-009 | US-009 – Modify Table Reservation | Should Have |
| PB-010 | US-010 – Cancel Table Reservation | Should Have |
| PB-016 | US-016 – Manage Reservation No-Shows | Should Have |

### 2.3 Sprint Goal Assessment

**Outcome: Partially Achieved**

The sprint progressed across customer reservation creation, booking confirmation, staff reservation visibility, reservation modification and cancellation, and no-show management.

However, some activities remained dependent on final business-rule clarification and integration validation, particularly:

- Table capacity and seating allocation rules.
- Restaurant operating hours and reservation time slots.
- Booking confirmation notification integration.
- Reservation dashboard integration.
- No-show handling and table release validation.

The remaining activities were carried forward for resolution and validation.

## 3. Sprint Execution Summary

### 3.1 Planned vs Completed Work

| Metric | Result |
|---|---:|
| Planned Tasks | 50 |
| Completed Tasks | 45 |
| Remaining Tasks | 5 |
| Completion Percentage | 90% |
| Carry-Forward Percentage | 10% |
| Sprint Duration | 10 Working Days |

### 3.2 Sprint Progress

The sprint tracking record indicates consistent progress throughout the sprint.

| Metric | Value |
|---|---:|
| Initial Remaining Tasks | 50 |
| Final Remaining Tasks | 5 |
| Tasks Completed | 45 |
| Overall Completion | 90% |

The team completed the majority of planned work. The remaining tasks primarily involved integration, business-rule validation, and regression testing.

### 3.3 Work Carried Forward

| Carry-Forward ID | Related Backlog Item | Outstanding Activity | Reason |
|---|---|---|---|
| CF-03-01 | PB-008 | Final table availability and allocation validation | Table capacity and seating rules require confirmation |
| CF-03-02 | PB-011 | Booking confirmation notification integration | Notification channels and integration validation remain open |
| CF-03-03 | PB-015 | Reservation dashboard integration validation | Final integration and data consistency checks pending |
| CF-03-04 | PB-009 | Modification workflow regression validation | Final validation of updated reservation availability pending |
| CF-03-05 | PB-016 | No-show and table release integration validation | End-to-end validation of no-show handling and table release pending |

## 4. Sprint Review

### 4.1 Review Summary

The Sprint 3 review assessed the progress of the six selected product backlog items.

The following table summarizes their status at the end of the sprint.

| Backlog ID | Functionality | Review Status | Remarks |
|---|---|---|---|
| PB-008 | Create Table Reservation | Partially Completed | Core reservation workflow progressed; final availability and allocation validation pending |
| PB-011 | Reservation Confirmation | Partially Completed | Confirmation workflow progressed; notification integration pending |
| PB-015 | Review Table Reservations | Partially Completed | Staff reservation review functionality progressed; dashboard integration validation pending |
| PB-009 | Modify Table Reservation | Implementation Completed – Validation Pending | Modification workflow implemented; final regression validation carried forward |
| PB-010 | Cancel Table Reservation | Completed in Sprint Tracking | Cancellation workflow and related handling activities recorded as completed |
| PB-016 | Manage Reservation No-Shows | Partially Completed | No-show workflow progressed; final table release integration validation pending |

*Status reflects the Sprint 3 tracking record. Formal acceptance remains subject to demonstration and verification against the approved acceptance criteria.*

### 4.2 Key Functional Areas Reviewed

**A. Customer Reservation Creation**

- Customer reservation details and booking inputs.
- Reservation date, time, and party-size selection.
- Availability-check workflow.
- Booking reference generation.
- Reservation validation and error handling.

**B. Reservation Confirmation**

- Confirmation workflow following successful reservation creation.
- Booking reference communication.
- Notification integration dependencies.
- Confirmation status visibility.

**C. Staff Reservation Management**

- Reservation list visibility for authorized staff.
- Reservation details and booking status.
- Reservation review and monitoring.
- Search, filtering, and operational visibility considerations.

**D. Reservation Modification and Cancellation**

- Eligibility checks for modifying reservations.
- Two-hour modification and cancellation cutoff.
- Updated reservation details.
- Cancellation handling and availability updates.

**E. No-Show Management**

- Identification of overdue reservations.
- Fifteen-minute grace-period handling.
- Staff ability to mark a reservation as a no-show.
- Table release workflow following no-show handling.

### 4.3 Business Rules Reviewed

| Rule ID | Business Rule | Review Consideration |
|---|---|---|
| BR-RSV-01 | Standard reservation duration is 90 minutes | Must be reflected in availability calculations |
| BR-RSV-02 | Customers may modify or cancel up to 2 hours before booking time | Eligibility validation required |
| BR-RSV-03 | A 15-minute grace period applies to late arrivals | No-show timing must be consistent |
| BR-RSV-04 | Reservations are free of charge | No advance reservation payment required |
| BR-RSV-05 | A booking reference is generated for each successful reservation | Reference should be accessible to customers and staff |
| BR-RSV-06 | A table may be released after cancellation or confirmed no-show handling | Availability must be updated correctly |

### 4.4 Review Observations

The following observations were identified during the sprint review:

1. Reservation creation and management require consistent availability rules across customer and staff interfaces.
2. Table capacity and seating arrangements are critical inputs for accurate table allocation.
3. Restaurant operating hours and reservation time slots must be finalized before end-to-end availability validation.
4. Notification integration should be tested independently and as part of the complete reservation workflow.
5. Modification and cancellation activities must update reservation availability without creating overlapping bookings.
6. No-show handling must release tables only after the applicable grace period and authorized staff action.

## 5. Sprint Retrospective

### 5.1 What Went Well

| Area | Observation |
|---|---|
| Backlog Coverage | All six planned reservation-related backlog items received implementation or validation attention |
| Requirement Traceability | User stories and acceptance criteria provided a structured basis for task planning |
| Business Rule Identification | Reservation duration, modification cutoff, and no-show grace period were carried into sprint activities |
| Staff Workflow | Customer-facing and staff-facing reservation needs were considered together |
| Progress Monitoring | Daily task tracking helped identify incomplete work before sprint closure |
| Carry-Forward Visibility | Outstanding activities were recorded with specific reasons and backlog references |

### 5.2 What Could Be Improved

| Area | Improvement Opportunity |
|---|---|
| Requirement Readiness | Table capacity and seating rules should be clarified before sprint execution |
| Dependency Management | External notification dependencies should be identified and planned earlier |
| Integration Testing | Integration testing should begin before the final days of the sprint |
| Task Estimation | Tasks involving unresolved business rules should be identified separately |
| Acceptance Criteria | Reservation availability and table release scenarios need more detailed validation conditions |
| Sprint Planning | Sufficient time should be allocated for end-to-end and regression testing |

### 5.3 Key Learnings

1. Reservation functionality depends heavily on accurate table capacity, seating, and operating-hour information.
2. Business rules should be sufficiently detailed before development tasks are committed to a sprint.
3. Notification requirements should specify the required channels and expected customer communication.
4. Integration testing should be planned throughout the sprint rather than postponed until completion.
5. Reservation modification, cancellation, and no-show workflows must be tested together because they affect the same table availability records.
6. Carry-forward work should be clearly linked to its original backlog item and remaining acceptance criteria.

## 6. Retrospective Action Items

The following actions are recommended for the next sprint and subsequent project activities.

| Action ID | Action Item | Priority | Suggested Owner |
|---|---|---|---|
| RA-03-01 | Finalize table capacity and seating allocation rules | High | Business Analyst / Restaurant Manager |
| RA-03-02 | Confirm operating hours and reservation time slots | High | Business Analyst / Restaurant Manager |
| RA-03-03 | Confirm notification channels and integration requirements | High | Business Analyst / Development Team |
| RA-03-04 | Complete reservation availability and table allocation validation | High | Development Team / QA Team |
| RA-03-05 | Perform end-to-end reservation workflow testing | High | QA Team |
| RA-03-06 | Validate no-show handling and table release scenarios | Medium | Development Team / QA Team |
| RA-03-07 | Review outstanding Sprint 3 tasks before final closure | Medium | Scrum Master / Development Team |

## 7. Carry-Forward Plan

The five outstanding tasks will remain visible in the project backlog and will be prioritized for completion.

| Carry-Forward ID | Next Step | Expected Outcome |
|---|---|---|
| CF-03-01 | Confirm allocation rules and complete validation | Reliable reservation availability |
| CF-03-02 | Complete notification integration checks | Consistent booking confirmation |
| CF-03-03 | Complete reservation dashboard integration checks | Accurate staff reservation visibility |
| CF-03-04 | Execute modification workflow regression tests | Reliable reservation modification |
| CF-03-05 | Complete no-show and table release testing | Correct table availability after no-shows |

These activities will be monitored alongside the next sprint's planned work, with priority given to dependencies that affect reservation functionality and overall solution readiness.

## 8. Preparation for Sprint 4

### 8.1 Upcoming Sprint

| Field | Details |
|---|---|
| Sprint | Sprint 4 |
| Planned Duration | 14 December 2026 – 25 December 2026 |
| Planned Focus | Payments, Business Reporting, and Release Readiness |

### 8.2 Preparation Considerations

The following areas should be addressed during Sprint 4 planning:

- Confirm payment workflow requirements and payment capture timing.
- Clarify refund and cancellation-related payment rules.
- Finalize daily sales, order summary, and reservation report requirements.
- Validate access permissions for payment and reporting functions.
- Identify payment gateway integration dependencies.
- Plan functional, integration, and regression testing.
- Review outstanding dependencies from earlier sprints.
- Prepare release-readiness activities and documentation.

Payment capture timing and refund rules remain open business clarifications and must be resolved before the corresponding payment workflows are finalized.

## 9. Sprint 3 Outcome

Sprint 3 made substantial progress toward enabling online table reservations and staff reservation management.

A total of 45 out of 50 planned tasks were completed, representing 90% progress. Five tasks remained open, primarily due to pending business-rule clarification and integration validation.

The sprint goal was partially achieved. The remaining work has been documented with clear references, reasons, and recommended next steps.

The retrospective identified opportunities to improve requirement readiness, dependency management, integration testing, and acceptance-criteria coverage.

## 10. Document Approval and Review

| Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Document preparation and traceability review | Prepared |
| Restaurant Manager | Business-rule and operational review | Pending Review |
| Development Team | Technical review of outstanding activities | Pending Review |
| QA Team | Validation and testing review | Pending Review |
| Project Sponsor | Overall project review | Pending Review |

---

**End of Document**