
# CloudDesk – IT Support Ticket Manager

CloudDesk is a full-stack IT support ticket management application built using the MERN stack. It provides a centralized dashboard for creating, tracking, prioritizing, and managing IT support requests.

Developed as part of the Software Developer Intern technical assessment at Frigga Cloud Labs.

## Problem Statement

Managing IT support requests through emails, messages, or spreadsheets can lead to missed requests, inefficient prioritization, and difficulty in tracking issue resolution.

CloudDesk addresses this problem by providing a centralized and user-friendly ticket management platform.

## Features

- Create, view, update, and delete support tickets.
- Assign Low, Medium, or High priority.
- Track Open, In Progress, and Resolved tickets.
- Search tickets by title and description.
- Filter tickets by priority and status.
- Client-side and server-side validation.
- Centralized API error handling.
- Error recovery with retry functionality.
- Confirmation before ticket deletion.
- Responsive user interface.
- Persistent storage using MongoDB Atlas.
- Automatic creation and update timestamps.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Integration | Axios |
| Icons | Lucide React |
| API Testing | Postman |
| Code Quality | ESLint |
| Version Control | Git and GitHub |
| AI Development Tool | Code0 VS Code Extension |

## Application Architecture

CloudDesk follows a modular client-server architecture.

```text
React Frontend
      |
      | Axios HTTP Requests
      |
Express.js REST API
      |
Routes and Controllers
      |
Mongoose Model
      |
MongoDB Atlas
```

The frontend handles user interactions and application state. The backend manages API requests, validation, business logic, and database operations.

## Project Structure

```text
CloudDesk/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── ticketController.js
│   │   ├── middleware/
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   └── Ticket.js
│   │   ├── routes/
│   │   │   └── ticketRoutes.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TicketFilters.jsx
│   │   │   ├── TicketForm.jsx
│   │   │   └── TicketList.jsx
│   │   ├── Pages/
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── ticketService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── screenshots/
│   ├── dashboard.jpeg
│   ├── create-ticket.jpeg
│   └── search-filter.jpeg
├── .gitignore
└── README.md
```

## Application Workflow

1. The user opens the support dashboard.
2. Existing tickets are retrieved from MongoDB.
3. The user creates a ticket by providing its title, description, priority, and status.
4. Input is validated before storing the ticket.
5. The user can search, filter, edit, or delete tickets.
6. The dashboard refreshes after successful operations.
7. If the backend becomes unavailable, an error message and retry option are displayed.

## Application Screenshots

### Support Dashboard

![CloudDesk Dashboard](screenshots/dashboard.jpeg)

### Create Ticket

![Create Ticket Form](screenshots/create-ticket.jpeg)

### Search and Filtering

![Search and Filtering](screenshots/search-filter.jpeg)

## Setup and Installation

### Prerequisites

- Node.js 22.14.0 or a compatible newer version
- npm
- Git
- MongoDB Atlas account and database cluster

### Step 1: Clone the Repository

