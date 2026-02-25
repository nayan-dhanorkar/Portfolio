# Portfolio

A personal portfolio website built with a **Spring Boot** backend and **Vanilla JavaScript** frontend. The design emphasizes smooth, subtle animations and a clean glassmorphism aesthetic — professional without being distracting.

## Architecture

**Backend — Spring Boot 3.x (Java 17)**
- RESTful API with Role-Based Access Control (RBAC)
- Layered architecture: Controller → Service → Repository
- Spring Data JPA with MySQL
- Stateless JWT authentication

**Frontend — Vanilla HTML/CSS/JS**
- Glassmorphism UI with subtle floating animations and scroll-based parallax
- Async API integration via Fetch API
- No frameworks — lightweight and fast

## Features

- **Dynamic Content** — Skills and Projects are stored in the database and fetched at runtime
- **Admin Panel** — Secured interface at `/admin.html` for full CRUD management of Skills and Projects
- **JWT Authentication** — All admin operations require a valid token
- **Contact Form** — Submissions are stored directly in the database
- **Animated UI** — Floating elements with randomized phases, scroll-based parallax, and motion that pauses on interaction

## Getting Started

### Prerequisites

- Java 17+
- MySQL (running locally)

### Database Setup
```sql
CREATE DATABASE portfolio_db;
```

Tables (`users`, `skills`, `projects`, `contacts`) are created automatically on first run.

### Configuration

Update `src/main/resources/application.properties` with your database credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Running

**With Maven installed:**
```bash
mvn spring-boot:run
```

**Without Maven (Windows):**
```powershell
./run.ps1
```
This script downloads a local Maven copy and starts the app automatically.

The server starts at `http://localhost:8080`.

## Accessing the App

- **Portfolio** → `http://localhost:8080`
- **Admin Panel** → `http://localhost:8080/admin.html`

> Use the Admin panel to add your Skills and Projects. The public site shows placeholder content until data is populated.

## API Reference

**Public**
- `GET /api/skills` — List all skills
- `GET /api/projects` — List all projects
- `POST /api/contact` — Submit contact form

**Admin (JWT required)**
- `POST /api/auth/login` — Authenticate and receive token
- `POST /api/skills` — Add a skill
- `DELETE /api/skills/{id}` — Remove a skill
- `POST /api/projects` — Add a project
- `DELETE /api/projects/{id}` — Remove a project

---

*Built to demonstrate backend stability with frontend finesse.*
