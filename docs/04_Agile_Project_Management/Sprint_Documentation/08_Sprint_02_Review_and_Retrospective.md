# Sprint 2 Review and Retrospective

## Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Document ID | DINE-AGILE-008 |
| Document Version | 1.0 |
| Document Date | 27 November 2026 |
| Sprint | Sprint 2 |
| Sprint Duration | 16 November 2026 – 27 November 2026 |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Document Status | Portfolio Review Record |

---

## 1. Purpose

This document records the Sprint 2 review and retrospective activities for the DineEase project.

The Sprint Review focuses on the functionality delivered during the sprint, progress against the Sprint Goal, and outstanding work.

The Sprint Retrospective evaluates the team's working approach, identifies challenges, and defines improvement actions for the next sprint.

The outcomes described in this document are an illustrative portfolio scenario aligned with the Sprint 2 Burndown and Tracking document.

## 2. Sprint Overview

### 2.1 Sprint Goal

Enable customers to submit online food orders and provide restaurant staff and kitchen staff with the capabilities to review, confirm, reject, prepare, and track orders.

### 2.2 Sprint Duration

| Activity | Date |
|---|---|
| Sprint Start | 16 November 2026 |
| Sprint End | 27 November 2026 |
| Sprint Duration | 2 Weeks |
| Planned Working Days | 10 |

### 2.3 Sprint Backlog Items

The following eight Product Backlog Items were selected for Sprint 2:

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

## 3. Sprint Review

### 3.1 Review Objective

The objective of the Sprint Review is to assess the increment produced during Sprint 2 and evaluate its alignment with the Sprint Goal.

The review considers:

- Customer food ordering capabilities.
- Guest checkout functionality.
- Ordering mode selection.
- Restaurant staff order management.
- Order confirmation and rejection.
- Kitchen order visibility.
- Food preparation status updates.
- Customer order tracking.

### 3.2 Sprint Progress Summary

| Metric | Planned / Actual in Scenario |
|---|---:|
| Total Planned Tasks | 47 |
| Completed Tasks | 42 |
| Outstanding Tasks | 5 |
| Completion Percentage | 89.36% |
| Sprint Goal | Partially Achieved |

### 3.3 Delivered Functionality

The following functionality is considered completed in the illustrative sprint scenario.

**1. Customer Food Ordering**

- Customers can browse available menu items.
- Customers can select food items and quantities.
- Customers can review their selected items before submitting an order.
- The ordering flow supports the planned order submission process.

**2. Guest Checkout**

- Customers can proceed without creating an account.
- Required customer details can be collected during checkout.
- Order information is associated with the submitted customer details.

**3. Restaurant Staff Order Management**

- Staff can review incoming customer orders.
- Staff can examine order details before making a decision.
- Staff can confirm or reject incoming orders.

**4. Kitchen Order Management**

- Confirmed orders can be made visible to kitchen staff.
- Kitchen staff can review the orders assigned for preparation.
- Food preparation status can be updated through the kitchen workflow.

**5. Customer Order Tracking**

- Customers can view the status of their submitted orders.
- The defined order lifecycle supports status progression.
- Order status information can be used to communicate progress to customers.

### 3.4 Acceptance Criteria Review

The following table summarizes the illustrative review outcome against the relevant backlog acceptance criteria.

| Backlog Item | Acceptance Criteria Reference | Review Outcome |
|---|---|---|
| PB-003 – Place Food Order | AC-003.1 to AC-003.5 | Completed in scenario |
| PB-004 – Guest Checkout | AC-004.1 to AC-004.3 | Completed in scenario |
| PB-005 – Select Ordering Mode | AC-005.1 to AC-005.3 | Partially completed; dine-in clarification pending |
| PB-012 – Review Incoming Orders | AC-012.1 to AC-012.3 | Completed in scenario |
| PB-013 – Confirm or Reject Orders | AC-013.1 to AC-013.4 | Completed in scenario |
| PB-006 – Track Order Status | AC-006.1 to AC-006.3 | Core functionality completed; remaining validation pending |
| PB-017 – View Confirmed Kitchen Orders | AC-017.1 to AC-017.3 | Completed in scenario |
| PB-018 – Update Food Preparation Status | AC-018.1 to AC-018.3 | Partially completed; integration validation pending |

