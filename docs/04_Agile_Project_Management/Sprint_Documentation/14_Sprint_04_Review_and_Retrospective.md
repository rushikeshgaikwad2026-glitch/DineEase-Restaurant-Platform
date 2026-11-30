# Sprint 4 Review and Retrospective

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Project ID | DINE-BA-001 |
| Document Name | Sprint 4 Review and Retrospective |
| Document ID | DINE-AGILE-014 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 26 December 2026 |
| Sprint ID | SPRINT-04 |
| Sprint Duration | 14 December 2026 – 25 December 2026 |
| Version | 1.0 |
| Status | Draft for Review |

---

# 1. Introduction

## 1.1 Purpose

This document presents the Sprint 4 Review and Retrospective for the DineEase project.

Sprint 4 focused on completing the planned payment and reporting capabilities, validating cross-module workflows, and assessing the readiness of the solution for business review.

The document summarizes sprint performance, evaluates the selected Product Backlog Items, identifies outstanding activities, and captures lessons and improvement actions for subsequent project activities.

## 1.2 Sprint Goal

Complete the planned payment and reporting capabilities, validate cross-module workflows, and prepare the initial DineEase release for business review.

## 1.3 Sprint Scope

The following Product Backlog Items were selected for Sprint 4:

| Backlog ID | User Story | Description | Priority |
|---|---|---|---|
| PB-019 | US-019 | Review Payment Information | Must Have |
| PB-020 | US-020 | Record Cash Payment | Must Have |
| PB-007 | US-007 | Request Order Cancellation | Should Have |
| PB-022 | US-022 | Generate Daily Sales Report | Should Have |
| PB-023 | US-023 | Generate Order Summary Report | Should Have |
| PB-024 | US-024 | Generate Reservation Report | Should Have |

The sprint also included integration testing, regression testing, defect management, and release-readiness activities.

# 2. Sprint Execution Summary

## 2.1 Planned vs Completed Work

The Sprint 4 tracking record indicates the following progress:

| Metric | Result |
|---|---:|
| Planned Tasks | 73 |
| Completed Tasks | 65 |
| Remaining Tasks | 8 |
| Completion Percentage | 89.04% |
| Remaining Percentage | 10.96% |
| Sprint Duration | 10 Working Days |

<badge color="success">65 tasks completed</badge>

The sprint completed the majority of planned work. Eight tasks remained open, primarily because of unresolved business clarifications and pending integration and release-readiness validation.

## 2.2 Sprint Goal Assessment

**Outcome: Partially Achieved**

The sprint made substantial progress across payment management, cash-payment recording, customer order cancellation, and business reporting.

However, the remaining work includes important validation activities:

- Final payment information validation.
- Cancellation and order-status validation.
- Daily sales calculation validation.
- Order summary reporting validation.
- Payment and order data consistency checks.
- End-to-end functional testing.
- Critical defect verification.
- Release-readiness checklist completion.

The sprint goal is therefore classified as partially achieved until the outstanding activities are resolved.

# 3. Sprint Review

## 3.1 Review Summary

The Sprint 4 review evaluated the progress of all six selected Product Backlog Items and the additional integration and release-readiness activities.

The following table summarizes their status.

| Backlog ID | Functionality | Review Status | Remarks |
|---|---|---|---|
| PB-019 | Review Payment Information | Partially Completed | Payment information functionality progressed; final validation pending |
| PB-020 | Record Cash Payment | Completed in Tracking Scenario | Planned cash-payment activities recorded as completed |
| PB-007 | Request Order Cancellation | Partially Completed | Cancellation workflow progressed; final validation pending |
| PB-022 | Generate Daily Sales Report | Partially Completed | Report functionality progressed; calculation validation pending |
| PB-023 | Generate Order Summary Report | Partially Completed | Report functionality progressed; final filter validation pending |
| PB-024 | Generate Reservation Report | Completed in Tracking Scenario | Planned reservation reporting activities recorded as completed |

*These statuses reflect the illustrative Sprint 4 tracking scenario. Formal acceptance requires demonstration and verification against the approved acceptance criteria.*

