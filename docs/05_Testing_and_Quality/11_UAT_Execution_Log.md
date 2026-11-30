# DINEEASE – UAT EXECUTION LOG

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | UAT Execution Log |
| Document ID | DINE-UAT-003 |
| Version | 1.0 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 18 January 2027 |
| Document Status | Initial Baseline |
| Project Organization | TechBridge Solutions |
| Client Organization | The Urban Tadka |

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to maintain a consolidated record of User Acceptance Testing activities for the DineEase application.

It tracks the execution status of UAT scenarios, records actual business outcomes, identifies issues and provides visibility into overall UAT progress.

### 1.2 Objectives

- Maintain a central register of all planned UAT scenarios.
- Record execution dates and responsible participants.
- Compare expected and actual business outcomes.
- Track passed, failed and blocked scenarios.
- Link UAT issues to the central Defect Log.
- Monitor outstanding business clarifications.
- Support UAT completion assessment and sign-off.

### 1.3 Reference Documents

| Document ID | Reference Document |
|---|---|
| DINE-UAT-001 | UAT Plan |
| DINE-UAT-002 | UAT Test Scenarios and Scripts |
| DINE-TEST-004 | Detailed Test Cases |
| DINE-TEST-005 | Requirements Traceability Matrix |
| DINE-TEST-007 | Test Execution Log |
| DINE-TEST-008 | Defect Log |

---

## 2. UAT Execution Approach

### 2.1 Execution Process

The following process should be followed during UAT:

1. Select the UAT scenario to be executed.
2. Confirm that all scenario preconditions are satisfied.
3. Assign the scenario to an appropriate business participant.
4. Execute the documented test steps.
5. Record the actual outcome.
6. Compare the actual outcome with the expected result.
7. Assign an execution status.
8. Record defects or business feedback where applicable.
9. Attach relevant supporting evidence.
10. Retest scenarios when approved corrections are available.

### 2.2 Execution Status Definitions

| Status | Meaning |
|---|---|
| Not Executed | Testing has not started |
| Passed | Actual result satisfies the expected business outcome |
| Failed | Actual result does not satisfy the expected business outcome |
| Blocked | Testing cannot proceed because a dependency or prerequisite is unresolved |
| Retest Required | A previously failed scenario requires another execution |
| Not Applicable | Scenario has been formally excluded from the approved UAT scope |

### 2.3 Execution Result Rules

- A scenario must not be marked Passed without execution evidence.
- A scenario must not be marked Failed solely because a business clarification is pending.
- A blocked scenario must include its dependency or reason.
- A failed scenario should be linked to a defect or documented business issue.
- A retested scenario should retain its earlier execution history.
- Final acceptance should be based on actual results and stakeholder review.

---

## 3. UAT Execution Summary – Initial Baseline

The following baseline represents the planned UAT scenario inventory before execution.

| Metric | Initial Count |
|---|---:|
| Total UAT Scenarios | 25 |
| Passed | 0 |
| Failed | 0 |
| Not Executed | 13 |
| Blocked | 12 |
| Retest Required | 0 |
| Not Applicable | 0 |
| Total Accounted For | 25 |

**Initial execution progress:** 0 of 25 scenarios executed.

**Initial pass rate:** Not applicable because no scenarios have been executed.

The blocked scenarios include dependencies requiring clarification or configuration. Their exact reasons are recorded in the scenario register.

---

## 4. Detailed UAT Scenario Execution Register

The following register contains all 25 scenarios defined in the UAT Test Scenarios document.