*These outcomes are proposed review results for the portfolio scenario. Formal acceptance requires demonstration and verification against the approved acceptance criteria.*

### 3.5 Sprint Review Findings

The review identified the following findings:

1. The customer ordering journey has progressed substantially.
2. Guest checkout reduces the need for customers to create accounts before ordering.
3. Restaurant staff have a defined workflow for reviewing and deciding on incoming orders.
4. Kitchen staff have a dedicated order visibility and preparation workflow.
5. Customer order tracking supports greater transparency after order submission.
6. The dine-in ordering method remains an unresolved business clarification.
7. Additional integration and regression testing is required for the outstanding tasks.

### 3.6 Sprint Review Outcome

| Evaluation Area | Outcome |
|---|---|
| Customer Order Placement | Completed in scenario |
| Guest Checkout | Completed in scenario |
| Ordering Mode Selection | Partially Completed |
| Staff Order Management | Completed in scenario |
| Kitchen Order Visibility | Completed in scenario |
| Food Preparation Status | Partially Completed |
| Customer Order Tracking | Core functionality completed |
| Overall Sprint Goal | Partially Achieved |

The sprint produced substantial progress toward the online ordering and kitchen operations objectives. However, the remaining business clarification and dependent validation activities prevented the full Sprint Goal from being achieved.

## 4. Outstanding Work

### 4.1 Carry-Forward Items

Five tasks remain outstanding based on the Sprint 2 Burndown and Tracking document.

| Carry-Forward ID | Related Backlog Item | Pending Activity | Follow-up |
|---|---|---|---|
| CF-02-01 | PB-005 | Finalize dine-in ordering workflow | Obtain business clarification |
| CF-02-02 | PB-005 | Complete dine-in ordering-mode validation | Validate after workflow confirmation |
| CF-02-03 | PB-018 | Complete remaining preparation-status integration validation | Complete integration testing |
| CF-02-04 | PB-006 | Complete remaining end-to-end order tracking validation | Perform end-to-end testing |
| CF-02-05 | PB-003 | Complete final integrated order-flow regression testing | Perform regression testing |

### 4.2 Business Clarification Required

The main unresolved question concerns how customers should place dine-in orders.

Two possible approaches require consideration:

**Option A – Advance Dine-in Ordering**

Customers select dine-in while placing an order online before arriving at the restaurant.

**Option B – QR-Based Table Ordering**

Customers scan a QR code at their table and place their order from the restaurant.

The final approach must be clarified before the related workflow and acceptance criteria can be finalized.

The takeaway ordering workflow can continue independently.

### 4.3 Carry-Forward Management

The outstanding tasks should be reviewed during backlog refinement.

The team should:

- Reassess the priority of each outstanding task.
- Confirm dependencies and required business inputs.
- Update acceptance criteria where clarification changes the workflow.
- Re-estimate work if required by the delivery team.
- Include approved unfinished work in a future sprint backlog.

Unfinished tasks should not automatically be treated as completed or accepted simply because the sprint has ended.

## 5. Sprint Retrospective

### 5.1 Retrospective Objective

The Sprint Retrospective focuses on improving the team's processes and collaboration.

It identifies effective practices, challenges encountered during the sprint, and practical improvements for upcoming sprints.

### 5.2 What Went Well?

| No. | Observation | Positive Impact |
|---|---|---|
| 1 | Customer ordering activities were organized into manageable tasks | Improved development clarity |
| 2 | Guest checkout requirements were defined before implementation | Reduced ambiguity in the customer journey |
| 3 | Staff order review and confirmation workflows were addressed | Improved operational workflow design |
| 4 | Kitchen order visibility was included in sprint scope | Improved coordination between staff and kitchen |
| 5 | Daily progress tracking helped identify outstanding work | Improved sprint visibility |

### 5.3 What Could Be Improved?

| No. | Challenge | Improvement Opportunity |
|---|---|---|
| 1 | Dine-in ordering method remained unresolved | Clarify business decisions before finalizing dependent requirements |
| 2 | Some integration dependencies became clearer during testing | Identify integration dependencies earlier |
| 3 | Remaining validation activities accumulated toward sprint end | Distribute testing throughout the sprint |
| 4 | Ordering-mode requirements affected multiple backlog items | Strengthen cross-story dependency mapping |
| 5 | Some tasks remained incomplete at sprint closure | Review task readiness and completion criteria during daily tracking |

