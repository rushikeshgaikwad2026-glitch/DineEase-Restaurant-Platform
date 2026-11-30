# Sprint 2 Burndown and Tracking

## Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document ID | DINE-AGILE-007 |
| Document Version | 1.0 |
| Document Date | 27 November 2026 |
| Sprint | Sprint 2 |
| Sprint Duration | 16 November 2026 – 27 November 2026 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Status | Portfolio Tracking Record |

---

## 1. Purpose

This document presents the Sprint 2 progress-tracking approach for the DineEase project.

The burndown tracking records the planned task workload, daily task completion, remaining work, blockers, and sprint outcome.

It helps the project team understand whether sprint activities are progressing as expected and identify issues that may affect the achievement of the Sprint Goal.

The tracking scenario in this document is an illustrative portfolio demonstration based on the 47 tasks defined in the Sprint 2 Backlog.

## 2. Sprint Overview

### 2.1 Sprint Goal

Enable customers to submit online food orders and provide restaurant staff and kitchen staff with the capabilities to review, confirm, reject, prepare, and track orders.

### 2.2 Sprint Scope

Sprint 2 includes the following eight Product Backlog Items:

| Backlog ID | User Story | Description |
|---|---|---|
| PB-003 | US-003 | Place Food Order |
| PB-004 | US-004 | Guest Checkout |
| PB-005 | US-005 | Select Ordering Mode |
| PB-012 | US-012 | Review Incoming Orders |
| PB-013 | US-013 | Confirm or Reject Orders |
| PB-006 | US-006 | Track Order Status |
| PB-017 | US-017 | View Confirmed Kitchen Orders |
| PB-018 | US-018 | Update Food Preparation Status |

### 2.3 Sprint Workload

| Metric | Value |
|---|---:|
| Total Planned Tasks | 47 |
| Initial Remaining Tasks | 47 |
| Completed Tasks | 42 |
| Remaining Tasks | 5 |
| Sprint Completion | 89.36% |
| Sprint Duration | 10 Working Days |

## 3. Sprint Burndown Tracking

### 3.1 Daily Tracking

The following table illustrates daily task progress during the Sprint 2 period.

| Date | Starting Remaining Tasks | Tasks Completed Today | Actual Remaining Tasks | Blockers / Observations |
|---|---:|---:|---:|---|
| 16 Nov 2026 | 47 | 4 | 43 | Initial development activities started |
| 17 Nov 2026 | 43 | 5 | 38 | No major blockers identified |
| 18 Nov 2026 | 38 | 4 | 34 | Order validation activities continued |
| 19 Nov 2026 | 34 | 5 | 29 | Guest checkout functionality progressed |
| 20 Nov 2026 | 29 | 4 | 25 | Ordering mode clarification remained open |
| 23 Nov 2026 | 25 | 5 | 20 | Staff order review functionality progressed |
| 24 Nov 2026 | 20 | 5 | 15 | Order confirmation and rejection activities progressed |
| 25 Nov 2026 | 15 | 4 | 11 | Kitchen dashboard integration activities continued |
| 26 Nov 2026 | 11 | 3 | 8 | Testing identified pending ordering-mode dependencies |
| 27 Nov 2026 | 8 | 3 | 5 | Five tasks carried forward for further clarification and completion |

### 3.2 Burndown Summary

| Metric | Result |
|---|---:|
| Initial Task Count | 47 |
| Total Tasks Completed | 42 |
| Remaining Tasks | 5 |
| Completion Percentage | 89.36% |
| Outstanding Percentage | 10.64% |

**Completion Calculation:**

Completion Percentage = (Completed Tasks / Total Planned Tasks) × 100

= (42 / 47) × 100

= 89.36%

## 4. Sprint Progress Analysis

### 4.1 Progress Observations

The illustrative tracking scenario indicates the following:

1. Sprint activities progressed consistently across the ten working days.
2. Customer order placement and guest checkout activities received substantial progress.
3. Restaurant staff order review and confirmation workflows progressed.
4. Kitchen dashboard and food preparation status activities moved forward.
5. Integration and testing activities helped identify dependencies that required further attention.
6. The dine-in ordering workflow remained dependent on clarification of the final ordering method.

### 4.2 Sprint Progress Status