## 3.2 Functional Review

### A. Payment Information Review

The planned payment information functionality focused on enabling authorized restaurant staff to review payment information associated with customer orders.

Review considerations:

- Payment information visibility.
- Association between payment and order records.
- Role-based access restrictions.
- Payment status consistency.
- Validation of payment information against source records.

Final validation remains dependent on clarification of payment capture timing and applicable payment-state rules.

### B. Cash Payment Recording

The cash-payment functionality focused on enabling authorized staff to record cash payments against eligible orders.

Review considerations:

- Cash-payment entry.
- Payment amount validation.
- Order association.
- Duplicate or invalid entry handling.
- Authorized staff access.

The planned activities were recorded as completed in the sprint tracking scenario.

### C. Customer Order Cancellation

The cancellation workflow focused on allowing customers to request cancellation and enabling authorized staff to review and process requests.

Review considerations:

- Customer cancellation request submission.
- Capture of cancellation request details.
- Staff review and approval or rejection.
- Order status update after approved cancellation.
- Consistency with the existing order lifecycle.

Final validation remains open because cancellation-related payment and refund rules require business clarification.

### D. Daily Sales Reporting

The daily sales report focused on providing authorized restaurant users with a summary of sales activity.

Review considerations:

- Date-based filtering.
- Sales data retrieval.
- Calculation consistency.
- Treatment of cancelled and rejected orders.
- Relationship between order and payment records.

Final sales calculation validation remains pending business confirmation.

### E. Order Summary Reporting

The order summary report focused on providing visibility into order activity and status distribution.

Review considerations:

- Order reference and date.
- Order status.
- Ordering mode, where available.
- Order counts and summary information.
- Relevant order amounts.

Final reporting filters and status inclusion rules require confirmation.

### F. Reservation Reporting

The reservation report focused on providing management users with visibility into reservation activities.

Review considerations:

- Reservation date and time.
- Booking reference.
- Party size.
- Confirmed reservations.
- Cancelled reservations.
- No-show reservations.

The planned reservation reporting activities were recorded as completed in the sprint tracking scenario.

# 4. Sprint Performance Analysis

## 4.1 Task Completion Summary

| Workstream | Planned | Completed | Remaining |
|---|---:|---:|---:|
| PB-019 – Payment Information | 10 | 9 | 1 |
| PB-020 – Cash Payment | 10 | 10 | 0 |
| PB-007 – Order Cancellation | 10 | 8 | 2 |
| PB-022 – Daily Sales Report | 10 | 9 | 1 |
| PB-023 – Order Summary Report | 9 | 8 | 1 |
| PB-024 – Reservation Report | 9 | 9 | 0 |
| Integration and Release Readiness | 15 | 12 | 3 |
| **Total** | **73** | **65** | **8** |

## 4.2 Key Observations

| Area | Observation |
|---|---|
| Payment Management | Cash-payment recording activities were completed in the tracking scenario |
| Payment Information | Final validation depends on clarification of payment rules |
| Order Cancellation | Core workflow progressed, with final validation pending |
| Daily Sales Reporting | Report development progressed; calculation validation remains open |
| Order Summary Reporting | Report development progressed; final filters require review |
| Reservation Reporting | Planned reporting activities were completed in the tracking scenario |
| Integration Testing | Cross-module validation progressed but was not fully closed |
| Defect Management | Critical defect verification remains pending |
| Release Readiness | Final readiness assessment has not been confirmed |

## 4.3 Delivery Assessment

The sprint achieved 89.04% task completion.

The remaining work primarily involves validation and release-readiness activities rather than introducing entirely new functionality.

The outcome demonstrates the importance of separating development completion from functional acceptance and production readiness.

# 5. Outstanding Work and Carry-Forward Items

The following eight activities remain open at sprint closure.

