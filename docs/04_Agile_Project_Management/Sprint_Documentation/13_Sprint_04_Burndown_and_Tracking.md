# Sprint 4 Burndown and Tracking

## DineEase – Restaurant Online Ordering & Table Reservation System

---

# Document Control

| Attribute | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Project ID | DINE-BA-001 |
| Document Name | Sprint 4 Burndown and Tracking |
| Document ID | DINE-AGILE-013 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 26 December 2026 |
| Sprint ID | SPRINT-04 |
| Sprint Duration | 14 December 2026 – 25 December 2026 |
| Version | 1.0 |
| Status | Draft for Review |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to track Sprint 4 progress against the planned Sprint Backlog.

It records daily task completion, remaining work, blockers, dependencies, and carry-forward activities.

The document also provides an overview of sprint progress to support the Sprint Review and Retrospective.

## 1.2 Sprint Goal

Complete the planned payment and reporting capabilities, validate cross-module workflows, and prepare the initial DineEase release for business review.

## 1.3 Sprint Scope

Sprint 4 includes the following six Product Backlog Items:

| Backlog ID | User Story | Description | Priority |
|---|---|---|---|
| PB-019 | US-019 | Review Payment Information | Must Have |
| PB-020 | US-020 | Record Cash Payment | Must Have |
| PB-007 | US-007 | Request Order Cancellation | Should Have |
| PB-022 | US-022 | Generate Daily Sales Report | Should Have |
| PB-023 | US-023 | Generate Order Summary Report | Should Have |
| PB-024 | US-024 | Generate Reservation Report | Should Have |

The sprint also includes cross-module integration, regression testing, defect management, and release-readiness activities.

# 2. Sprint Progress Summary

## 2.1 Planned vs Completed Tasks

The following illustrative tracking scenario is used to demonstrate sprint progress.

| Metric | Value |
|---|---:|
| Total Planned Tasks | 73 |
| Completed Tasks | 65 |
| Remaining Tasks | 8 |
| Completion Percentage | 89.04% |
| Remaining Percentage | 10.96% |
| Sprint Duration | 10 Working Days |

**Overall Progress: 89.04%**

The team completed the majority of planned implementation and validation activities. Eight tasks remained open at the end of the sprint, primarily involving unresolved business clarifications, integration validation, and release-readiness checks.

## 2.2 Daily Sprint Tracking

The following table presents the daily tracking summary.

| Date | Planned Working Day | Tasks Completed Today | Remaining Tasks | Cumulative Completion |
|---|---:|---:|---:|---:|
| 14 Dec 2026 | Day 1 | 5 | 68 | 6.85% |
| 15 Dec 2026 | Day 2 | 6 | 62 | 15.07% |
| 16 Dec 2026 | Day 3 | 7 | 55 | 24.66% |
| 17 Dec 2026 | Day 4 | 7 | 48 | 34.25% |
| 18 Dec 2026 | Day 5 | 6 | 42 | 42.47% |
| 21 Dec 2026 | Day 6 | 7 | 35 | 52.05% |
| 22 Dec 2026 | Day 7 | 7 | 28 | 61.64% |
| 23 Dec 2026 | Day 8 | 7 | 21 | 71.23% |
| 24 Dec 2026 | Day 9 | 7 | 14 | 80.82% |
| 25 Dec 2026 | Day 10 | 6 | 8 | 89.04% |
| **Total** | **10 Days** | **65** | **8** | **89.04%** |

*The tracking figures represent an illustrative portfolio scenario for demonstrating Agile sprint monitoring.*

# 3. Burndown Chart

The burndown chart represents the reduction in remaining tasks throughout Sprint 4.

## 3.1 Daily Remaining Work

