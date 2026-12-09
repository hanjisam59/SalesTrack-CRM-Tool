# 🚀 SalesTrack | Full-Stack CRM 

**A containerized Customer Relationship Management platform built with React, Node.js, Express.js, and MongoDB, featuring real-time communication, Docker-based deployment, and automated CI/CD using GitHub Actions.**

SalesTrack is a full-stack CRM application designed to streamline customer management, sales workflows, and business operations through a modular architecture and automated application delivery.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, TypeScript, Vite, Tailwind CSS, Material UI |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API & Communication | REST APIs, Axios, Socket.IO |
| File Processing | Multer, XLSX |
| Containerization | Docker, Docker Compose |
| Web Server | Nginx |
| CI/CD | GitHub Actions |
| Image Registry | Docker Hub |
| Version Control | Git, GitHub |

## ✨ Key Engineering Features

- **Backend Development:** Developed RESTful APIs, authentication, authorization, and database-driven application workflows.
- **Database Integration:** Implemented MongoDB Atlas integration using Mongoose for data persistence.
- **Real-Time Functionality:** Integrated Socket.IO for real-time communication and updates.
- **File Processing:** Implemented Excel data import and PDF upload functionality.
- **Frontend Development:** Built a responsive React and TypeScript interface with reusable UI components.
- **Containerization:** Created independent production Docker images for frontend and backend services.
- **Application Orchestration:** Configured Docker Compose to manage multiple application containers.
- **CI/CD Automation:** Implemented GitHub Actions workflows to automate Docker image building and publishing to Docker Hub.

## 🏗️ System Architecture

SalesTrack follows a modular frontend-backend architecture, separating application presentation, business logic, and database operations.

```text
                   CLIENT
                     |
                     v
             React + Vite Frontend
                     |
                   Nginx
                     |
                     v
            Node.js + Express API
                     |
              +------+------+
              |             |
              v             v
           Socket.IO     Mongoose
                            |
                            v
                       MongoDB Atlas
```

### Docker Architecture

Frontend and backend are independently containerized and orchestrated through Docker Compose.

```text
              SALES TRACK CRM
                     |
               Docker Compose
                     |
           +---------+---------+
           |                   |
           v                   v
    FRONTEND CONTAINER   BACKEND CONTAINER
       React + Nginx      Node + Express
           |                   |
        Port 80             Port 50001
                               |
                               v
                         MongoDB Atlas
```

## 🐳 Docker & Containerization

Implemented a multi-container architecture to make the application portable and easier to manage.

**Implementation:**
- Created separate Dockerfiles for frontend and backend.
- Used multi-stage Docker builds for the production frontend.
- Configured Nginx to serve optimized React build files.
- Created `.dockerignore` files to exclude unnecessary files and sensitive environment configurations.
- Built, tagged, and published versioned Docker images to Docker Hub.
- Used Docker Compose to orchestrate frontend and backend services.

### Published Docker Images

| Service | Docker Hub Repository |
|---|---|
| Frontend | [Frontend Image]((https://hub.docker.com/repository/docker/samarthhanji17/crm-frontend)) |
| Backend | [ Backend Image](https://hub.docker.com/repository/docker/samarthhanji17/crm-backend) |

## ⚙️ CI/CD – GitHub Actions

Implemented an automated CI/CD pipeline to streamline Docker image creation and publishing.

### Pipeline Workflow

```text
       Developer
           |
           v
     Push Code to GitHub
           |
           v
     GitHub Actions
           |
      +----+----+
      |         |
      v         v
   Frontend   Backend
     Build      Build
      |         |
      v         v
   Docker     Docker
    Image      Image
      |         |
      +----+----+
           |
           v
       Docker Hub
           |
           v
    Published Images
```

**CI/CD Implementation:**
- Automated frontend and backend Docker image builds through GitHub Actions.
- Integrated Docker Hub authentication using encrypted GitHub Secrets.
- Automated publishing of images to separate Docker Hub repositories.
- Implemented `latest` and commit-based image tags for version identification.

## 🚀 Run the Application

**Prerequisites:** Git, Docker Desktop, and MongoDB Atlas configuration.

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SalesTrack-CRM-Tool
```

Configure the required environment variables in `backend/.env`.

Start the complete application:

```bash
docker compose up --build -d
```

Verify running containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

### Application Access

| Service | Local URL |
|---|---|
| Frontend | http://localhost:8080 |
| Backend | http://localhost:50001 |

## 📁 Project Structure

```text
SalesTrack-CRM-Tool/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
└── README.md
```

## 💡 Engineering Skills Demonstrated

- Full-stack application development.
- Backend API development and database integration.
- Authentication and real-time application functionality.
- Docker image creation, tagging, and publishing.
- Multi-container application orchestration.
- Production frontend serving using Nginx.
- CI/CD workflow automation using GitHub Actions.
- Environment-based configuration and application debugging.

## 👨‍💻 Developer

**Samarth Hanji**  
Engineering Student | Full-Stack Developer | Backend  Enthusiast

- **GitHub:** [PROFILE URL](https://github.com/hanjisam59)
- **LinkedIn:** YOUR_LINKEDIN_PROFILE_URL
- **Docker Hub:** [PROFILE_URL](https://hub.docker.com/u/samarthhanji17)

---

⭐ If you find SalesTrack interesting, consider starring the repository!
