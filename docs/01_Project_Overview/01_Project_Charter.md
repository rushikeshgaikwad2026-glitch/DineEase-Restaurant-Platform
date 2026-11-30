# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Rushikesh Gaikwad (BA)# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 12 September 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**# DineEase – Project Charter

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | DineEase – Restaurant Online Ordering & Table Reservation System |
| Client Organization | The Urban Tadka |
| Client Representative | Mr. Amit Mehta – Restaurant Owner |
| Consulting Organization | TechBridge Solutions |
| Project Type | Web-Based Restaurant Management Solution |
| Document Type | Project Charter |
| Prepared By | Business Analyst – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document** – TechBridge Solutions |
| Version | 1.0 |
| Date | 27 November 2026 |
| Project Status | Initiation |
| Project Nature | Simulated BA Portfolio Project |

> **Portfolio Disclaimer:** TechBridge Solutions, The Urban Tadka, and the client interactions described in this portfolio project are fictional. This project simulates a realistic software consulting engagement for demonstrating Business Analysis skills. It is not a record of actual employment or client delivery.

---

## 2. Project Background

The Urban Tadka is a single-outlet restaurant located in Pune, Maharashtra, offering Indian, Chinese, and Continental cuisine.

The restaurant currently manages its operations through a combination of manual and semi-digital processes. Customers place orders through in-person visits and phone calls, while table reservations are recorded manually in notebooks and Excel spreadsheets. The restaurant also receives customer enquiries and booking requests through phone calls and WhatsApp.

As the restaurant aims to improve its customer experience and operational efficiency, its owner, Mr. Amit Mehta, has approached TechBridge Solutions to explore a centralized digital solution.

The proposed solution, named **DineEase**, will provide customers with an online platform to browse the menu, place food orders, and reserve restaurant tables. Restaurant employees will use an internal management interface to process orders, manage reservations, update menu availability, and monitor daily operations.

---

## 3. Business Problem Statement

The restaurant's existing operational approach creates several business challenges:

1. **Manual reservation management:** Table bookings are maintained through notebooks and Excel spreadsheets, increasing the possibility of duplicate or conflicting reservations.
2. **Missed customer enquiries:** Phone-based ordering and reservation requests can be missed during busy operating hours.
3. **Limited order visibility:** Staff members have limited centralized visibility into the status of takeaway and dine-in-related orders.
4. **Manual coordination:** Employees must coordinate order confirmation, preparation, and pickup through existing communication methods.
5. **Menu availability challenges:** Customers may request items that are no longer available, requiring additional communication and manual intervention.
6. **Limited reporting:** Management does not have a centralized system for reviewing order summaries, daily sales, and reservation activity.

These challenges can affect employee productivity, customer satisfaction, and the restaurant's ability to manage increasing order volumes.

---

## 4. Project Purpose

The purpose of DineEase is to design and develop a centralized digital platform that simplifies restaurant ordering and table reservation operations.

The solution aims to:

- Provide customers with convenient online ordering and reservation capabilities.
- Reduce dependency on manual booking registers and spreadsheets.
- Improve visibility into order and reservation statuses.
- Help restaurant employees coordinate order processing more efficiently.
- Provide management with basic operational reports and business insights.

---

## 5. Business Objectives

The project has the following business objectives:

| ID | Business Objective | Expected Business Benefit |
|---|---|---|
| BO-01 | Introduce an online food ordering platform. | Increase online order opportunities and customer convenience. |
| BO-02 | Digitize restaurant table reservations. | Reduce manual work and reservation conflicts. |
| BO-03 | Centralize order tracking. | Improve coordination between cashier, restaurant manager, and kitchen staff. |
| BO-04 | Provide menu availability management. | Reduce orders for unavailable food items. |
| BO-05 | Introduce basic operational reporting. | Improve management visibility into sales, orders, and reservations. |
| BO-06 | Improve the overall customer experience. | Make ordering and booking more convenient and transparent. |

---

## 6. Proposed Solution Overview

TechBridge Solutions proposes a web-based application called **DineEase – Restaurant Online Ordering & Table Reservation System**.

The proposed solution will consist of two primary interfaces.

### 6.1 Customer Interface

Customers will be able to:

- Browse restaurant menu categories and food items.
- View item descriptions and prices.
- Select item quantities and available customizations.
- Place food orders through guest checkout.
- Choose the applicable ordering mode supported by the system.
- Request table reservations by selecting a date, time, and party size.
- View order and reservation status.
- Request order cancellation, subject to restaurant approval where applicable.
- Modify or cancel eligible reservations.

### 6.2 Restaurant Management Interface

Authorized restaurant employees will be able to:

- View and manage incoming customer orders.
- Confirm orders before preparation begins.
- Update order statuses.
- Access a dedicated kitchen dashboard for confirmed orders.
- Manage table reservations.
- Update food item availability.
- Manage relevant customer and order information.
- View daily sales, order summaries, and reservation reports.

