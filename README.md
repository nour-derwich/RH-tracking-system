
# Application Tracking System (ATS) - RH Tracking System

Ce rapport présente une implémentation complète d’un Système de Suivi des Candidatures (ATS) moderne, développé avec une architecture web full-stack basée sur la pile **PERN** (PostgreSQL, Express.js, React et Node.js). Le système intègre trois innovations majeures :

1.  **Intelligence Artificielle** : Analyse automatique des CV et matching intelligent avec les offres d’emploi.
2.  **Automatisation N8N** : Workflows automatisés pour notifications, synchronisation et suivi.
3.  **Architecture Robuste** : Design modulaire avec contrôle d’accès basé sur les rôles.

Le système supporte quatre rôles utilisateurs : **Candidat**, **Employeur**, **Coordinateur** et **Recruteur**, chacun avec des responsabilités spécifiques dans le processus de recrutement.

**Mots-clés** : ATS, PERN, PostgreSQL, Sequelize, Intelligence Artificielle, N8N, Matching CV, Recrutement, Automatisation

---

## 🚀 Key Features

- **AI-Driven Resume Screening**: Automatic parsing of uploaded PDFs to extract skills and calculate an ATS score.
- **Intelligent Job Matching**: Automatic calculation of match percentage between candidate profiles and job requirements using n8n workflows.
- **Role-Based Access Control (RBAC)**: Distinct dashboards and permissions for Candidates, Employers, Coordinators, and Recruiters.
- **Automated Workflows**: Integration with n8n for background tasks and data processing.
- **Comprehensive Job Management**: Full lifecycle from job creation (Employer) to approval (Coordinator) and posting.
- **Dynamic Application Tracking**: Real-time status updates and feedback cycles.

## 🛠️ Tech Stack

- **Frontend**: React, Redux, TailwindCSS, Lucide-React
- **Backend**: Node.js, Express.js, Sequelize ORM
- **Database**: PostgreSQL
- **Automation**: n8n (Low-code workflow automation)
- **AI Integration**: Custom workflows for CV analysis and score calculation

## 📂 Project Structure

```bash
RH-tracking-system/
├── client/          # React frontend application
├── server/          # Node.js backend API
├── uploads/         # Local storage for uploaded documents (CVs)
├── workflow.json    # Principal n8n workflow definition
└── job-match-workflow.json # n8n workflow for AI job matching
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- PostgreSQL
- n8n (installed locally or available via cloud)

### 1. Clone the repository
```bash
git clone https://github.com/nour-derwich/RH-tracking-system.git
cd RH-tracking-system
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
DB_NAME=your_db_name
DB_USER=your_user
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_jwt_secret
N8N_WEBHOOK_URL=http://localhost:5678/webhook/resume-screening
N8N_MATCH_WEBHOOK_URL=http://localhost:5678/webhook/job-match-calculation
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Start the frontend:
```bash
npm start
```

### 4. n8n Configuration
- Import the provided `workflow.json` and `job-match-workflow.json` into your n8n instance.
- Ensure the webhook URLs match those configured in your server's `.env`.

## 👥 User Roles

- **Candidate**: Search jobs, upload CV, track applications, and view AI-generated matching scores.
- **Employer**: Create job postings and view shortlisted candidates.
- **Coordinator**: Review and approve job postings, assign recruiters, and manage the overall workflow.
- **Recruiter**: Screen applications, provide feedback, and shortlist candidates for the final stage.

## 📝 License
Distributed under the MIT License.

## 👤 Author
- **Nour Derwich** - [nour-derwich](https://github.com/nour-derwich)

