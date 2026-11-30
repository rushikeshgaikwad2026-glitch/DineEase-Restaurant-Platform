# Power BI Dashboard Testing and Validation Report

## Document Control

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document Title | Power BI Dashboard Testing and Validation Report |
| Document ID | DINE-DA-009 |
| Version | 1.0 |
| Document Date | 08 March 2027 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Prepared For | TechBridge Solutions |
| Client | The Urban Tadka, Pune |
| BI Platform | Microsoft Power BI |
| Document Status | Proposed – Pending Testing |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to establish the testing and validation approach for the five proposed DineEase Power BI dashboards.

It defines the test scenarios, validation criteria, expected outcomes, evidence requirements and defect management process required to assess dashboard quality.

The objective is to ensure that the reporting solution provides accurate, consistent, understandable and secure business information.

## 1.2 Background

The DineEase reporting solution is intended to provide management with visibility into:

- Restaurant sales and order activity.
- Table reservations and utilization.
- Kitchen and operational performance.
- Payment activity.
- Overall business performance.

The dashboards will use the analytical data model and DAX measures defined in the earlier Data Analytics documents.

Testing must confirm that the information displayed in Power BI agrees with approved business definitions and validated source data.

## 1.3 Testing Objectives

The testing process aims to:

1. Validate KPI calculations.
2. Verify data accuracy and completeness.
3. Confirm that visuals display the correct information.
4. Validate slicers, filters and cross-filtering.
5. Verify drill-through and navigation.
6. Test data refresh behavior.
7. Validate role-based access and Row-Level Security where applicable.
8. Evaluate report performance.
9. Identify and document defects.
10. Confirm readiness for business review.

## 1.4 Scope

Testing covers all five proposed dashboard areas:

| Dashboard ID | Dashboard Name |
|---|---|
| DB-001 | Executive Performance |
| DB-002 | Sales and Order Analytics |
| DB-003 | Reservation Analytics |
| DB-004 | Kitchen and Operational Performance |
| DB-005 | Payment Analytics |

The testing scope includes:

- KPI and DAX validation.
- Data model validation.
- Data reconciliation.
- Visual validation.
- Filter and slicer testing.
- Drill-through testing.
- Navigation testing.
- Security testing.
- Refresh testing.
- Performance testing.
- Export and usability testing.

## 1.5 Out of Scope

- Testing the DineEase application itself.
- Testing the underlying payment gateway.
- Testing restaurant hardware.
- Validating actual financial statements.
- Production infrastructure penetration testing.
- Actual production deployment.
- Formal business acceptance before review evidence is available.

---

# 2. Reference Documents

| Reference Document | Purpose |
|---|---|
| 01_Business_KPI_Framework_and_Metrics_Definition.md | KPI definitions and formulas |
| 02_Data_Dictionary_and_Data_Mapping.md | Data fields and mapping |
| 03_Data_Quality_Assessment_and_Governance_Plan.md | Data quality rules |
| 04_Business_Intelligence_Dashboard_Requirements.md | Dashboard requirements |
| 05_Power_BI_Dashboard_Wireframes_and_Visual_Design_Specification.md | Visual layout |
| 06_Power_BI_Data_Model_and_DAX_Measure_Specification.md | Semantic model and DAX |
| 07_ETL_Process_and_Data_Transformation_Specification.md | Data transformation |
| 08_Power_BI_Dashboard_Development_and_Implementation_Plan.md | Development approach |

---

# 3. Testing Approach

## 3.1 Testing Levels

| Testing Level | Description | Responsible Role |
|---|---|---|
| Data Validation | Verify source and transformed data | Data Engineer / QA |
| Data Model Testing | Verify relationships and filter behavior | BI Developer / QA |
| Measure Testing | Validate DAX calculations | BI Developer / QA |
| Visual Testing | Validate charts, cards and tables | QA Analyst |
| Functional Testing | Test filters, navigation and interactions | QA Analyst |
| Security Testing | Validate permissions and RLS | System Administrator / QA |
| Performance Testing | Evaluate report responsiveness | BI Developer / QA |
| Business Validation | Confirm business interpretation and usefulness | Restaurant Owner / Manager |