| Carry-Forward ID | Related Task | Outstanding Activity | Reason |
|---|---|---|---|
| CF-04-01 | S4-T009 | Final payment information validation | Payment capture and payment-state rules require clarification |
| CF-04-02 | S4-T029 | Final cancellation and order-status validation | Cancellation-related payment and refund rules remain open |
| CF-04-03 | S4-T040 | Final daily sales calculation validation | Sales calculation definitions require business confirmation |
| CF-04-04 | S4-T049 | Final order summary validation | Reporting filters and status treatment require confirmation |
| CF-04-05 | S4-T060 | Payment and order data consistency validation | Dependent payment rules and data checks remain open |
| CF-04-06 | S4-T066 | Complete end-to-end functional testing | Affected workflows require final validation |
| CF-04-07 | S4-T069 | Verify critical defect resolution | Final defect verification remains pending |
| CF-04-08 | S4-T071 | Complete release-readiness checklist | Outstanding validation activities prevent final assessment |

These items should remain visible in the Product Backlog or appropriate delivery tracking mechanism until they are completed and verified.

# 6. Release Readiness Assessment

## 6.1 Release Readiness Summary

| Area | Status | Remarks |
|---|---|---|
| Payment Information | Pending Validation | Payment-rule clarification required |
| Cash Payment Recording | Completed in Tracking Scenario | Planned tasks recorded as completed |
| Order Cancellation | Pending Validation | Cancellation and refund rules require confirmation |
| Daily Sales Reporting | Pending Validation | Sales calculation rules require confirmation |
| Order Summary Reporting | Pending Validation | Final reporting filters require confirmation |
| Reservation Reporting | Completed in Tracking Scenario | Planned tasks recorded as completed |
| Integration Testing | In Progress | Cross-module validation remains open |
| Regression Testing | Review Required | Final verification required |
| Critical Defect Verification | Pending | Critical defect checks remain open |
| Release-readiness Checklist | Pending | Final assessment not completed |

## 6.2 Overall Release Readiness

**Assessment: Not Yet Confirmed**

Although the sprint completed 89.04% of its planned tasks, the remaining work includes important validation activities.

The solution should not be considered production-ready solely on the basis of sprint task completion.

Before release consideration, the following should be completed:

1. Resolve outstanding business clarifications.
2. Complete affected payment and cancellation validations.
3. Verify reporting calculations and filters.
4. Complete cross-module integration testing.
5. Complete end-to-end and regression testing.
6. Verify resolution of critical defects.
7. Review the release-readiness checklist with relevant stakeholders.

# 7. Sprint Retrospective

## 7.1 What Went Well

| Area | Observation |
|---|---|
| Backlog Execution | All six planned backlog items received implementation or validation attention |
| Payment Functionality | Cash-payment recording activities progressed to completion in the tracking scenario |
| Reporting Coverage | All three planned reporting areas received development and validation attention |
| Task Monitoring | Daily progress tracking provided visibility into completed and outstanding work |
| Defect Visibility | Outstanding validation and defect-related work was documented |
| Cross-Module Focus | Integration and regression activities were included in the sprint backlog |
| Traceability | Outstanding activities were linked to their respective task and backlog references |

## 7.2 What Could Be Improved

| Area | Improvement Opportunity |
|---|---|
| Business Clarifications | Payment capture timing and refund rules should be finalized before affected development begins |
| Reporting Definitions | Report fields, calculations, and status filters should be agreed earlier |
| Integration Planning | Integration testing should begin earlier in the sprint |
| Test Data | Representative payment, order, and reservation records should be prepared before testing |
| Release Planning | Release-readiness criteria should be reviewed before the final sprint |
| Task Allocation | Sufficient time should be reserved for end-to-end validation and defect retesting |
| Dependency Management | Dependencies across payment, cancellation, and reporting modules should be tracked together |

## 7.3 Key Learnings

1. Payment-related functionality depends on clear business decisions about payment capture and transaction states.
2. Cancellation workflows must be aligned with payment and refund rules to avoid inconsistent outcomes.
3. Reporting requirements must define calculations and inclusion criteria, not just report names and fields.
4. Data consistency across modules is essential for reliable business reporting.
5. Integration and regression testing should be planned throughout development.
6. Sprint completion and production release readiness are separate milestones.
7. Outstanding work must be explicitly tracked rather than treated as completed because the sprint has ended.

