# CWSA - Conservation Wildlife Sanctuary Association
### Comprehensive Wildlife Conservation Donor & Project Management System

---

## 🌿 Executive Overview
The **Conservation Wildlife Sanctuary Association (CWSA)** is an integrated, enterprise-grade digital platform designed to bridge the gap between passionate wildlife donors and frontline conservation biology teams. 

CWSA empowers non-profit conservation bodies to:
1. **Onboard and manage diverse donors** (Individual, Corporate CSR, Trusts) with multi-factor preferences and privacy consents.
2. **Track donations and generate legally compliant Section 80G tax deduction receipts** along with ornamental digital **Certificates of Wildlife Guardianship**.
3. **Showcase verified field impact** using GPS-tagged camera trap dispatches, ranger sweep reports, and biological census logs.
4. **Automate relationship management** via dynamic **Donor Engagement Scores (0–100)** and automated **Donor Segmentation**.
5. **Deploy 4 purpose-built AI Agents** for donor support, campaign recommendations, feedback sentiment classification, and natural-language administrative database querying.

---

## 🏗️ Architecture & Module Breakdown

### 1. Public Portal (9 Core Webpages)
- **Home**: Sanctuary introduction, priority biomes, key impact metrics, active appeals, and transparency guarantee.
- **About Us**: Organization history (Est. 2012), registration codes (CWSA-NGO-IND-2012-8849), leadership bios, and biological ethics.
- **Wildlife Projects**: Live status of 5 biomes (Bengal Tigers, Asian Elephants, Snow Leopards, Rainforest Canopy, One-Horned Rhinos).
- **Our Impact**: Proven ecological milestones, acres protected, patrol hours logged, and real-time field ledger.
- **Become a Donor**: Multi-step onboarding form capturing basic contact details, donation amounts, billing cadence (one-time vs recurring), species interests, and compliance consent.
- **Donation Campaigns**: Urgent appeals (e.g., Monsoon Emergency Anti-Poaching Fund, Western Ghats Corridors).
- **Volunteer Registration**: Field volunteer intake capturing GIS mapping, veterinary capabilities, drone piloting, and region availability.
- **Contact Us**: Official headquarters contact, general inquiries, and 24x7 wildlife emergency helpline.
- **FAQ**: Comprehensive accordion on Section 80G tax deductions, verified camera trap accountability, and payment modes.

### 2. Donor Dashboard
- **My Profile & Interests**: Contact information, language toggle (English, Hindi, Spanish, French), and species preference checklist.
- **My Donations & Donation History**: Full chronological ledger of transactions with instant modal triggers.
- **Download Receipts & Certificates**: Section 80G official tax exemption receipts and printable ornamental appreciation certificates.
- **Supported Wildlife Projects**: Live milestone trackers and funding progress for projects the donor has personally backed.
- **Donation Impact with Verified Updates**: Real-time camera trap records, ranger patrol sweeps, and biological telemetry dispatches.
- **Communication Preferences**: Controls for contact channels (Email, WhatsApp, Phone) and notification cadences.
- **Feedback & Suggestions**: Structured survey form evaluating communication quality, impact clarity, and future giving intent.

### 3. Admin & Staff Operations Portal
- **Role-Based Access Control (RBAC)**: Distinct permissions for Executive Administrators, Donor Relations Leads, and Field Coordinators.
- **Overview Dashboard**: High-level KPI cards (Total funds raised, registered donors, recurring pledges, pending follow-ups).
- **Donor Database & CRM**: Searchable, filterable donor ledger with real-time Engagement Score badges and staff notes.
- **Donor Segmentation Engine**: Automated cohorts (Tiger Champions, Elephant Protectors, Corporate Patrons, Sustaining Recurring Guardians, Volunteer Envoys, Lapsed Supporters).
- **Donation Management**: Online and offline payment recording (UPI, Cards, Cheque, Wire Transfer) and receipt regeneration.
- **Campaign Management**: Target vs raised tracking, deadlines, and urgency level management.
- **Project Management & Field Telemetry**: Milestone configuration and verified field dispatch publishing.
- **Volunteer Management**: Applicant screening, skill matching, and field deployment status updates.
- **Power BI Interactive Analytics**: Visual funding allocation charts, species interest breakdown, and donor retention metrics.
- **Email & Notification Center**: Pre-configured notification templates (Welcome, 80G Receipt, Field Dispatch, Renewal Reminder) and live delivery audit logs.
- **User Management**: Staff designation and permission matrices.

---

## 🤖 The 4 Integrated AI Agents

| AI Agent | Role | Key Capabilities |
| :--- | :--- | :--- |
| **Agent 1: Donor Assistance Chatbot** | Conversational Assistant | Floating interactive assistant answering queries on 80G deductions, donation flows, receipt recovery, and volunteer enrollment. |
| **Agent 2: Smart Recommendation Engine** | Matchmaking & Personalization | Evaluates donor species affinity, past giving, and campaign urgency to suggest tailored appeals with affinity match percentages. |
| **Agent 3: Feedback Analysis Agent** | Sentiment & Semantic Classifier | Classifies donor feedback into 5 core buckets (Positive, Communication Problems, Donation Problems, Suggestions, Complaints) and outputs executive action items. |
| **Agent 4: Admin Assistant** | Natural Language Query Engine | Allows administrators to ask plain-English questions (e.g. *"Which campaign raised the most?"*, *"Which donors need a follow-up?"*) and returns formatted tables and direct answers. |

