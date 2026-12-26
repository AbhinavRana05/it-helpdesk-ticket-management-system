# IT Helpdesk Ticket Management System

A full-stack IT Helpdesk Ticket Management System built using Java, Spring Boot, React and MySQL.

This application helps IT support teams manage support tickets, assign agents, monitor SLA deadlines, track ticket activities and analyze support operations through an interactive dashboard.

## Features

### Dashboard
- Real-time ticket statistics
- Ticket status overview
- Priority distribution chart
- Resolution percentage
- Recent tickets overview

### Ticket Management
- Create new support tickets
- View all active tickets
- Search tickets by title, description or ID
- Filter tickets by status and priority
- Edit ticket information
- Soft delete tickets
- Assign tickets to support agents
- Update ticket status directly
- View complete ticket activity history

### Agent Management
- Create support agents
- View registered agents
- Edit agent information
- Delete agents
- Track assigned ticket counts
- View tickets assigned to individual agents

### SLA Management
- Automatic SLA deadline calculation
- Scheduled SLA monitoring
- Breached ticket identification
- SLA status tracking

### Reports & Analytics
- Ticket status distribution
- Priority distribution
- Department workload
- Resolution performance

### Additional Features
- Help Center
- Application Settings
- REST API integration
- Global exception handling
- Input validation

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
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

### Tools
- IntelliJ IDEA
- Postman
- MySQL Workbench
- Git
- GitHub

## Project Structure

```text
ticket-management-system/
│
├── frontend/
│   ├── public/
│   └── src/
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

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Java JDK compatible with the version configured in pom.xml
- MySQL Server
- Node.js and npm
- Git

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

The backend uses environment variables for database configuration.

Set the following variables in your IntelliJ Run Configuration:

```text
DB_URL=jdbc:mysql://localhost:3306/ticket_management
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

Do not commit actual database passwords or credentials to GitHub.

### 4. Run the Spring Boot Backend

Open the project in IntelliJ IDEA.

Run:

```text
TicketManagementSystemApplication.java
```

The backend starts at:

```text
http://localhost:8080
```

### 5. Run the React Frontend

Open a separate terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## API Endpoints

### Tickets

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tickets | Get all active tickets |
| GET | /api/tickets/{id} | Get ticket by ID |
| POST | /api/tickets | Create ticket |
| PUT | /api/tickets/{id} | Update ticket |
| DELETE | /api/tickets/{id} | Soft delete ticket |
| PUT | /api/tickets/{id}/status | Update ticket status |
| PUT | /api/tickets/{ticketId}/assign/{agentId} | Assign agent |
| GET | /api/tickets/{ticketId}/history | Get ticket history |

### Agents

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/agents | Get all agents |
| GET | /api/agents/{id} | Get agent by ID |
| POST | /api/agents | Create agent |
| PUT | /api/agents/{id} | Update agent |
| DELETE | /api/agents/{id} | Delete agent |
| GET | /api/agents/{agentId}/tickets | Get assigned tickets |

### Dashboard and Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tickets/dashboard | Dashboard statistics |
| GET | /api/tickets/dashboard/priorities | Priority statistics |
| GET | /api/tickets/dashboard/departments | Department statistics |

## SLA Policies

| Priority | SLA Target |
|---|---|
| Critical | 2 Hours |
| High | 8 Hours |
| Medium | 24 Hours |
| Low | 48 Hours |

SLA status is monitored automatically through a scheduled backend task.

## Database

Database: MySQL

Main entities:

- Ticket
- Agent
- TicketHistory

Hibernate is configured to update the database schema automatically.

## Application UI



## Application Screenshots

### 1. Dashboard
![Dashboard](docs/screenshots/Dashboard.png)

### 2. Tickets Management
![Tickets Management](docs/screenshots/Tickets.png)

### 3. Agent Management
![Agent Management](docs/screenshots/Agents.png)

### 4. Reports & Analytics
![Reports & Analytics](docs/screenshots/Reports.png)

### 5. Settings
![Settings](docs/screenshots/Settings.png)


The frontend uses a consistent color palette:

- Powder Blue
- Soft Lavender
- White
- Warm Sunset Peach

## Future Improvements

- User authentication and role-based authorization
- Improved responsive design
- Advanced analytics and reporting
- Production deployment
- Automated testing

## Author

**Abhinav Rana**

GitHub: https://github.com/AbhinavRana05

---

If you find this project useful, feel free to explore the repository.
