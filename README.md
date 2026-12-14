# EduCare — E-Learning Platform

![Angular](https://img.shields.io/badge/Frontend-Angular%2016-DD0031?logo=angular&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

**EduCare** is a full-stack e-learning platform that connects students and professors through a modern, secure web application. It brings together course management, enrollment, multimedia learning content, quizzes, meeting scheduling, progress tracking, discussion forums, and email notifications in a single, cohesive experience.

EduCare was developed as a team project by **Ikram AYOUB** and **Syrine ELAYEB**.

---

## Table of Contents

- [EduCare — E-Learning Platform](#educare--e-learning-platform)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features)
    - [Students](#students)
    - [Professors](#professors)
    - [Security and Notifications](#security-and-notifications)
  - [Screenshots](#screenshots)
  - [Technology Stack](#technology-stack)
  - [Project Structure](#project-structure)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Clone the Repository](#clone-the-repository)
    - [Backend Setup](#backend-setup)
      - [1. Configure environment variables](#1-configure-environment-variables)
      - [2. Start the backend](#2-start-the-backend)
    - [Frontend Setup](#frontend-setup)
  - [Build](#build)
  - [Testing](#testing)
  - [API Modules](#api-modules)
  - [Roadmap](#roadmap)
  - [Contributing](#contributing)
  - [Team](#team)
  - [Repository](#repository)

---

## Overview

EduCare follows a classic three-tier architecture:

| Component    | Description                                                    |
| ------------ | -------------------------------------------------------------- |
| **Frontend** | Angular single-page application providing the user interface.  |
| **Backend**  | Spring Boot application exposing REST APIs and business logic. |
| **Database** | MySQL for persistent data storage.                             |

The Angular frontend communicates with the Spring Boot backend through a secured REST API.

```text
┌──────────────┐   REST / JSON   ┌──────────────────┐    JPA    ┌─────────┐
│   Angular    │ ──────────────► │   Spring Boot    │ ────────► │  MySQL  │
│  (Frontend)  │ ◄────────────── │    (Backend)     │ ◄──────── │   (DB)  │
└──────────────┘      JWT        └──────────────────┘           └─────────┘
```

---

## Features

### Students

- Register and log in securely.
- Browse the course catalog and subscribe to courses.
- Access course content, watch educational videos, and download PDF materials.
- Take interactive quizzes and review results.
- Track learning progress across courses.
- Schedule meetings with professors.
- Take part in course discussions.

### Professors

- Create and manage courses.
- Organize course content and upload videos and PDF documents.
- Create and manage quizzes.
- Manage enrolled students.
- Schedule meetings with students.
- Monitor student learning progress.

### Security and Notifications

- JWT-based authentication.
- Role-based access control (student / professor).
- Secured API endpoints.
- Email notifications for course subscriptions.
- Notifications for course updates and activities.

---

## Screenshots

<p align="center">
  <img src="docs/1.png" width="48%" alt="EduCare screenshot 1" />
  <img src="docs/2.png" width="48%" alt="EduCare screenshot 2" />
</p>
<p align="center">
  <img src="docs/3.png" width="48%" alt="EduCare screenshot 3" />
  <img src="docs/4.png" width="48%" alt="EduCare screenshot 4" />
</p>

---

## Technology Stack

| Layer                | Technology        |
| -------------------- | ----------------- |
| Frontend             | Angular 16        |
| Backend              | Java, Spring Boot |
| Database             | MySQL             |
| API                  | REST              |
| Authentication       | JWT               |
| Build / Dependencies | Maven, npm        |
| Version Control      | Git and GitHub    |

---

## Project Structure

```text
E-Learning-Platform-Project/
│
├── backend/
│   ├── src/
│   ├── .env              # Local environment variables (not committed)
│   ├── run.sh            # Startup script (loads .env, runs the app)
│   ├── mvnw
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── angular.json
│
├── docs/                 # Screenshots and documentation
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   └── 4.png
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure the following are installed:

- [Git](https://git-scm.com/)
- Java JDK
- [Maven](https://maven.apache.org/)
- [Node.js and npm](https://nodejs.org/)
- [Angular CLI](https://angular.io/cli)
- [MySQL](https://www.mysql.com/)

### Clone the Repository

```bash
git clone https://github.com/sirineelayeb/E-Learning-Platform-Project.git
cd E-Learning-Platform-Project
```

### Backend Setup

#### 1. Configure environment variables

```bash
cd backend
touch .env
```

Add the variables required by the application. For example:

```env
JWT_SECRET=your_secure_jwt_secret
```

Add your database and any other required variables using the names referenced in `src/main/resources/application.properties`.

> **Important:** Never commit your `.env` file or expose database credentials or your JWT secret.

#### 2. Start the backend

Make sure MySQL is running and the database is configured, then:

```bash
chmod +x run.sh
./run.sh
```

The script loads the variables from `.env` and starts the Spring Boot application with Maven. Alternatively, start it manually:

```bash
mvn spring-boot:run
```

The backend is available at **http://localhost:8080**.

### Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm start
```

You can also use `ng serve`. The frontend is available at **http://localhost:4200** and reloads automatically when source files change.

---

## Build

**Frontend**

```bash
cd frontend
npm run build
```

**Backend**

```bash
cd backend
mvn clean package
```

The generated JAR is placed in `backend/target/`.

---

## Testing

**Frontend unit tests**

```bash
cd frontend
ng test
```

**Backend tests**

```bash
cd backend
mvn test
```

---

## API Modules

The backend exposes REST APIs for the following modules:

- Authentication and authorization
- User management
- Course management
- Course enrollment
- Learning resources and content
- Quizzes and quiz results
- Meeting scheduling
- Learning progress tracking
- Forum and discussions
- Notifications
- File management

---

## Roadmap

- Online video conferencing
- Advanced learning analytics
- Personalized course recommendations
- Real-time in-app notifications
- Digital certificates

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add your feature description"
   ```

4. Push the branch:

   ```bash
   git push origin feature/your-feature
   ```

5. Open a Pull Request describing your changes.

---

## Team

EduCare was designed and developed by a two-person team:

| Name              | Role        |
| ----------------- | ----------- |
| **Ikram AYOUB**   | Team Member |
| **Syrine ELAYEB** | Team Member |

---

## Repository

[View EduCare on GitHub](https://github.com/sirineelayeb/E-Learning-Platform-Project)