---

## 📊 Donor Engagement Score Formula

The **Donor Engagement Score** (0–100) is calculated objectively to guide personalized outreach without judging a supporter's generosity:
$$\text{Score} = \text{Frequency \& Value (max 35)} + \text{Recency (max 20)} + \text{Species Profile Completeness (max 15)} + \text{Volunteer Readiness (max 15)} + \text{Survey Participation (max 15)}$$

- **80 – 100**: *Platinum Guardian* (Personal director calls & field visit invites)
- **60 – 79**: *Gold Advocate* (Quarterly research telemetry reports)
- **40 – 59**: *Silver Supporter* (Project milestone dispatches & campaign invites)
- **Below 40**: *Bronze / At Risk* (Warm re-connection & impact summary)

---

## 🚀 How to Run the Application

### Option A: Direct Browser Launch (Zero Installation)
Simply double-click `index.html` or open it directly in any modern web browser (Google Chrome, Microsoft Edge, Brave, Firefox, Opera):
```bash
# file:///C:/Users/prave/.gemini/antigravity/scratch/cwsa-wildlife-system/index.html
```

### Option B: Native Windows PowerShell Server (Frontend Prototype)
Open PowerShell in the project directory and run:
```powershell
.\start-server.ps1
```
This starts an HTTP server at `http://localhost:8080/` and automatically opens your browser.

### Option C: Enterprise Java Spring Boot Backend (Modules A–J & Digital Twin)
The backend is a Java 21 / Spring Boot 4.2.0 modular monolith with Spring Security (JWT + RBAC), Flyway schema migrations (`V1__init_schema.sql`, `V2__seed_initial_data.sql`, `V3__notifications_docs_and_reporting_views.sql`), exact `DECIMAL(15,2)` accounting, multipart file uploads, SQL reporting views, and OpenAPI/Swagger UI.

1. **Zero-Setup Run (H2 in PostgreSQL Compatibility Mode, port `8081`)**:
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
   - API Base URL: `http://localhost:8081/api/v1`
   - Swagger / OpenAPI UI: `http://localhost:8081/swagger-ui.html`
   - H2 Console: `http://localhost:8081/h2-console`

2. **Optional PostgreSQL / PostGIS Mode (via Docker Compose)**:
   ```powershell
   docker compose up -d
   cd backend
   .\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=postgres"
   ```

3. **Run Unit & Integration Tests**:
   ```powershell
   cd backend
   .\mvnw.cmd test
   ```

4. **Demo Accounts (Default Seed Password: `cwsa2026`)**:
   - `ADMIN`: `director@cwsa-wildlife.org`
   - `SUPERVISOR`: `donors@cwsa-wildlife.org`
   - `FIELD_OFFICER`: `negi.field@cwsa-wildlife.org` / `patrol@cwsa-wildlife.org`
   - `FINANCE_OFFICER`: `finance@cwsa-wildlife.org`
   - `EXTERNAL_AUDITOR`: `auditor@kulkarni-audit.in`
   - `DONOR`: `vikram.sharma@example.com` / `pooja.iyer@naturemail.org`

---

## 📁 Project Directory Structure
```
cwsa-wildlife-system/
├── index.html                 # Main Single Page Application shell (preserved frontend)
├── start-server.ps1           # Native zero-dependency Windows web server
├── docker-compose.yml         # Optional PostgreSQL 16 + PostGIS container
├── README.md                  # Project documentation & reference manual
├── css/
│   └── styles.css             # Custom styles, print rules & cert typography
├── js/
│   ├── data.js                # Initial sanctuary seed database
│   ├── store.js               # Reactive store, LocalStorage, scoring & segmentation
│   ├── ai-agents.js           # The 4 AI Agents implementations
│   ├── receipt-generator.js   # 80G tax receipt & ornamental certificate generator
│   ├── public-views.js        # 9 public pages renderers
│   ├── donor-views.js         # Donor dashboard views & tabs
│   ├── admin-views.js         # Admin dashboard & CRM operations
│   └── app.js                 # Router, event controller & modal manager
└── backend/
    ├── pom.xml                # Spring Boot 4.2.0, JPA, Security, Flyway, OpenAPI, JJWT
    └── src/
        ├── main/java/org/cwsa/platform/
        │   ├── auth/          # Login, donor registration, current user, admin user management
        │   ├── common/        # Exceptions, OpenAPI Bearer config, multipart file storage, MoneyUtils
        │   ├── security/      # JWT filter, RBAC roles, CORS, seed password upgrader
        │   ├── donor/         # Module A: Donor dashboard, notifications, segmentation, KYC docs, volunteers, feedback
        │   ├── project/       # Modules C, F, J, Analytics & Sec 6: Projects, docs, Live Map, Transparency, Digital Twin, SQL Analytics
        │   ├── finance/       # Modules B, G, H: Restricted funds, donations, receipts, dual-approval expenses, corrections, reconciliation
        │   ├── field/         # Modules D & E: Field activities, task-scoped GPS & deviation, evidence, supervisor verification
        │   └── audit/         # Module I: Read-only external auditor portal, findings, evidence requests, reports
        ├── main/resources/
        │   ├── application.yml
        │   ├── application-postgres.yml
        │   └── db/migration/  # Flyway V1 schema, V2 CWSA seed data, V3 notifications/docs/SQL views
        └── test/              # Unit & SpringBootTest MockMvc integration tests
```