## 3.2 Testing Types

### A. Data Accuracy Testing

Verify that data displayed in Power BI matches the approved analytical source.

Examples:

- Total orders.
- Total sales revenue.
- Reservation counts.
- Payment amounts.
- Food preparation times.

### B. Calculation Testing

Verify DAX measures against independently calculated expected values.

### C. Visual Testing

Verify that charts, KPI cards, tables and labels display correct information.

### D. Functional Testing

Verify slicers, filters, navigation, drill-through and visual interactions.

### E. Security Testing

Verify that users can only access the information permitted by their assigned roles.

### F. Performance Testing

Verify page loading, filtering, navigation and refresh performance against agreed targets.

### G. Usability Testing

Verify that the report is understandable and usable by its intended business audience.

---

# 4. Test Environment and Preconditions

## 4.1 Proposed Test Environments

| Environment | Purpose | Status |
|---|---|---|
| Development | Build and internally test reports | Proposed |
| Testing / UAT | Validate reports before release | Proposed |
| Production | Provide approved reports to authorized users | Proposed |

Actual environment availability depends on workspace configuration, licensing and technical setup.

## 4.2 Preconditions

The following conditions should be satisfied before formal dashboard testing begins:

1. The analytical data model is available.
2. Required fact and dimension tables are loaded.
3. Data relationships are configured.
4. DAX measures are developed.
5. Dashboard report pages are available.
6. KPI definitions are reviewed.
7. Test data is available.
8. Required user roles are configured.
9. Refresh connectivity is established.
10. Relevant business clarifications are resolved or explicitly documented as limitations.

## 4.3 Test Data Requirements

Testing should use controlled test data covering:

- Multiple dates.
- Multiple order statuses.
- Multiple ordering modes.
- Different menu categories.
- Different reservation statuses.
- Different party sizes.
- Successful and failed payment attempts.
- Cash and digital payment records.
- Refund transactions, where supported.
- Kitchen event timestamps.
- Missing and invalid data.
- Duplicate and boundary records.

Sensitive customer and payment information must not be used unnecessarily.

---

# 5. KPI Validation Strategy

## 5.1 KPI Validation Matrix

| KPI ID | KPI Name | Dashboard | Validation Method |
|---|---|---|---|
| KPI-001 | Total Orders | Executive, Sales | Compare eligible order count with source |
| KPI-002 | Online Order Percentage | Sales | Validate online orders against approved denominator |
| KPI-003 | Average Order Value | Executive, Sales | Compare approved order value calculation |
| KPI-004 | Average Order Confirmation Time | Kitchen | Compare timestamp differences |
| KPI-005 | Order Cancellation Rate | Executive, Sales | Compare cancelled and eligible order counts |
| KPI-006 | Reservation Conflict Rate | Reservations | Validate conflict records against approved rules |
| KPI-007 | Reservation No-Show Rate | Executive, Reservations | Compare eligible no-show reservations |
| KPI-008 | Reservation Utilization Rate | Reservations | Compare reserved and available table-minutes |
| KPI-009 | Average Food Preparation Time | Kitchen | Compare preparation and readiness timestamps |
| KPI-010 | On-Time Order Readiness Rate | Kitchen | Validate against approved readiness target |
| KPI-011 | Customer Satisfaction Score | Conditional | Validate feedback data and scoring method |
| KPI-012 | Customer Order Completion Rate | Sales | Compare completed orders with eligible orders |
| KPI-013 | Total Sales Revenue | Executive, Sales, Payments | Reconcile against approved revenue definition |
| KPI-014 | Payment Success Rate | Executive, Payments | Validate successful attempts against eligible attempts |
| KPI-015 | Daily Order Trend | Executive, Sales | Compare daily order aggregation with source |

## 5.2 KPI Validation Rules