# 8. Retrospective Action Items

| Action ID | Action Item | Suggested Owner | Priority |
|---|---|---|---|
| RA-04-01 | Finalize digital payment capture timing | Business Analyst / Restaurant Manager | High |
| RA-04-02 | Confirm cancellation and refund policies | Business Analyst / Product Owner | High |
| RA-04-03 | Finalize daily sales calculation rules | Business Analyst / Restaurant Manager | High |
| RA-04-04 | Confirm order summary filters and status categories | Business Analyst | Medium |
| RA-04-05 | Complete payment and order data consistency checks | Development Team / QA Team | High |
| RA-04-06 | Complete end-to-end and regression testing | QA Team | High |
| RA-04-07 | Verify resolution of critical defects | QA Team | High |
| RA-04-08 | Complete release-readiness assessment | Business Analyst / QA Team | High |

# 9. Overall Agile Delivery Summary

The four-sprint Agile plan covered the following major delivery areas:

| Sprint | Focus | Tracking Outcome |
|---|---|---|
| Sprint 1 | Foundation and Menu Management | 29 of 29 tasks completed |
| Sprint 2 | Online Ordering and Kitchen Operations | 42 of 47 tasks completed |
| Sprint 3 | Table Reservation Management | 45 of 50 tasks completed |
| Sprint 4 | Payments, Reporting and Release Readiness | 65 of 73 tasks completed |

### 9.1 Overall Task Summary

| Metric | Total |
|---|---:|
| Planned Tasks Across Four Sprints | 199 |
| Completed Tasks | 181 |
| Remaining Tasks | 18 |
| Overall Completion | 90.95% |

*The figures consolidate the illustrative sprint tracking scenarios documented across the four sprints. They should not be interpreted as independently verified delivery results or formal product acceptance.*

### 9.2 Overall Delivery Observations

- Sprint 1 established the foundation and menu-related capabilities.
- Sprint 2 progressed customer ordering and kitchen operations.
- Sprint 3 progressed online table reservation and staff reservation management.
- Sprint 4 progressed payment and reporting capabilities and assessed release readiness.
- Outstanding tasks from Sprints 2, 3, and 4 must be tracked to closure.
- Formal product acceptance and production release remain separate activities requiring appropriate review.

# 10. Recommended Next Steps

Following completion of the four planned Sprints, the following activities are recommended:

1. Consolidate outstanding tasks from all four Sprints.
2. Prioritize unresolved business clarifications.
3. Complete pending integration and regression testing.
4. Review functional requirements and acceptance criteria for completeness.
5. Conduct business review and UAT planning.
6. Prepare the final defect and issue register.
7. Complete the release-readiness checklist.
8. Review deployment, operational handover, and support requirements.
9. Obtain appropriate stakeholder acceptance before any production release decision.

# 11. Conclusion

Sprint 4 completed 65 of the 73 planned tasks, achieving 89.04% progress in the illustrative tracking scenario.

The sprint made substantial progress in payment management, order cancellation, and business reporting.

Eight tasks remained open, primarily involving business-rule clarification, reporting validation, integration testing, and release-readiness activities.

The Sprint 4 goal was therefore partially achieved, and overall release readiness remains unconfirmed.

The retrospective highlights the importance of early business clarification, clear reporting definitions, incremental integration testing, and explicit release-readiness criteria.

The four-sprint Agile planning and tracking cycle provides a structured basis for reviewing delivery progress and identifying the remaining activities required before business acceptance and release consideration.

---

# 12. Document Review and Approval

| Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Sprint documentation and traceability review | Prepared |
| Product Owner | Review of product outcomes and backlog priorities | Pending Review |
| Development Team | Technical review of completed and outstanding work | Pending Review |
| QA Team | Review of testing and defect status | Pending Review |
| Restaurant Manager | Business review of payment and reporting requirements | Pending Review |
| Project Sponsor | Overall project review | Pending Review |

---

**End of Document**