| Sprint Day | Date | Remaining Tasks |
|---|---|---:|
| Start | 14 Dec 2026 | 73 |
| Day 1 | 14 Dec 2026 | 68 |
| Day 2 | 15 Dec 2026 | 62 |
| Day 3 | 16 Dec 2026 | 55 |
| Day 4 | 17 Dec 2026 | 48 |
| Day 5 | 18 Dec 2026 | 42 |
| Day 6 | 21 Dec 2026 | 35 |
| Day 7 | 22 Dec 2026 | 28 |
| Day 8 | 23 Dec 2026 | 21 |
| Day 9 | 24 Dec 2026 | 14 |
| Day 10 | 25 Dec 2026 | 8 |

## 3.2 Burndown Chart – Mermaid

```mermaid
xychart-beta
    title "Sprint 4 – Remaining Tasks"
    x-axis ["Start", "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"]
    y-axis "Remaining Tasks" 0 --> 80
    line [73, 68, 62, 55, 48, 42, 35, 28, 21, 14, 8]
```

## 3.3 Burndown Interpretation

- Sprint execution started with 73 planned tasks.
- Work progressed consistently across the ten working days.
- A total of 65 tasks were completed.
- Eight tasks remained at the end of the sprint.
- The remaining work was concentrated around payment-rule clarification, reporting validation, and cross-module release checks.

The sprint did not achieve 100% task completion. The remaining work must be reviewed and appropriately prioritized before release-readiness decisions are finalized.

# 4. Backlog Item Progress

| Backlog ID | Description | Planned Tasks | Completed | Remaining |
|---|---|---:|---:|---:|
| PB-019 | Review Payment Information | 10 | 9 | 1 |
| PB-020 | Record Cash Payment | 10 | 10 | 0 |
| PB-007 | Request Order Cancellation | 10 | 8 | 2 |
| PB-022 | Daily Sales Report | 10 | 9 | 1 |
| PB-023 | Order Summary Report | 9 | 8 | 1 |
| PB-024 | Reservation Report | 9 | 9 | 0 |
| Integration and Release Readiness | Cross-module activities | 15 | 12 | 3 |
| **Total** | | **73** | **65** | **8** |

# 5. Remaining Tasks and Carry-Forward Items

The following tasks remain open at the end of Sprint 4.

| Carry-Forward ID | Task ID | Related Backlog | Outstanding Activity | Reason |
|---|---|---|---|---|
| CF-04-01 | S4-T009 | PB-019 | Final payment information validation | Payment capture and payment-state rules require clarification |
| CF-04-02 | S4-T029 | PB-007 | Final cancellation and order-status validation | Cancellation-related payment and refund rules remain open |
| CF-04-03 | S4-T040 | PB-022 | Final daily sales calculation validation | Sales calculation definitions require business confirmation |
| CF-04-04 | S4-T049 | PB-023 | Final order summary validation | Final reporting filters and status treatment require confirmation |
| CF-04-05 | S4-T060 | Integration | Validate payment and order data consistency | Dependent payment rules and data checks remain open |
| CF-04-06 | S4-T066 | Integration | Complete end-to-end functional testing | Pending completion of affected workflows |
| CF-04-07 | S4-T069 | Integration | Validate critical defect resolution | Final verification remains pending |
| CF-04-08 | S4-T071 | Release Readiness | Complete release-readiness checklist | Outstanding validation items prevent final readiness assessment |

These items must remain visible in the project backlog and should not be treated as completed until their applicable validation conditions are satisfied.

# 6. Blocker and Dependency Tracking

## 6.1 Identified Blockers

| Blocker ID | Description | Impacted Area | Recommended Action |
|---|---|---|---|
| BLK-04-01 | Payment capture timing remains unresolved | Payment Management | Obtain business clarification |
| BLK-04-02 | Refund rules for cancelled orders remain unresolved | Order Cancellation | Confirm cancellation and refund policy |
| BLK-04-03 | Daily sales calculation definitions require confirmation | Sales Reporting | Finalize report calculation rules |
| BLK-04-04 | Order summary status filters require final review | Order Reporting | Confirm report inclusion and exclusion criteria |
| BLK-04-05 | Cross-module validation depends on resolved business rules | Integration Testing | Complete clarification and retest affected workflows |

## 6.2 Dependency Review

The following dependencies require attention:

1. Payment workflow decisions must be finalized before payment-related validation can be closed.
2. Cancellation behavior must remain consistent with the agreed order lifecycle.
3. Reporting calculations must be based on approved business definitions.
4. Order and payment records must remain consistent across the relevant modules.
5. Critical defects must be verified before release readiness is assessed.

# 7. Sprint Performance Analysis

## 7.1 Completion Analysis

The sprint achieved 65 completed tasks out of 73 planned tasks.

This represents 89.04% completion.

The remaining 8 tasks were primarily associated with validation and release-readiness activities rather than entirely new functionality.

## 7.2 Key Observations

| Area | Observation |
|---|---|
| Payment Management | Cash-payment recording activities were completed in the tracking scenario |
| Payment Information | Final validation remains dependent on payment-rule clarification |
| Order Cancellation | Core workflow progressed, with final validation pending |
| Daily Sales Reporting | Reporting functionality progressed; calculation validation remains open |
| Order Summary Reporting | Report implementation progressed; final status-filter validation remains open |
| Reservation Reporting | Planned reservation reporting activities were completed in the tracking scenario |
| Integration Testing | Cross-module validation progressed but was not fully closed |
| Release Readiness | Final checklist and critical defect verification remain pending |

## 7.3 Sprint Goal Assessment

**Outcome: Partially Achieved**

The sprint made substantial progress toward completing payment and reporting functionality.

However, the outstanding tasks affect important validation and release-readiness activities.

The sprint goal should therefore be treated as partially achieved until the remaining business clarifications, integration checks, and release-readiness conditions are addressed.

# 8. Recommended Next Actions

| Action ID | Recommended Action | Suggested Owner | Priority |
|---|---|---|---|
| NA-04-01 | Finalize payment capture timing | Business Analyst / Restaurant Manager | High |
| NA-04-02 | Confirm refund and cancellation rules | Business Analyst / Product Owner | High |
| NA-04-03 | Finalize daily sales calculation definitions | Business Analyst / Restaurant Manager | High |
| NA-04-04 | Validate order summary reporting filters | Business Analyst / QA Team | Medium |
| NA-04-05 | Complete payment and order integration validation | Development Team / QA Team | High |
| NA-04-06 | Complete end-to-end testing | QA Team | High |
| NA-04-07 | Verify critical defect resolution | QA Team | High |
| NA-04-08 | Complete release-readiness assessment | Business Analyst / QA Team | High |

# 9. Release Readiness Snapshot

The following snapshot summarizes the status at sprint closure.

| Release Readiness Area | Status | Remarks |
|---|---|---|
| Payment Information | Pending Validation | Final payment rules require clarification |
| Cash Payment Recording | Completed in Tracking Scenario | Planned tasks recorded as completed |
| Order Cancellation | Pending Validation | Final cancellation-related rules require confirmation |
| Daily Sales Reporting | Pending Validation | Calculation rules require confirmation |
| Order Summary Reporting | Pending Validation | Final filters require confirmation |
| Reservation Reporting | Completed in Tracking Scenario | Planned tasks recorded as completed |
| Integration Testing | In Progress | Eight sprint tasks remain open across workstreams |
| Regression Testing | Review Required | Final verification must be completed |
| Critical Defect Verification | Pending | Release-blocking defect checks remain open |
| Release Readiness Checklist | Pending | Final assessment not yet complete |

**Overall Release Readiness: Not Yet Confirmed**

The sprint's task completion percentage must not be treated as evidence that the product is ready for production release.

# 10. Conclusion

Sprint 4 completed 65 of the 73 planned tasks, achieving 89.04% progress in the illustrative tracking scenario.

The sprint delivered substantial progress across payment management, order cancellation, and business reporting.

Eight tasks remained open, mainly involving business-rule clarification, data validation, integration testing, and release-readiness activities.

The Sprint 4 outcome is therefore classified as partially achieved.

The remaining tasks should be tracked to closure, and production release should only be considered after the applicable business, functional, integration, and quality conditions have been reviewed.

---

**End of Document**