Each KPI should be checked for:

- Correct source fields.
- Correct aggregation.
- Correct filter context.
- Correct date relationship.
- Correct treatment of blank values.
- Correct treatment of cancelled or rejected records.
- Correct denominator.
- Correct formatting.
- Correct behavior when no records exist.

## 5.3 Independent Calculation

For critical KPIs, expected results should be calculated independently using a controlled SQL query, spreadsheet or equivalent calculation.

The expected value should not be copied from the Power BI visual being tested.

The independently calculated result should be compared with the displayed result using an agreed tolerance.

For count-based KPIs, exact equality is generally expected when the source data and business rules are identical.

For monetary values and decimal-based calculations, any rounding tolerance must be agreed in advance.

## 5.4 Important KPI Dependencies

| KPI | Dependency |
|---|---|
| KPI-001 | Definition of eligible orders |
| KPI-002 | Definition of online order channel and denominator |
| KPI-003 | Approved order value, discounts, taxes and refunds |
| KPI-004 | Order submission and confirmation timestamps |
| KPI-005 | Definition of cancelled and eligible orders |
| KPI-006 | Approved reservation conflict rules |
| KPI-007 | Eligible reservation and no-show definitions |
| KPI-008 | Table capacity and availability calculations |
| KPI-009 | Preparation start and ready timestamps |
| KPI-010 | Approved readiness target and eligible orders |
| KPI-011 | Approved customer feedback collection method |
| KPI-012 | Definition of completed and eligible orders |
| KPI-013 | Approved financial reporting definition |
| KPI-014 | Payment attempt and successful payment definitions |
| KPI-015 | Approved order eligibility and date field |

KPIs dependent on unresolved business rules must remain pending validation.

---

# 6. Dashboard Test Scenarios

## 6.1 Executive Performance Dashboard

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| EX-TS-001 | Open Executive Dashboard | Page loads successfully |
| EX-TS-002 | Validate Total Orders card | Matches approved order count |
| EX-TS-003 | Validate Average Order Value | Matches independent calculation |
| EX-TS-004 | Validate Total Sales Revenue | Matches approved revenue calculation |
| EX-TS-005 | Validate Cancellation Rate | Matches approved cancellation calculation |
| EX-TS-006 | Validate No-Show Rate | Matches approved reservation calculation |
| EX-TS-007 | Validate Payment Success Rate | Matches approved payment calculation |
| EX-TS-008 | Review Daily Order Trend | Daily values match source aggregation |
| EX-TS-009 | Review Revenue Trend | Revenue values match approved calculation |
| EX-TS-010 | Apply Date Range Filter | All applicable visuals update correctly |

## 6.2 Sales and Order Analytics Dashboard

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| SA-TS-001 | Open Sales Dashboard | Page loads successfully |
| SA-TS-002 | Validate Total Orders | Matches eligible order count |
| SA-TS-003 | Validate Online Order Percentage | Matches approved channel calculation |
| SA-TS-004 | Validate Average Order Value | Matches independent calculation |
| SA-TS-005 | Validate Cancellation Rate | Matches approved calculation |
| SA-TS-006 | Validate Completion Rate | Matches approved calculation |
| SA-TS-007 | Apply Ordering Mode Filter | Relevant visuals update correctly |
| SA-TS-008 | Apply Menu Category Filter | Relevant category visuals update |
| SA-TS-009 | Review Top Menu Items | Ranking matches source data |
| SA-TS-010 | Drill Through to Order Details | Correct order details are displayed |

## 6.3 Reservation Analytics Dashboard

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| RA-TS-001 | Open Reservation Dashboard | Page loads successfully |
| RA-TS-002 | Validate Total Reservations | Matches source reservation count |
| RA-TS-003 | Validate Conflict Rate | Matches approved conflict records |
| RA-TS-004 | Validate No-Show Rate | Matches eligible no-show records |
| RA-TS-005 | Validate Reservation Utilization | Matches approved capacity calculation |
| RA-TS-006 | Review Reservations by Date | Daily counts match source |
| RA-TS-007 | Review Time Slot Distribution | Slot values match approved configuration |
| RA-TS-008 | Apply Reservation Status Filter | Relevant visuals update correctly |
| RA-TS-009 | Review Party Size Distribution | Counts match reservation records |
| RA-TS-010 | Drill Through to Reservation Details | Correct reservation details appear |