| Area | Progress Status | Observation |
|---|---|---|
| Food Order Placement | Completed | Core order submission activities completed |
| Guest Checkout | Completed | Guest checkout activities completed |
| Ordering Mode Selection | Partially Completed | Takeaway flow progressed; dine-in workflow requires clarification |
| Staff Order Review | Completed | Incoming order review activities completed |
| Order Confirmation / Rejection | Completed | Staff decision workflow completed |
| Customer Order Tracking | Completed | Core order status tracking activities completed |
| Kitchen Dashboard | Completed | Confirmed kitchen order visibility activities completed |
| Food Preparation Status | Partially Completed | Core status updates progressed; dependent integration work remains |

*The completion labels above represent the illustrative tracking scenario and are not evidence of independently verified production delivery.*

## 5. Blockers and Issues

### 5.1 Identified Blockers

| Blocker ID | Description | Impact | Status |
|---|---|---|---|
| BLK-02-01 | Final dine-in ordering method has not been clarified | Prevents finalization of the dine-in ordering workflow | Open |
| BLK-02-02 | Dine-in workflow dependencies affect related ordering-mode validation | Limits completion of dependent tasks | Open |
| BLK-02-03 | Additional integration validation is required for the remaining ordering-mode activities | Delays closure of dependent tasks | In Progress |

### 5.2 Blocker Impact

The primary blocker is the unresolved dine-in ordering method.

Two possible approaches require consideration:

- Advance ordering: Customers select dine-in before submitting an order online.
- QR-based ordering: Customers scan a QR code at their table and place orders from there.

The final approach must be clarified before the dine-in workflow and its dependent validation activities can be finalized.

The takeaway ordering workflow can continue independently of this clarification.

## 6. Remaining Tasks and Carry-Forward Items

Five tasks remain outstanding at the end of the Sprint 2 tracking period.

| Carry-Forward ID | Related Backlog Item | Pending Activity | Reason |
|---|---|---|---|
| CF-02-01 | PB-005 | Finalize dine-in ordering workflow | Ordering method clarification required |
| CF-02-02 | PB-005 | Complete dine-in ordering-mode validation | Dependent on final workflow decision |
| CF-02-03 | PB-018 | Complete remaining preparation-status integration validation | Dependent integration work |
| CF-02-04 | PB-006 | Complete remaining end-to-end order tracking validation | Dependent workflow validation |
| CF-02-05 | PB-003 | Complete final integrated order-flow regression testing | Requires closure of dependent workflow tests |

These items should be reviewed during the next backlog refinement and sprint planning activities.

Any carry-forward work must be re-prioritized and explicitly considered during the next sprint planning process.

## 7. Sprint Outcome

### 7.1 Overall Assessment

Sprint 2 demonstrates substantial progress toward enabling online food ordering and restaurant order management.

The customer ordering, guest checkout, staff review, order decision, kitchen visibility, and order tracking capabilities progressed significantly.

However, the unresolved dine-in ordering method and dependent integration activities prevented all planned tasks from reaching completion within the sprint.

### 7.2 Sprint Outcome Summary

| Evaluation Area | Outcome |
|---|---|
| Sprint Goal | Partially Achieved |
| Planned Tasks | 47 |
| Completed Tasks | 42 |
| Outstanding Tasks | 5 |
| Completion Rate | 89.36% |
| Major Blocker | Dine-in ordering method clarification |
| Follow-up Required | Yes |

### 7.3 Recommended Follow-up Actions

1. Obtain clarification on the preferred dine-in ordering method.
2. Review the five outstanding tasks and determine their priority.
3. Complete the remaining integration and regression testing.
4. Reassess dependencies between ordering-mode selection, order placement, and order tracking.
5. Carry forward approved unfinished work into the appropriate backlog and sprint.

## 8. Burndown Tracking Methodology

The following tracking practices are recommended for sprint monitoring:

- Update remaining task counts at the end of each working day.
- Record completed tasks only when their defined completion conditions are met.
- Document blockers as soon as they are identified.
- Review outstanding tasks during daily stand-ups.
- Escalate dependencies that require business clarification.
- Reassess sprint scope when unresolved blockers affect the Sprint Goal.

## 9. Conclusion

Sprint 2 made meaningful progress toward the DineEase online ordering and kitchen operations capabilities.

The illustrative tracking scenario records 42 completed tasks out of 47 planned tasks, resulting in an 89.36% completion rate.

The remaining five tasks are primarily associated with the unresolved dine-in ordering workflow and dependent integration and validation activities.

These items should be reviewed during the next sprint planning cycle to ensure that unfinished work is properly prioritized and that the remaining business clarification is addressed.

---

**Document Prepared By:** Mr. Rushikesh Gaikwad (BA)  
**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Document ID:** DINE-AGILE-007