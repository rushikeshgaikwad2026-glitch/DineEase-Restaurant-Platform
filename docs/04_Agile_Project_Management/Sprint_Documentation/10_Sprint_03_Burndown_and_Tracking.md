# Sprint 3 Burndown and Tracking

## Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document ID | DINE-AGILE-010 |
| Document Version | 1.0 |
| Document Date | 12 December 2026 |
| Sprint | Sprint 3 – Table Reservation Management |
| Sprint Duration | 30 November 2026 – 11 December 2026 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Status | Portfolio Tracking Record |

---

## 1. Purpose

This document presents the Sprint 3 progress-tracking approach for the DineEase project.

It records the planned task workload, daily task completion, remaining work, identified blockers, and overall sprint outcome.

The burndown tracking helps the project team monitor progress toward the Sprint Goal and identify issues that may affect delivery.

The progress figures in this document represent an illustrative portfolio scenario based on the 50 tasks defined in the Sprint 3 Backlog. They should not be interpreted as independently verified project execution records.

## 2. Sprint Overview

### 2.1 Sprint Goal

Provide customers with an online table reservation capability and enable restaurant staff to monitor and manage reservation activities.

### 2.2 Sprint Scope

Sprint 3 includes the following six Product Backlog Items:

| Backlog ID | User Story | Description |
|---|---|---|
| PB-008 | US-008 | Create Table Reservation |
| PB-011 | US-011 | Reservation Confirmation |
| PB-015 | US-015 | Review Table Reservations |
| PB-009 | US-009 | Modify Table Reservation |
| PB-010 | US-010 | Cancel Table Reservation |
| PB-016 | US-016 | Manage Reservation No-Shows |

### 2.3 Sprint Workload

| Metric | Value |
|---|---:|
| Total Planned Tasks | 50 |
| Initial Remaining Tasks | 50 |
| Completed Tasks | 45 |
| Remaining Tasks | 5 |
| Sprint Completion | 90% |
| Sprint Duration | 10 Working Days |

## 3. Sprint Burndown Tracking

### 3.1 Daily Tracking

The following table illustrates daily task progress during Sprint 3.

| Date | Starting Remaining Tasks | Tasks Completed Today | Actual Remaining Tasks | Blockers / Observations |
|---|---:|---:|---:|---|
| 30 Nov 2026 | 50 | 4 | 46 | Reservation development activities initiated |
| 01 Dec 2026 | 46 | 5 | 41 | Reservation form and interface activities progressed |
| 02 Dec 2026 | 41 | 5 | 36 | Availability validation activities progressed |
| 03 Dec 2026 | 36 | 5 | 31 | Reservation creation and reference generation progressed |
| 04 Dec 2026 | 31 | 4 | 27 | Confirmation workflow activities continued |
| 07 Dec 2026 | 27 | 5 | 22 | Staff reservation dashboard activities progressed |
| 08 Dec 2026 | 22 | 5 | 17 | Modification and cancellation workflows progressed |
| 09 Dec 2026 | 17 | 5 | 12 | No-show management activities progressed |
| 10 Dec 2026 | 12 | 4 | 8 | Integration and validation activities identified pending dependencies |
| 11 Dec 2026 | 8 | 3 | 5 | Five tasks carried forward for clarification and further validation |

### 3.2 Burndown Summary

| Metric | Result |
|---|---:|
| Initial Task Count | 50 |
| Total Tasks Completed | 45 |
| Remaining Tasks | 5 |
| Completion Percentage | 90% |
| Outstanding Percentage | 10% |

**Completion Calculation:**

Completion Percentage = (Completed Tasks / Total Planned Tasks) × 100

= (45 / 50) × 100

= 90%

## 4. Sprint Progress Analysis

### 4.1 Progress Observations

The illustrative tracking scenario indicates the following:

1. Customer reservation creation activities progressed consistently.
2. Reservation reference generation and confirmation functionality advanced.
3. Restaurant staff reservation review capabilities progressed.
4. Reservation modification and cancellation workflows were addressed.
5. No-show management functionality progressed.
6. Availability validation and table allocation remained dependent on final business rules.
7. Integration and regression testing identified outstanding activities requiring further attention.

### 4.2 Backlog Item Progress Status

| Backlog Item | Progress Status | Observation |
|---|---|---|
| PB-008 – Create Table Reservation | Partially Completed | Reservation creation progressed; final availability validation requires confirmed table allocation rules |
| PB-011 – Reservation Confirmation | Partially Completed | Confirmation workflow progressed; notification channel clarification remains relevant |
| PB-015 – Review Table Reservations | Completed in Scenario | Core staff reservation listing and review activities completed |
| PB-009 – Modify Table Reservation | Completed in Scenario | Core modification workflow progressed through validation |
| PB-010 – Cancel Table Reservation | Completed in Scenario | Core cancellation workflow and allocation release activities completed |
| PB-016 – Manage Reservation No-Shows | Partially Completed | Core no-show processing progressed; remaining integration validation is pending |

