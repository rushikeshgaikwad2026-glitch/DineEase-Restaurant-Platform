# DineEase – Stakeholder Interview Questionnaire

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client | The Urban Tadka |
| Consulting Organization | TechBridge Solutions |
| Document Type | Stakeholder Interview Questionnaire |
| Prepared By | Mr. Rushikesh Gaikwad (BA) |
| Version | 1.0 |
| Document Date | 19 September 2026 |
| Status | Prepared for Stakeholder Elicitation |

## 2. Purpose

The purpose of this questionnaire is to gather detailed information from different stakeholders involved in restaurant operations.

The questionnaire will help identify stakeholder expectations, operational workflows, business rules, functional requirements, exceptions, and potential improvements.

## 3. Stakeholders Covered

| Stakeholder ID | Stakeholder | Interview Objective |
|---|---|---|
| ST-01 | Amit Mehta – Restaurant Owner | Understand business objectives and overall expectations. |
| ST-02 | Restaurant Manager | Understand daily operations and reservation management. |
| ST-03 | Cashier | Understand order processing and payment activities. |
| ST-04 | Kitchen Staff | Understand kitchen workflows and order preparation. |
| ST-05 | Customers | Understand customer ordering and reservation expectations. |

## 4. Interview Guidelines

1. Begin by understanding the stakeholder's current responsibilities.
2. Ask open-ended questions to encourage detailed responses.
3. Understand the current process before discussing the proposed solution.
4. Identify problems, delays, dependencies, and exceptions.
5. Record business rules separately from suggestions.
6. Confirm unclear information with the stakeholder.
7. Assign follow-up actions wherever additional clarification is required.

## 5. Restaurant Owner – Business-Level Questions

**Stakeholder:** Amit Mehta

**Objective:** Understand business goals, priorities, and expected outcomes.

| Question ID | Interview Question | Expected Information |
|---|---|---|
| OWN-01 | What are the most important business goals for the next 12 months? | Business priorities and growth objectives. |
| OWN-02 | Which operational problems should the system address first? | Business pain points and priorities. |
| OWN-03 | How would you measure the success of DineEase? | Measurable success criteria and KPIs. |
| OWN-04 | Which activities should employees be able to manage through the platform? | Staff functionality expectations. |
| OWN-05 | Should the system support multiple restaurant outlets in the future? | Scalability expectations. |
| OWN-06 | What reports would help you monitor restaurant performance? | Management reporting requirements. |
| OWN-07 | Which system features are essential for the first release? | Initial release priorities. |

## 6. Restaurant Manager – Operational Questions

**Stakeholder:** Restaurant Manager

**Objective:** Understand daily restaurant operations, reservation handling, and staff coordination.

| Question ID | Interview Question | Expected Information |
|---|---|---|
| MGR-01 | How are daily restaurant operations currently coordinated? | Existing operational workflow. |
| MGR-02 | How do you currently record and manage table reservations? | AS-IS reservation process. |
| MGR-03 | How do you identify available tables? | Table availability management. |
| MGR-04 | How are reservation conflicts handled? | Existing conflict-resolution process. |
| MGR-05 | What happens when a customer does not arrive for a reservation? | No-show management process. |
| MGR-06 | How are reservation changes and cancellations handled? | Reservation modification workflow. |
| MGR-07 | Who should have permission to create, modify, or cancel reservations? | Role-based access requirements. |
| MGR-08 | How are unavailable menu items communicated to staff? | Menu availability workflow. |
| MGR-09 | What information should appear on the manager dashboard? | Management dashboard requirements. |
| MGR-10 | What daily reports would help manage operations? | Operational reporting requirements. |

## 7. Cashier – Order and Payment Questions

**Stakeholder:** Cashier

**Objective:** Understand order processing, billing, payment handling, and cancellation workflows.

