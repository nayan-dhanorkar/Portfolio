# Anti-Gravity Portfolio

A clean, professional, placement-ready personal portfolio website featuring a **Spring Boot** backend and a **Vanilla JavaScript** frontend. The design philosophy centers on "Anti-Gravity"—subtle floating elements and smooth parallax effects that demonstrate backend engineering stability with controlled frontend finesse.

## Architecture

This project follows a clean, layered architecture:

- **Backend**: Spring Boot 3.x (Java 17)
  - **Controller Layer**: RESTful endpoints with Role-Based Access Control (RBAC).
  - **Service Layer**: Business logic isolation.
  - **Repository Layer**: Spring Data JPA interacting with **MySQL**.
  - **Security**: JWT-based stateless authentication.
- **Frontend**: Vanilla HTML/CSS/JS (No frameworks)
  - **Design**: Glassmorphism, subtle animations, and responsiveness.
  - **Logic**: Async API integration using Fetch API.
  - **Motion**: Custom "Anti-Gravity" engine using CSS keyframes and Scroll events.

## Features

- **Dynamic Content**: Skills and Projects are fetched from the backend database.
- **Admin Panel**: Secure interface (`/admin.html`) to Manage (CRUD) Skills and Projects.
- **Authentication**: JWT secured endpoints for Admin operations.
- **Contact Form**: Functional API endpoint storing messages in the database.
- **Anti-Gravity UI**:
  - Floating elements with randomized phases.
  - Scroll-based parallax.
  - Motion pauses on scroll/interaction for a non-distracting experience.

## Getting Started

### Prerequisites

- **Java 17** or higher
- **MySQL** (running locally)

### Database Setup

1. Create a MySQL database named `portfolio_db`.
2. The application will automatically create tables (`users`, `skills`, `projects`, `contacts`) on the first run.

```sql
CREATE DATABASE portfolio_db;
```

### Configuration

The application is configured for MySQL by default. Update `src/main/resources/application.properties` with your credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### Running the Application

**Option 1: Automatic Script (Recommended)**
If you don't have Maven installed, simply run the included PowerShell script. It will download a local copy of Maven and start the app.
```powershell
./run.ps1
```

**Option 2: Manual (If Maven is installed)**
```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`.

### Accessing the Portfolio

- **Public Site**: Open `http://localhost:8080` in your browser.
- **Admin Panel**: Click "Admin" in the navigation or go to `http://localhost:8080/admin.html`.

### Admin Credentials

A default admin user is created on startup:
- **Username**: `admin`
- **Password**: `admin123`

*Note: Use the Admin panel to populate your Skills and Projects. The public site will show placeholder messages until content is added.*

## API Endpoints

- **Public**
  - `GET /api/skills` - List all skills
  - `GET /api/projects` - List all projects
  - `POST /api/contact` - Submit contact form
- **Admin (Requires JWT)**
  - `POST /api/auth/login` - Authenticate
  - `POST /api/skills` - Create Skill
  - `DELETE /api/skills/{id}` - Delete Skill
  - `POST /api/projects` - Create Project
  - `DELETE /api/projects/{id}` - Delete Project

---
*Built to demonstrate "Backend Stability with Frontend Finesse".*