## 6.4 Kitchen and Operational Performance Dashboard

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| KO-TS-001 | Open Kitchen Dashboard | Page loads successfully |
| KO-TS-002 | Validate Average Confirmation Time | Matches approved timestamp calculation |
| KO-TS-003 | Validate Average Preparation Time | Matches approved timestamp calculation |
| KO-TS-004 | Validate On-Time Readiness Rate | Matches approved readiness rules |
| KO-TS-005 | Review Orders by Status | Counts match order records |
| KO-TS-006 | Review Orders by Hour | Hourly values match source |
| KO-TS-007 | Review Preparation Time Trend | Trend matches event data |
| KO-TS-008 | Review Kitchen Event Timeline | Event sequence is accurate |
| KO-TS-009 | Apply Order Status Filter | Relevant visuals update |
| KO-TS-010 | Review Operational Order Details | Correct timestamps and order references appear |

## 6.5 Payment Analytics Dashboard

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| PA-TS-001 | Open Payment Dashboard | Page loads successfully |
| PA-TS-002 | Validate Payment Success Rate | Matches approved attempt calculation |
| PA-TS-003 | Validate Successful Payment Amount | Matches eligible successful transactions |
| PA-TS-004 | Validate Refund Amount | Matches approved refund records |
| PA-TS-005 | Review Payment Method Distribution | Counts match payment records |
| PA-TS-006 | Review Payment Status Distribution | Status counts match source |
| PA-TS-007 | Review Payment Amount Trend | Daily amounts match source |
| PA-TS-008 | Apply Payment Method Filter | Relevant visuals update correctly |
| PA-TS-009 | Apply Payment Status Filter | Relevant visuals update correctly |
| PA-TS-010 | Review Transaction Details | Correct transaction details appear |

---

# 7. Functional and Integration Test Cases

| Test Case ID | Test Description | Expected Result |
|---|---|---|
| PBI-TC-001 | Open each report page | All report pages load |
| PBI-TC-002 | Navigate between pages | Navigation works correctly |
| PBI-TC-003 | Apply date slicer | Relevant visuals reflect selected dates |
| PBI-TC-004 | Clear date slicer | Default date context is restored |
| PBI-TC-005 | Apply multiple slicers | Combined filter results are correct |
| PBI-TC-006 | Select chart data point | Related visuals respond correctly |
| PBI-TC-007 | Open drill-through page | Correct detailed records are shown |
| PBI-TC-008 | Return from drill-through | User can return to previous context |
| PBI-TC-009 | View tooltip | Correct supporting information appears |
| PBI-TC-010 | Reset report filters | Report returns to the configured default state |
| PBI-TC-011 | Export permitted report data | Export follows configured permissions |
| PBI-TC-012 | Open report with no matching data | Clear no-data message appears |
| PBI-TC-013 | Review last refresh timestamp | Timestamp reflects the last successful refresh |
| PBI-TC-014 | Validate report title and labels | Correct and consistent labels appear |
| PBI-TC-015 | Test supported mobile layout | Important content remains usable |

---

# 8. Data Reconciliation and Validation

## 8.1 Reconciliation Approach

Data reconciliation should compare the Power BI semantic model with the approved source or analytical tables.

The reconciliation process should include:

1. Select a controlled reporting period.
2. Identify the relevant source records.
3. Apply approved business eligibility rules.
4. Calculate the expected result independently.
5. Retrieve the corresponding Power BI measure.
6. Compare both values.
7. Record any differences.
8. Investigate and document discrepancies.

## 8.2 Reconciliation Matrix