### 6.3 Proposed User Roles

The system is expected to support the following roles:

| Role | Primary Responsibility |
|---|---|
| Administrator | Manage system configuration and user access. |
| Restaurant Manager | Oversee restaurant operations, reservations, orders, and reports. |
| Cashier | Review and process customer orders and payment-related activities. |
| Kitchen Staff | View confirmed orders and update preparation statuses. |
| Customer | Browse the menu, place orders, and make reservations. |

The detailed permissions for each role will be defined during requirements analysis.

---

## 7. Project Scope

### 7.1 In Scope

The initial project scope includes:

**A. Customer Ordering**

- Online menu browsing.
- Menu categories and item details.
- Item quantity selection.
- Available food customizations.
- Guest checkout.
- Order placement.
- Order confirmation by restaurant staff.
- Customer order status visibility.
- Customer cancellation requests subject to defined approval rules.
- Support for takeaway and dine-in-related ordering requirements, with the exact dine-in ordering method to be validated.

**B. Table Reservation Management**

- Online reservation requests.
- Selection of reservation date, time, and party size.
- Availability-based table suggestions.
- Reservation confirmation.
- Reservation modification and cancellation.
- Reservation status management.
- No-show handling.
- Reservation reminders and notifications.

**C. Restaurant Operations**

- Centralized order management.
- Dedicated kitchen order dashboard.
- Order status updates.
- Food item availability management.
- Role-based access for restaurant employees.
- Customer and order information management.

**D. Payments**

- Support for UPI payments.
- Support for debit and credit card payments.
- Cash payment option at the restaurant.
- Payment status tracking.

**E. Reporting**

- Daily sales reports.
- Order summary reports.
- Table reservation reports.

### 7.2 Out of Scope

The following features are excluded from the initial release:

1. Home delivery fleet management.
2. Delivery partner registration and tracking.
3. Multi-branch or franchise management.
4. Advanced customer loyalty and rewards programs.
5. AI-based food recommendations.
6. Advanced inventory and supplier management.
7. Payroll and employee attendance management.
8. Integration with third-party food delivery marketplaces.
9. Advanced financial accounting and tax management.

These features may be considered for future releases based on business priorities.

---

## 8. Key Stakeholders

| Stakeholder ID | Stakeholder | Role | Primary Interest |
|---|---|---|---|
| ST-01 | Amit Mehta | Restaurant Owner / Project Sponsor | Business objectives, project outcomes, and operational improvements. |
| ST-02 | Restaurant Manager | Business Operations Representative | Orders, reservations, menu availability, and reporting. |
| ST-03 | Cashier | Operational User | Order processing and payment handling. |
| ST-04 | Kitchen Staff | Operational User | Confirmed orders and preparation status updates. |
| ST-05 | Customers | End Users | Convenient ordering and table reservations. |
| ST-06 | Business Analyst | Requirements and Process Analysis | Elicitation, documentation, and stakeholder alignment. |
| ST-07 | Development Team | Solution Development | Design and implementation of the approved requirements. |
| ST-08 | QA Team | Quality Assurance | Requirement validation and software testing. |

---

## 9. Key Business Rules Identified During Initial Discovery

The following business rules were provided during the simulated client discovery discussions.

| Rule ID | Business Rule |
|---|---|
| BR-01 | The initial solution will support one restaurant outlet. |
| BR-02 | Table reservations will have a default duration of 90 minutes. |
| BR-03 | Customers may modify or cancel reservations up to 2 hours before the scheduled booking time. |
| BR-04 | A 15-minute grace period will be allowed after the reservation time. |
| BR-05 | After the grace period, authorized restaurant staff may mark a reservation as a no-show and release the table. |
| BR-06 | Table reservations will not require advance payment. |
| BR-07 | Restaurant staff must confirm incoming food orders before preparation begins. |
| BR-08 | Only confirmed orders will be sent to the dedicated kitchen dashboard. |
| BR-09 | Customers may request order cancellation; restaurant staff approval will be required after an order has been accepted. |
| BR-10 | Unavailable food items must not be available for new customer orders. |

Detailed rules, exceptions, and validation conditions will be documented in the Business Rules Register.

---

## 10. Key Project Deliverables

The expected project deliverables include:

| Phase | Deliverable |
|---|---|
| Project Initiation | Project Charter |
| Stakeholder Analysis | Stakeholder Register and Power-Interest Matrix |
| Requirements Elicitation | Discovery Notes, Interview Questionnaire, and Elicitation Plan |
| Business Requirements | Business Requirements Document and Business Rules Register |
| Process Analysis | AS-IS and TO-BE Process Flows and Gap Analysis |
| Functional Analysis | Functional Requirements, Use Cases, and Traceability Matrix |
| Agile Planning | Epics, User Stories, Acceptance Criteria, and Product Backlog |
| UI/UX Analysis | Wireframes, Screen Flows, and UI Requirements |
| Testing | Test Scenarios, UAT Cases, and Defect Log |
| Solution Design | Database Design and Technical Overview |
| Analytics | Sample Dataset, SQL Analysis, and Power BI Dashboard |
| Project Closure | Final Client Presentation, Handover Document, and Lessons Learned |

