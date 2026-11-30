# DINEEASE – REQUIREMENTS TRACEABILITY MATRIX (RTM)

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | Requirements Traceability Matrix |
| Document ID | DINE-TEST-005 |
| Version | 1.0 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Date | 06 January 2027 |
| Document Status | Draft for Review |
| Project Organization | TechBridge Solutions |
| Client Organization | The Urban Tadka |

---

## 1. Introduction

### 1.1 Purpose

The Requirements Traceability Matrix (RTM) establishes relationships between business requirements, functional requirements, use cases, user stories, product backlog items, acceptance criteria, test scenarios, and detailed test cases for the DineEase project.

The primary purpose of this document is to ensure that identified business needs are represented in the proposed solution and have corresponding testing coverage.

### 1.2 Objectives

- Establish traceability between business requirements and solution functionality.
- Link user stories and product backlog items to corresponding test scenarios.
- Identify whether detailed test cases have been prepared for key functional areas.
- Identify requirements that have incomplete or pending test coverage.
- Support impact analysis when requirements change.
- Reduce the risk of missing important functionality during testing.
- Provide a structured reference for requirement validation and test execution.

### 1.3 Scope

This RTM covers the following DineEase functional areas:

1. Customer menu experience
2. Online food ordering
3. Guest checkout
4. Ordering mode selection
5. Restaurant order management
6. Order tracking
7. Order cancellation
8. Table reservations
9. Reservation modification and cancellation
10. Reservation no-show management
11. Kitchen operations
12. Payment management
13. User and access management
14. Business reporting
15. End-to-end integration

---

## 2. Traceability Structure

The following traceability sequence is used:

Business Requirement → Functional Requirement → Use Case → User Story → Acceptance Criteria → Product Backlog Item → Test Scenario → Test Case

Each relationship should be supported by the corresponding requirement or testing document.

### 2.1 Reference Documents

| Reference | Document |
|---|---|
| DOC-01 | Business Requirements Document |
| DOC-02 | Functional Requirements Specification |
| DOC-03 | Use Case Document |
| DOC-04 | User Stories and Acceptance Criteria |
| DOC-05 | Product Backlog |
| DOC-06 | Test Scenarios |
| DOC-07 | Detailed Test Cases |

### 2.2 Traceability Status Definitions

| Status | Description |
|---|---|
| Mapped | Relationship is established using available project identifiers. |
| Partially Mapped | Some related requirement or testing references are available, but the full relationship needs verification. |
| Pending Verification | Exact source-document identifier or relationship needs to be checked. |
| Blocked | Further business clarification or an external dependency is required. |
| Not Applicable | The relationship does not apply to the particular requirement. |

---

## 3. Requirements Traceability Matrix

The following matrix establishes module-level traceability using the existing Product Backlog, User Story, Test Scenario, and Test Case references.

**Important:** BRD, FRS, Use Case and Acceptance Criteria identifiers must be cross-checked against their original documents before this matrix is treated as a fully baselined, identifier-level RTM. No unverified source IDs are introduced here.

### 3.1 Core Functional Traceability

| Module | Product Backlog ID | User Story ID | Test Scenario Reference | Test Case Reference | Traceability Status |
|---|---|---|---|---|---|
| Customer Menu Experience | PB-001, PB-002 | US-001, US-002 | TS-001 to TS-008 | TC-001 to TC-004 | Mapped |
| Online Food Ordering | PB-003 | US-003 | TS-009 to TS-019 | TC-005 to TC-009 | Mapped |
| Guest Checkout | PB-004 | US-004 | TS-020 to TS-026 | TC-010 to TC-012 | Mapped |
| Ordering Mode Selection | PB-005 | US-005 | TS-027 to TS-031 | TC-013 to TC-014 | Partially Mapped |
| Restaurant Order Management | PB-012, PB-013 | US-012, US-013 | TS-032 to TS-039 | TC-015 to TC-018 | Mapped |
| Order Tracking | PB-006 | US-006 | TS-040 to TS-047 | TC-019 to TC-021 | Mapped |
| Order Cancellation | PB-007 | US-007 | TS-048 to TS-055 | TC-022 to TC-024 | Partially Mapped |
| Create Table Reservation | PB-008 | US-008 | TS-056 to TS-068 | TC-025 to TC-028 | Partially Mapped |
| Modify Reservation | PB-009 | US-009 | TS-069 to TS-077 | TC-029 to TC-032 | Partially Mapped |
| Cancel Reservation | PB-010 | US-010 | TS-069 to TS-077 | TC-029 to TC-032 | Partially Mapped |
| Reservation Confirmation | PB-011 | US-011 | TS-056 to TS-068 | TC-025 to TC-028 | Partially Mapped |
| Review Table Reservations | PB-015 | US-015 | TS-056 to TS-068 | TC-025 to TC-028 | Partially Mapped |
| Manage Reservation No-Shows | PB-016 | US-016 | TS-078 to TS-084 | TC-033 to TC-034 | Partially Mapped |
| Kitchen Operations | PB-017, PB-018 | US-017, US-018 | TS-085 to TS-092 | TC-035 to TC-036 | Mapped |
| Payment Management | PB-019, PB-020 | US-019, US-020 | TS-093 to TS-100 | TC-037 to TC-040 | Partially Mapped |
| User and Access Management | PB-021 | US-021 | TS-101 to TS-109 | TC-041 to TC-043 | Mapped |
| Daily Sales Reporting | PB-022 | US-022 | TS-110 to TS-119 | TC-044 to TC-047 | Partially Mapped |
| Order Summary Reporting | PB-023 | US-023 | TS-110 to TS-119 | TC-044 to TC-047 | Partially Mapped |
| Reservation Reporting | PB-024 | US-024 | TS-110 to TS-119 | TC-044 to TC-047 | Partially Mapped |