| UAT ID | Scenario Description | Assigned Participant | Initial Status | Actual Result |
|---|---|---|---|---|
| UAT-001 | Browse Restaurant Menu | Customer | Not Executed | Pending |
| UAT-002 | Place a Takeaway Food Order | Customer | Not Executed | Pending |
| UAT-003 | Complete Guest Checkout | Customer | Not Executed | Pending |
| UAT-004 | Place an Order Containing Multiple Items | Customer | Not Executed | Pending |
| UAT-005 | Validate Ordering Mode Selection | Customer | Blocked | Pending |
| UAT-006 | Review Incoming Orders | Restaurant Manager | Not Executed | Pending |
| UAT-007 | Confirm an Incoming Order | Restaurant Manager | Not Executed | Pending |
| UAT-008 | Reject an Incoming Order | Restaurant Manager | Not Executed | Pending |
| UAT-009 | Review and Process Kitchen Orders | Kitchen Staff | Not Executed | Pending |
| UAT-010 | Track Order Progress | Customer | Not Executed | Pending |
| UAT-011 | Request Order Cancellation | Customer | Not Executed | Pending |
| UAT-012 | Review and Process Order Cancellation Request | Restaurant Manager | Blocked | Pending |
| UAT-013 | Create a Table Reservation | Customer | Blocked | Pending |
| UAT-014 | Review Table Reservations | Restaurant Manager | Not Executed | Pending |
| UAT-015 | Modify an Existing Reservation | Customer | Blocked | Pending |
| UAT-016 | Cancel an Existing Reservation | Customer | Blocked | Pending |
| UAT-017 | Manage Reservation No-Shows | Restaurant Manager | Blocked | Pending |
| UAT-018 | Record Cash Payment | Cashier | Not Executed | Pending |
| UAT-019 | Review Payment Information | Cashier / Restaurant Manager | Blocked | Pending |
| UAT-020 | Generate Daily Sales Report | Restaurant Manager | Blocked | Pending |
| UAT-021 | Generate Order Summary Report | Restaurant Manager | Blocked | Pending |
| UAT-022 | Generate Reservation Report | Restaurant Manager | Blocked | Pending |
| UAT-023 | Validate Staff Role Permissions | Administrator / Restaurant Staff | Blocked | Pending |
| UAT-024 | Complete End-to-End Food Ordering Journey | Customer / Restaurant Manager / Kitchen Staff | Not Executed | Pending |
| UAT-025 | Complete End-to-End Reservation Journey | Customer / Restaurant Manager | Blocked | Pending |

**Register note:** Assigned participants identify the intended business role, not a confirmed individual assignment. All actual results remain pending until execution.

---

## 5. Blocked Scenario Register

The following scenarios require business clarification, configuration or prerequisite completion before execution.

| UAT ID | Blocking Dependency | Required Action | Responsible Role |
|---|---|---|---|
| UAT-005 | Dine-in ordering workflow | Finalize whether dine-in uses advance ordering, QR-based table ordering or both | Business Stakeholder / BA |
| UAT-012 | Cancellation and refund policy | Confirm cancellation approval rules and payment treatment | Business Stakeholder |
| UAT-013 | Reservation configuration | Confirm table capacity, operating hours, time slots and allocation rules | Business Stakeholder / BA |
| UAT-015 | Reservation modification rules | Confirm exact two-hour cutoff boundary and slot allocation behavior | Business Stakeholder / BA |
| UAT-016 | Reservation cancellation rules | Confirm cutoff interpretation and table release behavior | Business Stakeholder / BA |
| UAT-017 | No-show handling | Confirm behavior at the exact 15-minute grace-period boundary | Business Stakeholder / BA |
| UAT-019 | Payment workflow | Confirm digital payment capture timing and payment status rules | Business Stakeholder |
| UAT-020 | Sales reporting definitions | Confirm taxes, discounts, refunds and eligible order statuses | Business Stakeholder / BA |
| UAT-021 | Order reporting definitions | Confirm report fields, filters and summary calculations | Business Stakeholder / BA |
| UAT-022 | Reservation reporting definitions | Confirm report fields and reservation status treatment | Business Stakeholder / BA |
| UAT-023 | Role-permission matrix | Validate access rights for each staff role | Business Stakeholder / BA |
| UAT-025 | Reservation configuration | Complete reservation configuration and validate allocation rules | Business Stakeholder / Delivery Team |

**Note:** A blocked scenario should be reconsidered for execution once its dependency has been resolved and the required functionality is available.

---

## 6. Detailed Execution Record Template

The following template should be completed whenever an individual UAT scenario is executed.

### 6.1 Execution Record

| Field | Entry |
|---|---|
| UAT Scenario ID | UAT-XXX |
| Scenario Name | To be populated |
| Executed By | To be populated |
| Execution Date | DD-MMM-YYYY |
| Environment | UAT |
| Build / Version | To be populated |
| Preconditions Verified | Yes / No |
| Execution Status | Not Executed |
| Actual Result | Pending |
| Expected Result Met | Yes / No / Partially |
| Defect ID | If applicable |
| Evidence Reference | Screenshot / File Reference |
| Business Feedback | To be populated |
| Remarks | To be populated |