```bash
git clone https://github.com/prayapti/CloudDesk.git
cd CloudDesk
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string.

Ensure that your database user has the required permissions and your IP address is allowed in MongoDB Atlas Network Access.

Start the backend server:

```bash
node src/index.js
```

Backend URL:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

The Vite development proxy forwards API requests to the backend server running on port 5000.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check API availability |
| GET | /api/tickets | Retrieve all tickets |
| GET | /api/tickets/:id | Retrieve a specific ticket |
| POST | /api/tickets | Create a new ticket |
| PUT | /api/tickets/:id | Update an existing ticket |
| DELETE | /api/tickets/:id | Delete a ticket |

### Search and Filtering

The ticket retrieval endpoint supports optional query parameters:

- `search`: Search by title or description.
- `priority`: Low, Medium, or High.
- `status`: Open, In Progress, or Resolved.

Example:

```text
GET /api/tickets?priority=High&status=Open
```

### Sample Request Body

```json
{
  "title": "Unable to connect to office WiFi",
  "description": "The laptop cannot connect to the office network.",
  "priority": "High",
  "status": "Open"
}
```

## Database Schema

| Field | Type | Validation / Default |
|---|---|---|
| title | String | Required, maximum 150 characters |
| description | String | Required, maximum 2000 characters |
| priority | String | Low, Medium, High; default Medium |
| status | String | Open, In Progress, Resolved; default Open |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

## Validation and Error Handling

- Required field validation.
- Title and description length restrictions.
- Priority and status enumeration validation.
- Empty request body handling.
- Invalid ticket ID handling.
- Invalid JSON request handling.
- Ticket not found responses.
- Centralized backend error middleware.
- Frontend loading and error states.
- Retry functionality for failed ticket retrieval.
- Confirmation before ticket deletion.

Database credentials are managed through environment variables and excluded from version control.

## Testing and Debugging

The application was tested manually using Postman and browser-based testing.

| Test Scenario | Result |
|---|---|
| MongoDB database connection | Passed |
| Retrieve all tickets | Passed |
| Retrieve ticket by ID | Passed |
| Create a ticket | Passed |
| Update ticket details and status | Passed |
| Delete a ticket | Passed |
| Delete confirmation | Passed |
| Search functionality | Passed |
| Priority and status filtering | Passed |
| Frontend form validation | Passed |
| Backend unavailable error display | Passed |
| Recovery using retry functionality | Passed |
| Responsive layout | Passed |
| ESLint code quality check | Passed |
| Production build | Passed |

### Issues Identified and Resolved

**Database authentication issue**

Resolved by reviewing the MongoDB connection string and database credentials.

**Missing request body**

An API request without a request body initially caused a server error. The controller was improved to check for missing or empty request bodies before accessing their properties.

**Frontend dependency issue**

A frontend rendering issue was resolved by installing Axios and Lucide React within the correct frontend directory.

### Code Quality Check

```bash
cd frontend
npm run lint
```

Result: Completed without reported errors or warnings.

### Production Build

```bash
npm run build
```

Result: Successfully generated the production build.

## AI Development Experience – Code0

The Code0 VS Code extension was used during development to explore implementation approaches, generate initial suggestions, and improve application architecture.

Extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

The suggestions were independently reviewed and adapted according to the project requirements rather than being accepted without verification.

### Activity 1: Backend Architecture Planning

**How Code0 helped:**

Code0 suggested a modular backend structure containing configuration, models, controllers, routes, middleware, and utility directories. It also suggested additional API endpoints and optional pagination.

**Independent verification and improvements:**

I reviewed the proposed architecture and selected only the components required for the application. Unnecessary models, utility abstractions, and redundant endpoints were excluded.

Search and filtering were implemented using query parameters on the existing ticket retrieval endpoint.

**Final outcome:**

A simple, modular, and maintainable Express.js backend architecture.

### Activity 2: MongoDB Database Integration

**How Code0 helped:**

Code0 assisted in generating a MongoDB connection module using Mongoose and environment variables.

**Independent verification and improvements:**

I reviewed the suggested connection logic, configured dotenv, and ensured that the Express server started only after establishing a successful database connection.

I configured MongoDB Atlas and resolved an authentication issue by reviewing the database credentials and connection string.

**Final outcome:**

Successful MongoDB Atlas integration with environment-based configuration and verified API connectivity.

### Activity 3: Ticket Model and Schema Development

**How Code0 helped:**

Code0 suggested a Mongoose schema containing ticket fields, validation rules, default values, and automatic timestamps.

**Independent verification and improvements:**

I reviewed the generated schema, added meaningful validation messages, and simplified the model export.

I also reviewed how Mongoose default values work and ensured that the schema matched the application requirements.

**Final outcome:**

A structured ticket model with required fields, length restrictions, enumeration validation, default values, and automatic timestamps.

### Activity 4: React Frontend and API Integration

**How Code0 helped:**

Code0 suggested a React component architecture, Axios-based API service, form validation, and Vite proxy configuration.

**Independent verification and improvements:**

I simplified the proposed Context API architecture by managing application state within the dashboard component.

I corrected the suggested search query parameter to match the backend API, retained the React plugin in the Vite configuration, and implemented reusable components for ticket forms, filters, and ticket listing.

Frontend-backend communication was verified through manual testing.

**Final outcome:**

A functional React dashboard supporting ticket creation, retrieval, editing, deletion, searching, filtering, and error handling.

### Overall AI Development Learning

Code0 helped accelerate development and explore alternative implementation approaches.

The development process also involved reviewing generated suggestions, making architectural decisions, resolving integration issues, and verifying application functionality.

This experience reinforced the importance of understanding AI-generated code and independently validating its behavior.

## Known Limitations

- The application is designed as a single-user demonstration without authentication or role-based access control.
- Pagination is not implemented because the application is intended for a small ticket dataset.
- Testing was primarily manual; a comprehensive automated test suite is not included.
- Exhaustive negative API testing has not been completed.
- Production hosting and deployment-specific API configuration are outside the current scope.

## Future Enhancements

- User authentication and authorization.
- Ticket assignment to support team members.
- Pagination for larger datasets.
- Ticket history and activity logs.
- Automated unit and integration testing.

## Developer

**Prayapti Patil**

GitHub: https://github.com/prayapti

Developed for the Frigga Cloud Labs Software Developer Intern Technical Assessment.