### 3.2 End-to-End Integration Traceability

| Integration Area | Related Requirements | Test Scenario Reference | Test Case Reference | Status |
|---|---|---|---|---|
| Customer ordering to restaurant order management | US-003, US-004, US-012, US-013 | TS-120 to TS-129 | TC-048 to TC-050 | Partially Mapped |
| Restaurant order management to kitchen | US-012, US-013, US-017, US-018 | TS-120 to TS-129 | TC-048 to TC-050 | Partially Mapped |
| Reservation creation and staff management | US-008, US-011, US-015 | TS-120 to TS-129 | TC-048 to TC-050 | Partially Mapped |
| Payment and order information consistency | US-019, US-020 | TS-120 to TS-129 | TC-048 to TC-050 | Blocked |
| Reporting data consistency | US-022, US-023, US-024 | TS-120 to TS-129 | TC-048 to TC-050 | Partially Mapped |

---

## 4. Acceptance Criteria Traceability

Acceptance criteria are maintained within the User Stories and Acceptance Criteria document.

The following references are explicitly available for selected user stories:

| User Story | Product Backlog Item | Acceptance Criteria Reference |
|---|---|---|
| US-003 – Place Food Order | PB-003 | AC-003.1 to AC-003.5 |
| US-004 – Guest Checkout | PB-004 | AC-004.1 to AC-004.3 |
| US-005 – Select Ordering Mode | PB-005 | AC-005.1 to AC-005.3 |
| US-006 – Track Order Status | PB-006 | AC-006.1 to AC-006.3 |

For the remaining user stories, the acceptance criteria references should be verified against the original user-story document before individual AC identifiers are entered into the final traceability baseline.

### 4.1 Acceptance Criteria Validation Approach

Each acceptance criterion should be checked against the following:

- Is the expected business behavior clearly defined?
- Is the acceptance criterion measurable and testable?
- Is at least one relevant test scenario linked?
- Is a detailed test case available where detailed testing is required?
- Are negative and boundary conditions considered?
- Are unresolved business rules identified?

---

## 5. Traceability Coverage Assessment

### 5.1 Existing Documentation Coverage

| Documentation Area | Current Coverage |
|---|---|
| Product Backlog | PB-001 to PB-024 |
| User Stories | US-001 to US-024 |
| Test Scenarios | TS-001 to TS-129 |
| Detailed Test Cases | TC-001 to TC-050 |
| Business Requirements | Document available; exact BR identifiers pending cross-check |
| Functional Requirements | Document available; exact FR identifiers pending cross-check |
| Use Cases | Document available; exact UC identifiers pending cross-check |
| Acceptance Criteria | Document available; full AC identifier mapping pending cross-check |

### 5.2 Coverage Observations

1. All 24 product backlog items have corresponding user-story references in the established backlog structure.
2. The test scenario document contains 129 scenarios across 15 functional and integration areas.
3. The detailed test case document contains 50 test cases covering the principal functional modules.
4. Not every high-level test scenario currently has an individual detailed test case.
5. Some business rules remain unresolved and affect final test validation.
6. The BRD, FRS and Use Case identifiers need a final source-level cross-check before complete forward and backward traceability can be confirmed.

### 5.3 Test Design Coverage

| Metric | Current Position |
|---|---:|
| Product Backlog Items | 24 |
| User Stories | 24 |
| Test Scenarios | 129 |
| Detailed Test Cases | 50 |
| Test Case Execution Completed | Not yet started |
| Requirements Fully Baselined | Pending source-level verification |

The 50 detailed test cases represent the current detailed test design inventory. They should not be interpreted as evidence that all 129 test scenarios have complete detailed test coverage.

---

## 6. Requirements and Testing Gaps

The following gaps require attention before final requirements traceability and test execution can be confirmed.

