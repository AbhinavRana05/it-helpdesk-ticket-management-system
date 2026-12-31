# IT Helpdesk Ticket Management System

A full-stack IT Helpdesk Ticket Management System built using **Java, Spring Boot, React and MySQL**.

The application helps IT support teams manage support tickets, assign agents, monitor SLA deadlines, track ticket activities and analyze support operations through an interactive dashboard.

**Live Application:** [Open HelpDesk](https://it-helpdesk-ticket-management-system-d1al-6bdcyjniw.vercel.app/)

**Backend API:** [Railway Backend](https://it-helpdesk-ticket-management-system-production.up.railway.app/)

**GitHub Repository:** [it-helpdesk-ticket-management-system](https://github.com/AbhinavRana05/it-helpdesk-ticket-management-system)

---

## Features

### 1. Dashboard & Analytics
- Real-time ticket statistics.
- Ticket status overview.
- Priority distribution charts.
- Resolution percentage.
- Recent ticket overview.
- Separate dashboards for ADMIN and AGENT users.
- Personal assigned-ticket statistics for agents.

### 2. Ticket Management
- Create new support tickets.
- View all active tickets.
- Search tickets by title, description or ID.
- Filter tickets by status and priority.
- Edit ticket information.
- Soft delete tickets.
- Assign tickets to support agents.
- Update ticket status.
- View complete ticket activity history.
- Pagination and sorting.

### 3. Agent Management
- Create support agents.
- View registered agents.
- Edit agent information.
- Delete agents.
- Track assigned ticket counts.
- View tickets assigned to individual agents.
- Retrieve the authenticated agent's own profile.

### 4. SLA Management
- Automatic SLA deadline calculation based on ticket priority.
- Scheduled SLA monitoring.
- SLA breach identification.
- SLA status tracking.
- Configurable scheduler execution interval of 60 seconds.
- Scheduler can be enabled or disabled using the `APP_SLA_SCHEDULER_ENABLED` environment variable.

**Production Note:** The SLA scheduler is currently disabled in the production environment.

| Priority | SLA Target |
|---|---:|
| Critical | 2 Hours |
| High | 8 Hours |
| Medium | 24 Hours |
| Low | 48 Hours |

### 5. Authentication & Security
- JWT-based authentication.
- Secure password storage using BCrypt.
- Role-based authorization.
- ADMIN and AGENT roles.
- Protected REST API endpoints.
- Agent access restricted to their own profile and assigned tickets.
- Stateless Spring Security configuration.
- CORS configuration for frontend-backend communication.

### 6. Role-Based Access

**ADMIN**
- Access the complete dashboard.
- Manage all support tickets.
- Create, edit and delete tickets.
- Assign tickets to agents.
- Manage agent accounts.
- Access reports and analytics.
- View ticket history.

**AGENT**
- Access a personal dashboard.
- View assigned tickets.
- Update the status of assigned tickets.
- View assigned ticket details and history.
- Access only their own agent profile.
- Cannot access administrator-only management features.

### 7. Additional Features
- Help Center.
- Application Settings.
- Global exception handling.
- Input validation.
- REST API integration.
- Soft deletion and ticket history tracking.

---

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Spring Security
- JWT
- MySQL
- Maven
- REST APIs

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Recharts
- Lucide React

### Tools & Deployment
- IntelliJ IDEA
- Postman
- MySQL Workbench
- Git
- GitHub
- Railway
- Vercel

---

## Project Architecture

The application uses a three-tier deployment architecture:

1. **Frontend:** React application deployed on Vercel.
2. **Backend:** Spring Boot REST API deployed on Railway.
3. **Database:** MySQL hosted on Railway.

The React frontend communicates with the Spring Boot backend through REST APIs. Protected requests use JWT Bearer authentication.

---

## Project Structure

```text
ticket-management-system/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── src/
│   ├── main/
│   │   ├── java/com/helpdesk/ticketmanagement/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   ├── entity/
│   │   │   ├── enums/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   ├── scheduler/
│   │   │   ├── service/
│   │   │   └── util/
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│
├── pom.xml
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Java JDK compatible with the version configured in `pom.xml`.
- MySQL Server.
- Node.js and npm.
- Git.
- IntelliJ IDEA or another suitable IDE.

### 1. Clone the Repository

```bash
git clone https://github.com/AbhinavRana05/it-helpdesk-ticket-management-system.git
```

Navigate into the project:

```bash
cd it-helpdesk-ticket-management-system
```

### 2. Configure MySQL

Open MySQL Workbench and execute:

```sql
CREATE DATABASE ticket_management;
```

### 3. Configure Backend Environment Variables

Configure the following variables in your IntelliJ Run Configuration:

```text
DB_URL=jdbc:mysql://localhost:3306/ticket_management
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
APP_JWT_SECRET=your_secure_jwt_secret
```

Use the property names expected by your `application.properties`.

Do not commit actual database passwords, JWT secrets or other credentials to GitHub.

### 4. Run the Spring Boot Backend

Open the main project in IntelliJ IDEA.

Run:

```text
TicketManagementSystemApplication.java
```

The backend starts at:

```text
http://localhost:8080
```

### 5. Configure the React Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Do not commit `.env.local` to GitHub.

### 6. Run the React Frontend

Start the Vite development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## API Endpoints

All protected endpoints require JWT Bearer authentication unless otherwise specified.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/login` | Authenticate user | Public |


### Tickets API

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/tickets` | Create a ticket | ADMIN |
| GET | `/api/tickets` | Get all active tickets | ADMIN |
| GET | `/api/tickets/{id}` | Get ticket by ID | ADMIN / Assigned AGENT |
| PUT | `/api/tickets/{id}` | Update ticket details | ADMIN |
| DELETE | `/api/tickets/{id}` | Soft delete ticket | ADMIN |
| PUT | `/api/tickets/{id}/assign/{agentId}` | Assign ticket to agent | ADMIN |
| PUT | `/api/tickets/{id}/status` | Update ticket status | ADMIN / Assigned AGENT |
| GET | `/api/tickets/status/{status}` | Filter tickets by status | ADMIN |
| GET | `/api/tickets/priority/{priority}` | Filter tickets by priority | ADMIN |
| GET | `/api/tickets/search?title={title}` | Search tickets by title | ADMIN |
| GET | `/api/tickets/filter` | Filter tickets by title, status and priority | ADMIN |
| GET | `/api/tickets/page` | Get paginated tickets | ADMIN |
| GET | `/api/tickets/agent/{agentId}` | Get tickets by agent ID | ADMIN / Own AGENT |
| GET | `/api/tickets/sla/breached` | Get breached tickets | ADMIN |
| GET | `/api/tickets/{id}/sla-status` | Get individual ticket SLA status | ADMIN / Assigned AGENT |
| GET | `/api/tickets/sla-status/{slaStatus}` | Filter tickets by SLA status | ADMIN |
| GET | `/api/tickets/dashboard` | Dashboard statistics | ADMIN |
| GET | `/api/tickets/dashboard/agents` | Agent ticket analytics | ADMIN |
| GET | `/api/tickets/dashboard/priorities` | Priority analytics | ADMIN |
| GET | `/api/tickets/dashboard/departments` | Department analytics | ADMIN |
| GET | `/api/tickets/{id}/history` | Get ticket activity history | ADMIN / Assigned AGENT |


### Agents

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/agents` | Get all agents | ADMIN |
| GET | `/api/agents/{agentId}/tickets` | Get assigned tickets | AGENT |
| GET | `/api/agents/{id}` | Get agent by ID | ADMIN / Own AGENT |
| POST | `/api/agents` | Create agent | ADMIN |
| PUT | `/api/agents/{id}` | Update agent | ADMIN |
| DELETE | `/api/agents/{id}` | Delete agent | ADMIN |
| GET | `/api/agents/{agentId}/tickets` | Get assigned tickets | ADMIN / Own AGENT |

### Dashboard & Analytics

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/tickets/dashboard` | Dashboard statistics | ADMIN |
| GET | `/api/tickets/dashboard/agents` | Agent ticket analytics | ADMIN |
| GET | `/api/tickets/dashboard/priorities` | Priority statistics | ADMIN |
| GET | `/api/tickets/dashboard/departments` | Department statistics | ADMIN |

---

## Database

**Database:** MySQL

### Main Entities
- `Ticket`
- `Agent`
- `TicketHistory`
- `AppUser`

### Key Database Features
- Relational mapping using JPA and Hibernate.
- Agent-to-ticket assignment.
- Ticket history tracking.
- Soft deletion.
- User authentication and role management.
- SLA timestamp and status tracking.

Hibernate is configured to manage database schema changes according to the application's JPA configuration.

---

## Production Deployment

The application is deployed using Vercel and Railway.

### Frontend — Vercel

[Open Live HelpDesk Application](https://it-helpdesk-ticket-management-system-d1al-6bdcyjniw.vercel.app/)

### Backend — Railway

[Open Backend Service](https://it-helpdesk-ticket-management-system-production.up.railway.app/)

### Database — Railway

Production MySQL database hosted through Railway.

The production frontend communicates with the backend using the configured `VITE_API_BASE_URL` environment variable.

---

## Application Screenshots

Add screenshots of your deployed application in the following directory:

```text
docs/screenshots/
```

Suggested screenshots:

### 1. ADMIN Dashboard

![ADMIN Dashboard](docs/screenshots/Dashboard.png)

### 2. Ticket Management

![Ticket Management](docs/screenshots/Tickets.png)

### 3. Agent Management

![Agent Management](docs/screenshots/Agents.png)

### 4. Reports & Analytics

![Reports & Analytics](docs/screenshots/Reports.png)

### 5. AGENT Dashboard

![AGENT Dashboard](docs/screenshots/Agent-Dashboard.png)

### 6. Login Page

![Login Page](docs/screenshots/Login.png)

The frontend uses a consistent design palette:

- Powder Blue
- Soft Lavender
- White
- Warm Sunset Peach

---

## Future Improvements

- Automated unit and integration testing.
- Advanced reporting and analytics.
- Enhanced notification functionality.
- Further responsive design improvements.
- Additional monitoring and operational features.

---

## Author

**Abhinav Rana**

GitHub: [AbhinavRana05](https://github.com/AbhinavRana05)

Project Repository: [IT Helpdesk Ticket Management System](https://github.com/AbhinavRana05/it-helpdesk-ticket-management-system)

---

If you find this project useful, feel free to explore the repository.