| Reconciliation ID | Data Element | Comparison |
|---|---|---|
| REC-001 | Order Count | Source order count vs Power BI |
| REC-002 | Order Value | Source order value vs Power BI |
| REC-003 | Revenue | Approved revenue calculation vs Power BI |
| REC-004 | Reservation Count | Source reservation count vs Power BI |
| REC-005 | No-Show Count | Eligible no-show count vs Power BI |
| REC-006 | Payment Amount | Eligible transaction amount vs Power BI |
| REC-007 | Refund Amount | Approved refund records vs Power BI |
| REC-008 | Preparation Duration | Source event timestamps vs Power BI |
| REC-009 | Daily Order Trend | Daily source aggregation vs Power BI |
| REC-010 | Menu Item Ranking | Source item quantities vs Power BI |

## 8.3 Reconciliation Result Template

| Field | Details |
|---|---|
| Reconciliation ID | REC-XXX |
| Reporting Period | To Be Entered |
| Source Value | To Be Entered |
| Power BI Value | To Be Entered |
| Difference | To Be Calculated |
| Accepted Tolerance | To Be Approved |
| Result | Pass / Fail / Blocked |
| Evidence Reference | To Be Entered |
| Remarks | To Be Entered |

## 8.4 Handling Reconciliation Differences

Any discrepancy should be investigated for:

- Incorrect relationships.
- Duplicate records.
- Missing records.
- Incorrect aggregation.
- Incorrect filter context.
- Different date relationships.
- Incorrect business rules.
- Refresh timing differences.
- Incorrect treatment of refunds or cancelled transactions.

A discrepancy should not be dismissed simply because the displayed value appears reasonable.

---

# 9. Security Testing

## 9.1 Security Objectives

Security testing should confirm that:

- Users can access only permitted reports.
- Sensitive details are restricted.
- Export permissions are configured correctly.
- RLS works where implemented.
- Users cannot bypass intended restrictions through report interactions.

## 9.2 Security Test Cases

| Test ID | Test Scenario | Expected Outcome |
|---|---|---|
| SEC-001 | Owner opens Executive Dashboard | Access follows approved owner permissions |
| SEC-002 | Manager opens operational reports | Access follows approved manager permissions |
| SEC-003 | Cashier opens Payment Dashboard | Only approved payment information is accessible |
| SEC-004 | Kitchen Staff opens Kitchen Dashboard | Access follows approved kitchen permissions |
| SEC-005 | Unauthorized user opens restricted report | Access is denied |
| SEC-006 | Test RLS with authorized user | Only permitted data is visible |
| SEC-007 | Test RLS with unauthorized user | Restricted records are not visible |
| SEC-008 | Test export permissions | Export is restricted according to policy |

Security test cases are conditional on the final approved access matrix and implemented security configuration.

---

# 10. Performance Testing

## 10.1 Proposed Performance Targets

The following targets are carried forward from the Dashboard Development and Implementation Plan.

| Performance Metric | Proposed Target |
|---|---|
| Initial Report Load | Within 5 seconds |
| Slicer Interaction | Within 3 seconds |
| Page Navigation | Within 3 seconds |
| Visual Rendering | Within 5 seconds |
| Scheduled Refresh | Within approved refresh window |

These targets must be evaluated under agreed hardware, network, data-volume and concurrency conditions.

## 10.2 Performance Test Cases

| Test ID | Scenario | Expected Result |
|---|---|---|
| PERF-001 | Load Executive Dashboard | Meets agreed page-load target |
| PERF-002 | Load Sales Dashboard | Meets agreed page-load target |
| PERF-003 | Load Reservation Dashboard | Meets agreed page-load target |
| PERF-004 | Load Kitchen Dashboard | Meets agreed page-load target |
| PERF-005 | Load Payment Dashboard | Meets agreed page-load target |
| PERF-006 | Apply date filter | Meets agreed interaction target |
| PERF-007 | Apply multiple filters | Meets agreed interaction target |
| PERF-008 | Open detailed table | Meets agreed rendering target |
| PERF-009 | Navigate between pages | Meets agreed navigation target |
| PERF-010 | Execute dataset refresh | Completes within approved refresh window |