| Question ID | Interview Question | Expected Information |
|---|---|---|
| CSH-01 | How are takeaway and dine-in orders currently received? | Existing order intake process. |
| CSH-02 | What information is required when accepting an order? | Order data requirements. |
| CSH-03 | How do you verify incoming online orders? | Order confirmation workflow. |
| CSH-04 | How are payments currently collected? | Existing payment process. |
| CSH-05 | Which payment methods should the system support? | Payment requirements. |
| CSH-06 | How should cash payments be recorded? | Cash transaction workflow. |
| CSH-07 | What happens when an online payment fails? | Payment exception handling. |
| CSH-08 | How should cancelled orders be handled after payment? | Cancellation and refund workflow. |
| CSH-09 | Should cashiers be able to modify orders after confirmation? | Order modification permissions. |
| CSH-10 | What information should appear on the cashier dashboard? | Cashier interface requirements. |

## 8. Kitchen Staff – Food Preparation Questions

**Stakeholder:** Kitchen Staff

**Objective:** Understand kitchen order handling, preparation workflow, and communication requirements.

| Question ID | Interview Question | Expected Information |
|---|---|---|
| KIT-01 | How do kitchen staff currently receive food orders? | Existing kitchen workflow. |
| KIT-02 | What information is needed to prepare an order? | Kitchen order information. |
| KIT-03 | How should new confirmed orders be displayed? | Kitchen dashboard requirements. |
| KIT-04 | How should kitchen staff update order preparation status? | Order status management. |
| KIT-05 | How should priority orders be identified? | Order prioritization rules. |
| KIT-06 | How should unavailable ingredients or food items be communicated? | Stock and availability handling. |
| KIT-07 | Can kitchen staff reject an order after receiving it? | Exception and authorization rules. |
| KIT-08 | How should completed orders be communicated to the cashier? | Kitchen-to-cashier coordination. |
| KIT-09 | What information should be visible to kitchen staff? | Role-specific interface requirements. |

## 9. Customers – Experience and Usability Questions

**Stakeholder:** Restaurant Customers

**Objective:** Understand customer expectations while browsing menus, placing orders, and reserving tables.

| Question ID | Interview Question | Expected Information |
|---|---|---|
| CUS-01 | How do you currently place orders with the restaurant? | Existing customer ordering behaviour. |
| CUS-02 | What information do you expect to see while browsing the menu? | Menu display requirements. |
| CUS-03 | Would you prefer guest checkout or mandatory account registration? | Checkout preferences. |
| CUS-04 | What food customization options would you expect? | Customization requirements. |
| CUS-05 | How would you prefer to receive order updates? | Notification preferences. |
| CUS-06 | What information should be available before making a table reservation? | Reservation information requirements. |
| CUS-07 | Would you prefer selecting a table or receiving an available-table suggestion? | Table selection preferences. |
| CUS-08 | How easy should it be to modify or cancel a reservation? | Reservation self-service expectations. |
| CUS-09 | Which payment methods would you prefer? | Customer payment preferences. |
| CUS-10 | What problems have you experienced while ordering or reserving tables? | Customer pain points. |

## 10. Cross-Functional Questions

These questions will help identify dependencies between different restaurant roles.

| Question ID | Interview Question | Stakeholders |
|---|---|---|
| XF-01 | How should a confirmed order move from cashier to kitchen? | Cashier, Kitchen Staff |
| XF-02 | Who should be able to change an order status? | Manager, Cashier, Kitchen Staff |
| XF-03 | How should unavailable food items be communicated across the restaurant? | Manager, Cashier, Kitchen Staff |
| XF-04 | How should reservation information be shared with employees? | Manager, Cashier |
| XF-05 | What should happen when the restaurant cannot fulfil an accepted order? | Manager, Cashier, Kitchen Staff |
| XF-06 | How should customer complaints or special requests be handled? | Manager, Cashier |

## 11. Expected Deliverables from Interviews

The information gathered using this questionnaire will support the preparation of:

1. Stakeholder interview notes.
2. AS-IS business process documentation.
3. TO-BE business process documentation.
4. Functional and non-functional requirements.
5. Business rules and exception scenarios.
6. Requirement prioritization.
7. Business Requirements Document (BRD).
8. Requirement Traceability Matrix (RTM).

## 12. Follow-Up and Validation

All responses should be documented and reviewed for completeness.

Unclear responses must be converted into follow-up questions. Conflicting stakeholder expectations must be discussed with the relevant stakeholders before requirements are finalized.

Customer preferences should be validated through an appropriate feedback or survey exercise before being treated as confirmed business requirements.

**End of Document**