<p align="center">
  <img src="assets/03_Images/dineease-banner.png" width="100%" alt="DineEase Restaurant Platform Banner">
</p>

---

# 🍽️ DineEase
### Restaurant Online Ordering & Table Reservation Platform

<p align="center">
  A unified digital platform that simplifies restaurant ordering, table reservations, kitchen operations and restaurant administration.
</p>

<p align="center">
  <a href="https://dineease-restaurant-platform.onrender.com/"><strong>🚀 Live Demo</strong></a> ·
  <a href="https://github.com/rushikeshgaikwad2026-glitch/DineEase-Restaurant-Platform"><strong>💻 GitHub Repository</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-Enabled-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Powered-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-Server-000000?logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-Integrated-FFCA28?logo=firebase&logoColor=black" />
  <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?logo=render&logoColor=black" />
</p>
---

## 📌 1. Project Overview

**DineEase** is a web-based restaurant ordering and table reservation platform designed to bring customer interactions and restaurant operations into one connected system.

Traditional restaurant operations often involve manual order recording, telephone-based reservations, communication gaps between service staff and kitchen teams, and limited visibility into business performance.

DineEase addresses these challenges through four connected portals:

- **Customer Portal** – Browse the menu, place orders and reserve tables.
- **Staff Portal** – Manage customer orders, accept requests and maintain menu information.
- **Kitchen Portal** – Receive confirmed orders and update preparation progress.
- **Admin Portal** – Monitor restaurant activity, orders, reservations, staff and business analytics.

The platform demonstrates how a restaurant can coordinate its major operational activities through a centralized digital solution.

## 📚 Business Analysis Documentation

This project includes a structured Business Analysis case study covering the complete project lifecycle, from project initiation and requirements elicitation to process analysis, Agile delivery, testing, implementation planning and business intelligence.

**Explore the complete BA documentation:**

➡️ [DineEase – Business Analysis Documentation](docs/README.md)

Key deliverables include:
- Project Charter, Stakeholder Register and Scope Definition
- Business Requirements Document (BRD) and Functional Requirements Specification (FRS)
- AS-IS, TO-BE and Business Process Gap Analysis
- Use Cases, User Stories and Acceptance Criteria
- Product Backlog, Sprint Planning and Agile Tracking
- Test Strategy, Test Cases, Requirements Traceability Matrix and UAT
- Solution Architecture and Entity Relationship Diagrams
- KPI Framework, Power BI Dashboard Requirements and Data Specifications
- Implementation, Deployment and Project Closure Documentation

---

## 🎯 2. Business Problem

Restaurants managing orders and reservations through disconnected manual processes may experience:

| Business Challenge | DineEase Solution |
|---|---|
| Manual order recording | Digital online ordering |
| Reservation management through calls and notebooks | Centralized table reservation system |
| Communication delays between staff and kitchen | Dedicated kitchen order dashboard |
| Limited order-status visibility | Structured order lifecycle |
| Difficult menu maintenance | Digital menu management |
| Limited operational visibility | Centralized admin dashboard and reports |

## 💡 3. Solution Highlights

| Capability | Description |
|---|---|
| Online ordering | Customers can browse menu items and submit orders |
| Table reservations | Customers can request restaurant tables online |
| Order management | Staff can review and accept customer orders |
| Kitchen operations | Kitchen staff can track confirmed orders |
| Menu management | Authorized staff can add, edit and manage menu availability |
| Staff management | Administrators can manage staff and role assignments |
| Business analytics | Dashboard provides order, revenue and reservation insights |
| Payment simulation | Demonstrates payment workflow in test mode |

## 🖥️ 4. Application Portals

### 4.1 Customer Portal

The customer-facing interface provides access to restaurant services.

**Key capabilities**
- Browse menu categories and food items.
- View item details and prices.
- Place takeaway orders.
- Make table reservations.
- View reservation information.
- Request reservation cancellation.
- Track customer order information.

### 4.2 Staff Portal

The operational interface helps restaurant staff coordinate customer requests.

**Key capabilities**
- View incoming customer orders.
- Review and accept orders.
- Manage menu categories and items.
- Update menu item availability.
- Coordinate order progress.

### 4.3 Kitchen Portal

The kitchen interface provides visibility into orders accepted by restaurant staff.

**Key capabilities**
- View confirmed orders.
- Track incoming kitchen requests.
- Update preparation progress.
- Mark orders ready or completed.