## 10.3 Performance Evidence

The following evidence should be recorded:

- Report load time.
- Visual rendering time.
- Slicer response time.
- Drill-through response time.
- Refresh duration.
- Model size.
- Relevant Performance Analyzer observations.

---

# 11. Usability and Visual Validation

## 11.1 Visual Validation Checklist

| Validation Item | Expected Result |
|---|---|
| Report Title | Correct title displayed |
| KPI Cards | Correct value and label |
| Chart Titles | Clear and meaningful |
| Axis Labels | Correct units and descriptions |
| Currency | Consistent ₹ formatting |
| Percentages | Correct percentage formatting |
| Date Labels | Consistent date format |
| Colors | Consistent with approved theme |
| Font | Readable and consistent |
| Spacing | No unnecessary overlap |
| Navigation | Clearly identifiable |
| Tooltips | Relevant information displayed |
| Empty States | Clearly communicated |
| Refresh Timestamp | Correct last successful refresh |

## 11.2 Accessibility Checklist

- [ ] Sufficient color contrast.
- [ ] Readable text size.
- [ ] Meaningful visual titles.
- [ ] Appropriate alternative text where required.
- [ ] No reliance on color alone.
- [ ] Clear slicer labels.
- [ ] Logical reading and navigation order.
- [ ] Keyboard accessibility reviewed where supported.

---

# 12. Defect Management

## 12.1 Defect Lifecycle

```mermaid
flowchart TD
    A([Defect Identified]) --> B[Log Defect]
    B --> C[Assign Severity and Priority]
    C --> D[Technical Investigation]
    D --> E[Fix Implemented]
    E --> F[Retesting]
    F --> G{Retest Successful?}
    G -->|Yes| H[Close Defect]
    G -->|No| I[Reopen Defect]
    I --> D
```

## 12.2 Defect Severity

| Severity | Description |
|---|---|
| Critical | Major reporting failure or exposure of restricted information |
| High | Incorrect critical KPI or major report functionality failure |
| Medium | Incorrect visual, filter or limited functionality |
| Low | Minor formatting, labeling or usability issue |

## 12.3 Defect Priority

| Priority | Description |
|---|---|
| P1 | Immediate resolution required |
| P2 | High-priority resolution |
| P3 | Normal resolution priority |
| P4 | Low-priority improvement |

Severity and priority should be assigned independently.

## 12.4 Defect Log Template

| Field | Details |
|---|---|
| Defect ID | PBI-DEF-XXX |
| Test Case ID | PBI-TC-XXX |
| Dashboard | Dashboard Name |
| Defect Summary | Description |
| Steps to Reproduce | Detailed steps |
| Expected Result | Expected behavior |
| Actual Result | Observed behavior |
| Severity | Critical / High / Medium / Low |
| Priority | P1 / P2 / P3 / P4 |
| Assigned To | Responsible Person |
| Status | New / In Progress / Fixed / Retest / Closed |
| Evidence | Screenshot or supporting record |
| Resolution Notes | To Be Entered |

No defect should be marked closed without appropriate retesting evidence.

---

# 13. Test Execution and Results Register

## 13.1 Execution Status Definitions

| Status | Meaning |
|---|---|
| Not Executed | Testing has not started |
| In Progress | Testing is underway |
| Passed | Actual result meets expected result |
| Failed | Actual result does not meet expected result |
| Blocked | Testing cannot proceed due to a dependency |
| Not Applicable | Test does not apply to the approved solution scope |

## 13.2 Initial Test Baseline

The following is the initial documentation baseline.

| Metric | Baseline |
|---|---:|
| Dashboard Areas | 5 |
| Dashboard Test Scenarios | 50 |
| Functional and Integration Test Cases | 15 |
| Security Test Cases | 8 |
| Performance Test Cases | 10 |
| Total Listed Test Items | 83 |
| Passed | 0 |
| Failed | 0 |
| Not Executed | 83 |
| Blocked | 0 |

