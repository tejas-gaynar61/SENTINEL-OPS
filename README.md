# 🛡️ SENTINEL OPS
### DevSecOps CI/CD Automation Platform

![CI Pipeline](https://github.com/tejas-gaynar61/SENTINEL-OPS/actions/workflows/ci.yml/badge.svg)

**SENTINEL OPS** is a DevSecOps platform that combines application management, backend services, database integration, and automated CI pipelines into a unified operations dashboard.

The platform provides a centralized interface to manage applications and monitor backend connectivity, supported by automated build, testing, and frontend quality checks using GitHub Actions.

---

## 🚀 Features

- **Professional Dashboard:** Modern dark-themed React dashboard.
- **Application Management:** Create, view, update, and delete applications.
- **REST API:** Java Spring Boot backend.
- **Database Integration:** PostgreSQL database with Spring Data JPA.
- **Backend Health Monitoring:** Live backend connectivity status.
- **Automated CI Pipeline:** GitHub Actions integration.
- **Backend Testing:** Automated Maven build and tests.
- **Frontend Validation:** ESLint checks and Vite production build.
- **Containerization:** Docker-based backend environment.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Backend | Java 21, Spring Boot |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| API | REST API |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## 🏗️ Architecture

```text
                  DEVELOPER
                      |
                      v
                 GITHUB REPO
                      |
                      v
               GITHUB ACTIONS
                      |
              +-------+-------+
              |               |
              v               v
         BACKEND CI       FRONTEND CI
              |               |
         Maven Tests       ESLint
         Java Build        Vite Build
              |               |
              +-------+-------+
                      |
                      v
               SENTINEL OPS
               WEB DASHBOARD
                      |
                      v
                SPRING BOOT
                  REST API
                      |
                      v
                 POSTGRESQL
                  DATABASE
```

## 📂 Project Structure

```text
SENTINEL-OPS/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── services/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Java 21
- Node.js 22 or later
- PostgreSQL
- Git
- Docker (for containerized backend execution)

### 1. Clone the repository

```bash
git clone https://github.com/tejas-gaynar61/SENTINEL-OPS.git

cd SENTINEL-OPS
```

### 2. Configure PostgreSQL

Create a PostgreSQL database and user for the application.

Configure the backend environment variables:

```bash
export DB_URL=jdbc:postgresql://localhost:5432/devsecops
export DB_USERNAME=devsecops
export DB_PASSWORD=YOUR_DATABASE_PASSWORD
```

Replace the password with your own database password. Never commit credentials to GitHub.

### 3. Start the backend

```bash
cd backend

chmod +x mvnw

./mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

Health endpoint:

`http://localhost:8080/api/health`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

`http://localhost:5173`

The Vite development server proxies API requests to the Spring Boot backend.

## 🔌 REST API Endpoints

Base URL: `/api`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| GET | `/info` | Retrieve application information |
| GET | `/applications` | Retrieve all applications |
| POST | `/applications` | Create an application |
| GET | `/applications/{id}` | Retrieve application by ID |
| PUT | `/applications/{id}` | Update an application |
| DELETE | `/applications/{id}` | Delete an application |

## 🔄 GitHub Actions CI Pipeline

SENTINEL OPS uses GitHub Actions to automatically validate code whenever changes are pushed to the `main` branch or a pull request targets `main`.

### Backend Build and Test

- Checkout source code.
- Configure Java 21.
- Start a PostgreSQL test service.
- Execute Maven clean verify.
- Run automated backend tests.

### Frontend Lint and Build

- Checkout source code.
- Configure Node.js.
- Install dependencies.
- Run ESLint.
- Generate the production build using Vite.

### CI Pipeline Results

Both jobs have successfully completed in GitHub Actions:

- Backend Build and Test: Passed.
- Frontend Lint and Build: Passed.

View the pipeline:

[**SENTINEL OPS — GitHub Actions**](https://github.com/tejas-gaynar61/SENTINEL-OPS/actions)

## 📸 Application Dashboard

The SENTINEL OPS dashboard provides:

- Centralized application management.
- Live backend connection status.
- Application registration and search.
- Application editing and deletion.
- Navigation across delivery, security, and infrastructure modules.

## 🎯 Project Objectives

The main objective of SENTINEL OPS is to demonstrate practical implementation of DevSecOps concepts through application development, database integration, containerization, automated testing, and continuous integration.

## 👨‍💻 Author

**Tejas Gaynar**

GitHub: [@tejas-gaynar61](https://github.com/tejas-gaynar61)

Project Repository: [SENTINEL-OPS](https://github.com/tejas-gaynar61/SENTINEL-OPS)

---

⭐ If you find this project interesting, consider giving the repository a star.