*These statuses represent the illustrative scenario and are not evidence of independently verified delivery or formal acceptance.*

## 5. Blockers and Issues

### 5.1 Identified Blockers

| Blocker ID | Description | Impact | Status |
|---|---|---|---|
| BLK-03-01 | Table capacities and seating arrangements require confirmation | Affects accurate table availability and allocation | Open |
| BLK-03-02 | Reservation time-slot and operating-hour rules require confirmation | Affects eligible booking time validation | Open |
| BLK-03-03 | Notification channels have not been finalized | Affects completion of the confirmation notification workflow | Open |
| BLK-03-04 | Final integration validation is required for reservation availability and table release | Delays closure of dependent tasks | In Progress |

### 5.2 Blocker Impact

The primary concern is the dependency on confirmed table allocation rules.

The restaurant operates approximately 20 tables, but the capacity and seating configuration of each table must be established before the system can reliably allocate tables to different party sizes.

For example, a reservation for two customers may require a different allocation decision from a reservation for six customers.

The system must also prevent overlapping reservations for the same table during the planned 90-minute reservation duration.

Until these rules are confirmed, availability validation should not be treated as fully finalized.

## 6. Remaining Tasks and Carry-Forward Items

Five tasks remain outstanding at the end of the Sprint 3 tracking period.

| Carry-Forward ID | Related Backlog Item | Pending Activity | Reason |
|---|---|---|---|
| CF-03-01 | PB-008 | Complete final table availability and allocation validation | Table capacities and allocation rules require confirmation |
| CF-03-02 | PB-011 | Complete confirmation notification integration validation | Notification channel clarification pending |
| CF-03-03 | PB-015 | Complete final reservation dashboard integration validation | Dependent reservation data validation |
| CF-03-04 | PB-009 | Complete modification and availability regression validation | Requires confirmed allocation rules |
| CF-03-05 | PB-016 | Complete no-show and table release integration validation | Dependent availability and allocation validation |

These tasks should be reviewed during the next backlog refinement and sprint planning activities.

Unfinished tasks should be re-prioritized based on business value, dependencies, and delivery capacity.

## 7. Sprint Outcome

### 7.1 Overall Assessment

The illustrative Sprint 3 scenario demonstrates substantial progress toward enabling online table reservation and restaurant reservation management.

Core customer and staff workflows progressed across reservation creation, confirmation, modification, cancellation, and no-show management.

However, the finalization of table allocation rules and notification integration remained dependent on unresolved business clarifications.

### 7.2 Sprint Outcome Summary

| Evaluation Area | Outcome |
|---|---|
| Sprint Goal | Partially Achieved |
| Planned Tasks | 50 |
| Completed Tasks | 45 |
| Outstanding Tasks | 5 |
| Completion Rate | 90% |
| Major Dependency | Table capacity and allocation clarification |
| Additional Dependency | Notification channel clarification |
| Follow-up Required | Yes |

### 7.3 Recommended Follow-up Actions

1. Confirm table capacities and seating arrangements.
2. Finalize restaurant operating hours and reservation time slots.
3. Establish table allocation and overlap-prevention rules.
4. Confirm the notification channels for reservation confirmation.
5. Review and prioritize the five outstanding tasks.
6. Complete the remaining integration and regression testing.
7. Reassess the readiness of reservation functionality before release preparation.

## 8. Burndown Tracking Methodology

The following tracking practices are recommended for Sprint monitoring:

- Update remaining task counts at the end of each working day.
- Record tasks as completed only after their defined completion conditions are satisfied.
- Identify blockers as soon as they affect delivery.
- Review dependencies during daily stand-ups.
- Escalate unresolved business decisions.
- Monitor testing and validation activities throughout the sprint.
- Reassess unfinished work during sprint closure.

## 9. Conclusion

Sprint 3 made substantial progress toward the DineEase table reservation management capabilities.

The illustrative tracking scenario records 45 completed tasks out of 50 planned tasks, resulting in a 90% completion rate.

The core reservation creation, confirmation, modification, cancellation, staff review, and no-show workflows progressed during the sprint.

The remaining five tasks are associated with table allocation clarification, notification integration, and dependent validation activities.

These items should be reviewed and prioritized before the next sprint to support a smoother transition into payment management, reporting, and release readiness.

---

**Document Prepared By:** Mr. Rushikesh Gaikwad (BA)  
**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Document ID:** DINE-AGILE-010