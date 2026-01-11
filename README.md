# Online Learning Planner (OLP) System

A web-based application for students to plan their course schedules at Ozyegin University.

## Project Structure

```
OLP/
├── frontend/          # HTML/CSS/JavaScript frontend
│   ├── css/          # Stylesheets
│   ├── js/           # JavaScript files
│   └── index.html    # Main HTML file
├── backend/           # Java Spring Boot backend API
│   └── src/main/java/com/olp/
│       ├── controller/   # REST controllers
│       ├── service/      # Business logic
│       ├── model/        # Entity classes
│       ├── repository/   # Data access layer
│       └── util/         # Utility classes
├── data/              # Course data (Excel files)
├── docs/              # Additional documentation
└── requirements.md    # Software Requirements Specification
```

## Getting Started

### Prerequisites
- Java JDK 17 or higher
- Maven 3.6 or higher
- Python 3 (for frontend server, or use any static file server)

### Installation

#### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend will run on http://localhost:8080

#### Frontend
```bash
cd frontend
# Using Python HTTP server
python -m http.server 3000

# Or using any static file server (e.g., Live Server in VS Code)
```
Frontend will be available at http://localhost:3000

## Features
- Course selection and scheduling
- Weekly schedule table generation
- Course suggestions
- Graduation requirements tracking
- Plan saving and PDF export

## Technology Stack
- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Java Spring Boot
- Database: H2 (development), can be changed to MySQL/PostgreSQL
- Build Tool: Maven