**Baseline interpretation:** The 83 listed test items are planned test coverage, not executed tests. The baseline does not represent completed dashboard testing.

The actual execution status must be updated after a test environment and report implementation are available.

## 13.3 Test Execution Register

| Test Case ID | Test Description | Status | Actual Result | Evidence |
|---|---|---|---|---|
| PBI-TC-001 | Open each report page | Not Executed | Pending | Pending |
| PBI-TC-002 | Navigate between pages | Not Executed | Pending | Pending |
| PBI-TC-003 | Apply date slicer | Not Executed | Pending | Pending |
| PBI-TC-004 | Clear date slicer | Not Executed | Pending | Pending |
| PBI-TC-005 | Apply multiple slicers | Not Executed | Pending | Pending |
| PBI-TC-006 | Select chart data point | Not Executed | Pending | Pending |
| PBI-TC-007 | Open drill-through page | Not Executed | Pending | Pending |
| PBI-TC-008 | Return from drill-through | Not Executed | Pending | Pending |
| PBI-TC-009 | View tooltip | Not Executed | Pending | Pending |
| PBI-TC-010 | Reset report filters | Not Executed | Pending | Pending |
| PBI-TC-011 | Export permitted report data | Not Executed | Pending | Pending |
| PBI-TC-012 | Open report with no matching data | Not Executed | Pending | Pending |
| PBI-TC-013 | Review refresh timestamp | Not Executed | Pending | Pending |
| PBI-TC-014 | Validate report titles and labels | Not Executed | Pending | Pending |
| PBI-TC-015 | Test supported mobile layout | Not Executed | Pending | Pending |

The dashboard-specific, security and performance test cases should also be tracked in the detailed execution register when testing begins.

## 13.4 Execution Metrics

The following formulas should be used when test execution starts.

**Execution Completion Percentage**

\[
\frac{\text{Passed + Failed}}{\text{Applicable Test Cases}}\times100
\]

**Pass Percentage**

\[
\frac{\text{Passed}}{\text{Passed + Failed}}\times100
\]

**Failure Percentage**

\[
\frac{\text{Failed}}{\text{Passed + Failed}}\times100
\]

Blocked and Not Executed cases must not be counted as successful executions.

If no tests have been executed, the pass percentage should be shown as N/A rather than 0%.

---

# 14. Entry and Exit Criteria

## 14.1 Entry Criteria

Testing may begin when:

1. Dashboard development is available for review.
2. The semantic model is configured.
3. Required DAX measures are available.
4. Test data has been prepared.
5. Source data is accessible.
6. Test users and permissions are configured.
7. Business definitions required for testing are available.
8. The test environment is operational.

## 14.2 Exit Criteria

Dashboard testing may be considered complete when:

1. All applicable planned test cases have been executed.
2. Critical and high-priority defects are resolved or formally accepted.
3. KPI calculations are validated.
4. Data reconciliation is completed.
5. Filters and navigation work as expected.
6. Security checks are completed.
7. Performance results are reviewed.
8. Test evidence is recorded.
9. Known limitations are documented.
10. Required business review is completed.

A report should not be considered approved for production solely because technical test cases have passed.

---

# 15. Risks and Mitigation

| Risk ID | Risk | Impact | Proposed Mitigation |
|---|---|---|---|
| RSK-PBI-001 | Unapproved KPI definitions | Incorrect reporting | Obtain business definition approval |
| RSK-PBI-002 | Incomplete source data | Missing or misleading visuals | Complete data quality checks |
| RSK-PBI-003 | Incorrect model relationships | Incorrect calculations | Validate cardinality and filter direction |
| RSK-PBI-004 | Incorrect DAX measures | Incorrect KPI values | Independently reconcile calculations |
| RSK-PBI-005 | Missing event timestamps | Incorrect operational metrics | Validate timestamp availability |
| RSK-PBI-006 | Unclear financial rules | Incorrect revenue reporting | Confirm revenue and refund definitions |
| RSK-PBI-007 | Inadequate access control | Unauthorized data exposure | Validate role matrix and RLS |
| RSK-PBI-008 | Large data volumes | Slow report performance | Optimize model and visuals |
| RSK-PBI-009 | Refresh failures | Outdated reporting | Monitor refresh and connectivity |
| RSK-PBI-010 | Unclear user expectations | Poor report usability | Conduct structured business review |