### 4.4 Admin Portal

The administrative interface provides an overview of restaurant operations.

**Key capabilities**
- Monitor business performance.
- View orders and reservations.
- Access sales and operational reports.
- Manage staff and role assignments.
- Configure restaurant settings.
- Monitor menu and operational information.

## 🔄 5. Business Process Workflows

### 5.1 Customer Order Lifecycle

```mermaid
flowchart TD
    A([Customer opens DineEase]) --> B[Browse restaurant menu]
    B --> C[Select food items]
    C --> D[Submit order]
    D --> E[Order status: Placed]
    E --> F[Staff reviews order]
    F --> G{Staff accepts?}
    G -->|No| H[Order rejected]
    G -->|Yes| I[Order confirmed]
    I --> J[Kitchen receives order]
    J --> K[Preparing]
    K --> L[Ready for Pickup]
    L --> M[Staff completes handover]
    M --> N([Order completed])
```

### 5.2 Table Reservation Workflow

```mermaid
flowchart TD
    A([Customer opens reservations]) --> B[Select date and time]
    B --> C[Choose party size]
    C --> D[Check table availability]
    D --> E{Suitable table available?}
    E -->|No| F[Display unavailable options]
    F --> B
    E -->|Yes| G[Submit reservation]
    G --> H[Reservation recorded]
    H --> I[Reservation visible to restaurant staff]
    I --> J{Customer requests cancellation?}
    J -->|No| K([Reservation remains active])
    J -->|Yes| L[Process cancellation]
    L --> M([Reservation cancelled])
```

### 5.3 Staff-to-Kitchen Coordination

```mermaid
sequenceDiagram
    actor Customer
    participant Staff
    participant System
    participant Kitchen

    Customer->>System: Place order
    System->>Staff: New order notification
    Staff->>System: Review and accept
    System->>Kitchen: Send confirmed order
    Kitchen->>System: Update preparation status
    System->>Staff: Display order progress
    Kitchen->>System: Mark order completed
    System->>Customer: Update order status
```

## 🏗️ 6. System Architecture

DineEase follows a client-server architecture with Firebase services supporting authentication and data persistence.

```mermaid
flowchart TB
    subgraph FRONTEND["Frontend — React + TypeScript + Vite"]
        C[Customer Portal]
        S[Staff Portal]
        K[Kitchen Portal]
        A[Admin Portal]
    end

    subgraph BACKEND["Backend — Node.js + Express"]
        API[Application Server and API]
        LOGIC[Business Logic]
    end

    subgraph FIREBASE["Firebase Services"]
        AUTH[Firebase Authentication]
        DB[(Cloud Firestore)]
    end

    subgraph HOSTING["Deployment"]
        R[Render]
    end

    C --> API
    S --> API
    K --> API
    A --> API

    API --> LOGIC
    LOGIC --> DB
    C --> AUTH
    S --> AUTH
    K --> AUTH
    A --> AUTH

    R -. Hosts application .-> API
```

### Architecture Components

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 19 | User interface and application portals |
| Programming language | TypeScript | Application development with static typing |
| Build tool | Vite | Frontend development and production builds |
| Backend | Node.js | Server-side execution |
| API framework | Express | Backend routes and request handling |
| Authentication | Firebase Authentication | User authentication |
| Database | Cloud Firestore | Application data persistence |
| Hosting | Render | Application deployment |

## 👥 7. User Roles and Responsibilities

| Role | Primary Responsibilities |
|---|---|
| Customer | Browse menu, place orders and reserve tables |
| Cashier / Restaurant Staff | Review and accept orders, coordinate customer service |
| Kitchen Staff | Prepare orders and update kitchen status |
| Restaurant Manager | Oversee restaurant operations |
| Administrator | Manage staff, settings and business information |

## ⚙️ 8. Key Business Rules

The platform incorporates operational rules to maintain consistency across restaurant workflows.

| Area | Business Rule |
|---|---|
| Order acceptance | Staff must accept an order before it reaches the kitchen |
| Order preparation | Kitchen staff update the preparation status |
| Order cancellation | Cancellation requests after acceptance require staff approval |
| Reservation duration | 90 minutes |
| Reservation grace period | 15 minutes |
| Reservation cancellation | Customer modification/cancellation is permitted up to 2 hours before the reservation |
| Reservation payment | No advance reservation payment |
| Out-of-stock items | Unavailable items are hidden or disabled |
| Payment | Test-mode payment simulation |