### 5.4 Lessons Learned

The following lessons were identified:

1. Business clarification should happen as early as possible when a requirement affects multiple features.
2. User stories should have clear and testable acceptance criteria before development begins.
3. Dependencies between customer-facing and staff-facing workflows should be identified during sprint planning.
4. Integration testing should be performed incrementally rather than postponed until the end of the sprint.
5. The team should distinguish between completed development tasks and fully validated backlog items.
6. Unfinished work should be reviewed and re-prioritized rather than automatically transferred without assessment.

## 6. Retrospective Action Items

The following improvement actions are proposed for the next sprint.

| Action ID | Improvement Action | Responsible Role | Target |
|---|---|---|---|
| RA-02-01 | Obtain clarification on the dine-in ordering method | Business Analyst / Restaurant Owner | Before dependent workflow finalization |
| RA-02-02 | Review and refine outstanding Sprint 2 tasks | Product Owner / Business Analyst | Next backlog refinement |
| RA-02-03 | Identify cross-module dependencies during backlog refinement | Business Analyst / Development Team | Sprint 3 planning |
| RA-02-04 | Introduce earlier integration testing checkpoints | Development Team / QA Team | Sprint 3 |
| RA-02-05 | Review acceptance criteria before sprint commitment | Product Owner / Business Analyst / QA Team | Sprint 3 planning |
| RA-02-06 | Monitor carry-forward tasks during sprint planning | Scrum Master / Development Team | Sprint 3 planning |

## 7. Impact on Sprint 3 Planning

Sprint 3 is planned to focus on Table Reservation Management.

The proposed sprint duration is 30 November 2026 to 11 December 2026.

### 7.1 Planned Focus Areas

- Customer table reservation creation.
- Reservation modification and cancellation.
- Reservation availability.
- Staff reservation management.
- Reservation confirmation.
- No-show management.

### 7.2 Dependencies to Review

Before Sprint 3 planning, the team should review:

1. Outstanding Sprint 2 tasks and their priority.
2. Dine-in ordering clarification and whether it affects any reservation-related workflows.
3. Table capacities and seating arrangements.
4. Restaurant operating hours and reservation time slots.
5. Reservation notification channels.
6. Table allocation and availability rules.

### 7.3 Recommended Planning Considerations

- Keep reservation-related work aligned with the defined business rules.
- Avoid finalizing table allocation logic until table capacities and seating rules are clarified.
- Ensure reservation acceptance criteria are measurable and testable.
- Review integration dependencies with customer and staff workflows.
- Confirm that carry-forward work does not compromise the next Sprint Goal.

## 8. Overall Sprint 2 Assessment

| Assessment Area | Result |
|---|---|
| Sprint Goal Achievement | Partially Achieved |
| Planned Tasks | 47 |
| Completed Tasks | 42 |
| Outstanding Tasks | 5 |
| Completion Rate | 89.36% |
| Major Challenge | Unresolved dine-in ordering method |
| Improvement Focus | Early clarification and incremental integration testing |
| Next Sprint | Sprint 3 – Table Reservation Management |

## 9. Conclusion

Sprint 2 made substantial progress toward implementing the DineEase online ordering and kitchen operations capabilities.

The illustrative sprint outcome records 42 completed tasks out of 47 planned tasks, representing an 89.36% completion rate.

The sprint established the core customer ordering, guest checkout, restaurant order management, kitchen visibility, and order tracking workflows.

The remaining work is associated with the unresolved dine-in ordering method and dependent integration and validation activities.

The retrospective highlighted the importance of early business clarification, dependency management, clear acceptance criteria, and continuous testing.

The identified improvement actions will help strengthen the planning and execution approach for Sprint 3, which will focus on Table Reservation Management.

---

**Document Prepared By:** Mr. Rushikesh Gaikwad (BA)  
**Project:** DineEase – Restaurant Online Ordering & Table Reservation System  
**Document ID:** DINE-AGILE-008