---

# 16. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| Business Analyst | Validate business definitions and reporting expectations |
| BI Developer | Investigate and resolve report and DAX issues |
| Data Engineer | Validate ETL and source data |
| QA Analyst | Execute test cases and record evidence |
| Restaurant Manager | Review operational information |
| Restaurant Owner | Review executive reporting |
| System Administrator | Validate workspace and security configuration |

---

# 17. Reporting and Sign-Off

## 17.1 Test Summary Template

| Metric | Actual Result |
|---|---|
| Total Applicable Test Cases | To Be Updated |
| Passed | To Be Updated |
| Failed | To Be Updated |
| Blocked | To Be Updated |
| Not Executed | To Be Updated |
| Execution Completion | To Be Calculated |
| Pass Percentage | To Be Calculated |
| Open Critical Defects | To Be Updated |
| Open High Defects | To Be Updated |

## 17.2 Business Review

The following areas should be reviewed by business stakeholders:

- Whether dashboard KPIs answer the intended business questions.
- Whether visualizations are understandable.
- Whether filters are relevant.
- Whether reporting terminology matches restaurant operations.
- Whether displayed figures support business decisions.
- Whether any additional reporting requirements are necessary.

## 17.3 Sign-Off Record

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Mr. Rushikesh Gaikwad (BA) | Prepared | 08 March 2027 |
| Restaurant Owner / Sponsor | Mr. Amit Mehta | Pending Review | — |
| Restaurant Manager | To Be Confirmed | Pending Review | — |
| BI Developer | To Be Confirmed | Pending Review | — |
| QA Representative | To Be Confirmed | Pending Review | — |

Formal sign-off should be recorded only after the applicable testing and business review activities are completed.

---

# 18. Open Clarifications

| Clarification ID | Clarification Required | Testing Impact |
|---|---|---|
| ODC-PBI-001 | What is the final definition of an eligible order? | Order KPIs |
| ODC-PBI-002 | What is the approved revenue calculation? | Revenue reconciliation |
| ODC-PBI-003 | How should taxes, discounts and refunds be treated? | Financial validation |
| ODC-PBI-004 | What is the final online order channel definition? | Online order percentage |
| ODC-PBI-005 | What is the approved reservation conflict rule? | Conflict rate |
| ODC-PBI-006 | What is the final table capacity model? | Utilization calculation |
| ODC-PBI-007 | What is the approved no-show rule? | No-show rate |
| ODC-PBI-008 | What is the expected food readiness target? | On-time readiness |
| ODC-PBI-009 | Which timestamps are available for kitchen metrics? | Preparation time |
| ODC-PBI-010 | What is the customer feedback collection method? | Satisfaction KPI |
| ODC-PBI-011 | How are payment attempts and successful transactions identified? | Payment success rate |
| ODC-PBI-012 | What are the approved user access permissions? | Security testing |
| ODC-PBI-013 | What are the final refresh requirements? | Refresh validation |
| ODC-PBI-014 | What are the agreed performance targets? | Performance testing |

---

# 19. Conclusion

This document establishes the testing and validation framework for the DineEase Power BI reporting solution.

It provides a structured method to assess data accuracy, KPI calculations, dashboard functionality, visual consistency, security and performance.

The five dashboards should undergo technical validation and business review before being considered ready for publishing.

The initial test baseline provides a reference for future execution tracking. Actual results, defects, reconciliation evidence and approvals must be recorded as testing activities are performed.

---

**Document End**