## 🧪 9. Testing and Verification

The deployed application was manually exercised across its major user journeys.

| Test Scenario | Verification |
|---|---|
| Customer authentication | Verified |
| Menu browsing | Verified |
| Customer order placement | Verified |
| Staff order acceptance | Verified |
| Kitchen order visibility | Verified |
| Kitchen order completion | Verified |
| Reservation creation | Verified |
| Reservation cancellation | Verified |
| Admin order visibility | Verified |
| Admin reservation visibility | Verified |
| Simulated payment recording | Verified |
| Menu management | Verified |
| Staff and role management | Verified |
| Mobile portal visibility | Verified |

**Testing note:** These are manual functional checks of the deployed portfolio application, not a formal independent security audit or production certification.

## 💳 10. Payment Integration

DineEase currently demonstrates payment processing through **TEST_MODE**.

The application supports simulated digital payment records and cash-at-restaurant payment selection.

> No real financial transaction is processed through the current demonstration. A live payment gateway integration is a future enhancement.

## 🚀 11. Deployment

The application is deployed using Render.

**Live application:**  
https://dineease-restaurant-platform.onrender.com/

**Deployment platform:** Render

**Backend health endpoint:**  
https://dineease-restaurant-platform.onrender.com/api/health

## 💻 12. Local Setup

### Prerequisites

- Node.js 22
- npm
- Git
- Firebase project configuration

### Clone the repository

```bash
git clone https://github.com/rushikeshgaikwad2026-glitch/DineEase-Restaurant-Platform.git
```

### Navigate to the project directory

```bash
cd DineEase-Restaurant-Platform
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Configure the required environment variables using the project's deployment configuration and Firebase setup.

Do not commit private credentials, service-account keys or production secrets to GitHub.

### Run the development server

```bash
npm run dev
```

### Build the production application

```bash
npm run build
```

### Run the production server

```bash
npm start
```

## 🔮 13. Future Enhancements

Potential future improvements include:

- Live payment gateway integration.
- Home delivery and delivery tracking.
- Real-time notifications.
- Advanced reservation management.
- Customer feedback and ratings.
- Advanced sales forecasting and analytics.
- Automated reporting and operational insights.

## 📸 14. Application Screenshots

### 🏠 Customer Homepage
The customer homepage provides access to restaurant information, menu browsing and online services.

<p align="center">
  <img src="assets/02_Screenshots/00_Customer_Homepage.png" width="90%" alt="DineEase Customer Homepage">
</p>

### 📊 Admin Portal
The administrative dashboard provides an overview of restaurant operations, orders, reservations and business performance.

<p align="center">
  <img src="assets/02_Screenshots/01_Admin_Portal.png" width="90%" alt="DineEase Admin Portal">
</p>

### 👨‍🍳 Kitchen Portal
The kitchen interface allows kitchen staff to view confirmed orders and manage preparation progress.

<p align="center">
  <img src="assets/02_Screenshots/02_Kitchen_Portal.png" width="90%" alt="DineEase Kitchen Portal">
</p>

### 🧾 Staff Portal
The staff portal supports order handling and restaurant menu management.

<p align="center">
  <img src="assets/02_Screenshots/03_Staff_Portal.png" width="90%" alt="DineEase Staff Portal">
</p>

### 📅 Customer Reservation Portal
Customers can request restaurant table reservations through the online reservation interface.

<p align="center">
  <img src="assets/02_Screenshots/04_Customer_Reservation_Portal.png" width="90%" alt="DineEase Customer Reservation Portal">
</p>

### 📦 Customer My Orders Portal
Customers can view their order history and monitor order information.

<p align="center">
  <img src="assets/02_Screenshots/05_Customer_My_Orders_portal.png" width="90%" alt="DineEase Customer My Orders Portal">
</p>

## 👨‍💻 15. Project Information

**Project:** DineEase — Restaurant Online Ordering & Table Reservation Platform

**Prepared by:** Mr. Rushikesh Gaikwad (BA)

**Project type:** Business Analysis and Full-Stack Portfolio Project

**Live Demo:** https://dineease-restaurant-platform.onrender.com/

**GitHub:** https://github.com/rushikeshgaikwad2026-glitch/DineEase-Restaurant-Platform

---

<p align="center">
  <strong>DineEase — Simplifying Restaurant Operations, One Order at a Time. 🍽️</strong>
</p>