---

## 11. Project Success Criteria

The project will be considered successful when the following outcomes are demonstrated:

1. Customers can browse the menu and submit orders through the platform.
2. Restaurant employees can review, confirm, and manage incoming orders.
3. Confirmed orders are visible to kitchen staff through the dedicated dashboard.
4. Customers can request table reservations based on available capacity.
5. The system applies the agreed reservation duration, cancellation window, and no-show rules.
6. Restaurant staff can update menu availability.
7. Customers can access relevant order and reservation status information.
8. Management can access daily sales, order, and reservation reports.
9. The system passes agreed functional testing and user acceptance testing.
10. The solution demonstrates a reduction in manual operational steps compared with the documented existing process.

**Measurement Note:** Quantitative targets such as percentage reduction in booking conflicts, increase in online orders, and reduction in processing time have not yet been agreed with the simulated client. These will be established during further discovery and baseline analysis.

---

## 12. Key Assumptions

The following assumptions are being used for initial project planning and must be validated:

| ID | Assumption |
|---|---|
| AS-01 | The restaurant will provide accurate menu items, prices, and descriptions. |
| AS-02 | The restaurant has approximately 20 tables. |
| AS-03 | Restaurant employees will have access to suitable internet-connected devices. |
| AS-04 | The restaurant will nominate authorized employees to manage orders and reservations. |
| AS-05 | Customers will primarily access the platform through smartphones or web browsers. |
| AS-06 | A suitable payment gateway can be selected and integrated if online payments are implemented. |
| AS-07 | The restaurant will provide operational feedback during testing and UAT. |
| AS-08 | The first release will support only the single Pune outlet. |

---

## 13. Key Constraints

1. The initial solution is limited to one restaurant outlet.
2. Home delivery is not included in the initial release.
3. The project must support the restaurant's existing operational practices where required.
4. The solution depends on internet connectivity for online ordering and reservation functionality.
5. Payment gateway selection, commercial terms, and integration feasibility must be evaluated separately.
6. Project budget, delivery timeline, hosting environment, and technology stack have not yet been finalized.

---

## 14. Initial Project Risks

| Risk ID | Risk Description | Potential Impact | Initial Mitigation |
|---|---|---|---|
| RK-01 | Incomplete or changing requirements. | Rework and delays. | Conduct structured stakeholder discovery and obtain requirement approvals. |
| RK-02 | Incorrect table availability information. | Double bookings and customer dissatisfaction. | Define reservation and table allocation rules clearly and test edge cases. |
| RK-03 | Staff resistance to adopting the new system. | Low system adoption. | Include staff in requirements workshops and plan user training. |
| RK-04 | Payment gateway integration issues. | Payment failures or delays. | Evaluate gateway options and define payment failure handling. |
| RK-05 | Poor internet connectivity at the restaurant. | Disruption to order processing. | Assess connectivity requirements and define operational fallback procedures. |
| RK-06 | Menu availability not updated on time. | Customers attempting to order unavailable items. | Provide simple availability controls and define staff responsibilities. |

---

## 15. Items Requiring Further Clarification

The following topics require additional stakeholder discussion before requirements can be finalized:

1. Should dine-in customers place orders online before arriving, or should they scan a QR code at their table to order?
2. What is the exact table allocation policy for different party sizes?
3. How should the system handle overlapping reservation requests and late arrivals?
4. Should online payments be captured immediately or only after restaurant confirmation?
5. What should happen when a payment succeeds but the order cannot be confirmed?
6. Which employees can approve cancellations and refunds?
7. What customer notifications are required, and through which channels?
8. What are the restaurant's business hours, closing days, and reservation time slots?
9. What reporting filters and metrics does the owner require?
10. What are the expected project budget, timeline, and implementation constraints?

These questions will be addressed through further elicitation and analysis.

---

## 16. Initial Project Approval

This charter establishes the initial understanding of the DineEase project and provides a foundation for detailed business analysis.

In an actual consulting engagement, the project sponsor and relevant stakeholders would review and approve this charter before proceeding to detailed requirements analysis.

| Approval Role | Name | Status |
|---|---|---|
| Project Sponsor | Amit Mehta | Pending – Simulated Approval |
| Business Analyst | TechBridge Solutions BA | Prepared |
| Development Representative | To Be Assigned | Pending |
| QA Representative | To Be Assigned | Pending |

**End of Document**