| Gap ID | Area | Identified Gap | Impact | Required Action |
|---|---|---|---|---|
| GAP-001 | Source Requirements | Exact BRD identifiers need cross-checking | Incomplete business-level traceability | Verify BR identifiers against the BRD |
| GAP-002 | Functional Requirements | Exact FRS identifiers need cross-checking | Incomplete functional traceability | Verify FR identifiers against the FRS |
| GAP-003 | Use Cases | Exact use-case IDs need cross-checking | Incomplete use-case mapping | Verify UC identifiers against the use-case document |
| GAP-004 | Acceptance Criteria | Full AC identifier mapping is pending | Incomplete acceptance-level traceability | Verify AC references for all user stories |
| GAP-005 | Ordering Mode | Dine-in ordering method remains unresolved | Dine-in test coverage cannot be finalized | Confirm advance ordering, QR ordering or both |
| GAP-006 | Reservation | Table capacity and seating rules remain pending | Availability validation may be affected | Confirm table configuration and allocation rules |
| GAP-007 | Reservation | Operating hours and reservation slots remain pending | Reservation eligibility cannot be fully validated | Confirm operating hours and booking intervals |
| GAP-008 | Reservation | Notification channels remain pending | Confirmation and reminder validation is affected | Confirm supported notification channels |
| GAP-009 | Reservation | Exact two-hour modification/cancellation boundary needs clarification | Boundary test result cannot be finalized | Confirm inclusive or exclusive cutoff behavior |
| GAP-010 | No-Show | Exact 15-minute grace-period boundary needs confirmation | Boundary test result cannot be finalized | Confirm behavior at exactly 15 minutes |
| GAP-011 | Payment | Digital payment capture timing remains pending | Payment workflow validation is affected | Confirm payment capture point |
| GAP-012 | Payment | Refund and cancellation payment rules remain pending | Cancellation and refund testing is affected | Confirm refund eligibility and processing rules |
| GAP-013 | Reporting | Report fields and calculation rules remain pending | Report output cannot be fully validated | Confirm report definitions and calculations |
| GAP-014 | Access Management | Detailed role-permission matrix requires validation | Access-control coverage may be incomplete | Confirm permissions for each staff role |

---

## 7. Change Impact Analysis

The RTM will be used to assess the impact of future requirement changes.

When a requirement changes, the Business Analyst should:

1. Identify the affected business requirement.
2. Locate the associated functional requirement.
3. Identify impacted use cases and user stories.
4. Review related acceptance criteria.
5. Identify affected product backlog items.
6. Locate corresponding test scenarios.
7. Review detailed test cases requiring modification or addition.
8. Communicate the impact to relevant project stakeholders.
9. Update the RTM and associated documents.
10. Maintain document version history.

### 7.1 Example Change Impact

**Example:** The business decides to introduce QR-code ordering for dine-in customers.

Potential impact:

| Document / Area | Expected Impact |
|---|---|
| Business Requirements | Dine-in ordering requirement may need clarification |
| Functional Requirements | QR scanning, table identification and order submission requirements |
| Use Cases | New or revised dine-in ordering use case |
| User Stories | US-005 may require revision |
| Acceptance Criteria | Additional QR ordering conditions |
| Product Backlog | PB-005 refinement and prioritization |
| Test Scenarios | TS-027 to TS-031 review and additional scenarios if required |
| Test Cases | TC-013 and TC-014 review and additional detailed cases |

This example illustrates the purpose of traceability and does not represent an approved change.

---

## 8. RTM Maintenance and Ownership

| Responsibility | Owner |
|---|---|
| Maintain requirements traceability | Business Analyst |
| Review business requirement changes | Business Owner / Sponsor |
| Review functional requirement changes | Business Analyst and Development Team |
| Validate test scenario mapping | QA Team |
| Maintain detailed test case references | QA Team |
| Review unresolved business clarifications | Business Analyst and relevant stakeholders |
| Update document versions | Business Analyst |

The RTM should be reviewed whenever a requirement, user story, acceptance criterion, test scenario or detailed test case is added, changed or removed.

---

## 9. Entry and Exit Criteria

### 9.1 RTM Review Entry Criteria

- Business Requirements Document is available.
- Functional Requirements Specification is available.
- Use Case Document is available.
- User Stories and Acceptance Criteria document is available.
- Product Backlog is available.
- Test Scenarios and Detailed Test Cases are available.

### 9.2 RTM Review Exit Criteria

- Business and functional requirement identifiers are verified.
- Use-case references are mapped.
- User-story and acceptance-criteria relationships are verified.
- Relevant test scenarios are linked.
- Detailed test case references are recorded.
- Uncovered requirements are identified.
- Open business clarifications are documented.
- Traceability gaps are communicated for resolution.

---

## 10. Conclusion

The Requirements Traceability Matrix provides a structured view of the relationship between DineEase business needs, planned system functionality and testing documentation.

The current matrix establishes module-level traceability using the existing product backlog, user stories, test scenarios and detailed test cases.

Final identifier-level traceability remains subject to verification of the original BRD, FRS, Use Case and Acceptance Criteria references.

Maintaining this matrix throughout requirement refinement, testing and release preparation will help ensure that business expectations remain connected to the solution and its validation activities.

---

**Document End**