### 6.2 Step-Level Execution Record

| Step No. | Test Action | Expected Outcome | Actual Outcome | Step Status |
|---|---|---|---|---|
| 1 | To be populated from UAT script | To be populated | Pending | Not Executed |
| 2 | To be populated from UAT script | To be populated | Pending | Not Executed |
| 3 | To be populated from UAT script | To be populated | Pending | Not Executed |
| 4 | To be populated from UAT script | To be populated | Pending | Not Executed |
| 5 | To be populated from UAT script | To be populated | Pending | Not Executed |

Additional rows should be added based on the number of steps in the relevant UAT scenario.

---

## 7. UAT Defect and Issue Tracking

### 7.1 Defect Recording

When an executed scenario fails, the issue should be documented with:

- UAT Scenario ID.
- Defect ID.
- Issue description.
- Expected outcome.
- Actual outcome.
- Business impact.
- Severity and priority.
- Supporting evidence.
- Assigned owner.
- Current defect status.

### 7.2 Defect Reference

The central Defect Log, DINE-TEST-008, should remain the primary register for defect management.

UAT execution records should reference the corresponding defect ID instead of creating duplicate defect records.

### 7.3 Business Feedback Classification

| Feedback Type | Description |
|---|---|
| Functional Defect | Application behavior does not meet an approved requirement |
| Business Rule Gap | A business decision or rule is missing |
| Usability Issue | Workflow or interface creates difficulty for business users |
| Enhancement Request | Additional functionality is requested |
| Configuration Issue | Required business or system configuration is incomplete |

---

## 8. UAT Progress Monitoring

### 8.1 Key Metrics

The following metrics should be updated during UAT execution.

| Metric | Calculation |
|---|---|
| Total Scenarios | Total planned UAT scenarios |
| Executed Scenarios | Passed + Failed |
| Passed Scenarios | Count of Passed scenarios |
| Failed Scenarios | Count of Failed scenarios |
| Blocked Scenarios | Count of Blocked scenarios |
| Not Executed | Count of Not Executed scenarios |
| Execution Completion % | Executed Scenarios / Total Scenarios × 100 |
| Pass Rate % | Passed / Executed Scenarios × 100 |

Retest Required scenarios should be tracked separately and should not be double-counted as newly executed scenarios.

### 8.2 Initial Progress Snapshot

| Metric | Baseline |
|---|---:|
| Total Scenarios | 25 |
| Executed | 0 |
| Passed | 0 |
| Failed | 0 |
| Blocked | 12 |
| Not Executed | 13 |
| Execution Completion | 0% |

### 8.3 Progress Review Frequency

UAT progress should be reviewed regularly during the execution period.

The review should cover:

- Scenarios completed since the previous review.
- New failures or business issues.
- Defects requiring attention.
- Scenarios blocked by unresolved dependencies.
- Retesting requirements.
- Overall readiness for acceptance.

---

## 9. UAT Completion Criteria

UAT should be considered ready for closure when:

1. All in-scope scenarios have been executed or formally dispositioned.
2. Critical and high-priority business issues have been resolved or formally accepted for a documented reason.
3. Failed scenarios have been addressed and retested where required.
4. Blocked scenarios have been resolved or formally excluded with justification.
5. Business stakeholders have reviewed outstanding issues.
6. Required evidence and execution records are available.
7. The final UAT summary has been prepared.
8. Authorized stakeholders have provided the required acceptance decision.

Completion of test execution alone does not constitute business sign-off.

---

## 10. UAT Execution History

The following table should be maintained as testing progresses.

| Review Date | Scenarios Executed | Passed | Failed | Blocked | Key Observations | Reviewed By |
|---|---:|---:|---:|---:|---|---|
| 18-Jan-2027 | 0 | 0 | 0 | 12 | Initial UAT baseline established; execution not started | Mr. Rushikesh Gaikwad (BA) |

Future review entries should be added chronologically without overwriting previous records.

---

## 11. Conclusion

This UAT Execution Log establishes a centralized method for monitoring business acceptance testing for DineEase.

It provides visibility into the status of all 25 planned UAT scenarios, identifies dependencies preventing execution and establishes a consistent structure for capturing actual outcomes and business feedback.

The document will be updated as UAT activities progress and will support the preparation of the final UAT summary and stakeholder acceptance decision.

---

**Document End**