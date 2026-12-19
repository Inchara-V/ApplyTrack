# ApplyTrack

A full-stack job application tracker built with the **MERN stack**
(MongoDB, Express.js, React.js and Node.js). ApplyTrack helps job
seekers organize opportunities, track application progress and manage
their job-search activity from one dashboard.

## Screenshots

### Dashboard
![ApplyTrack Dashboard](docs/screenshots/Screenshot%202026-12-19%20195124.png)

### Add Application
![Add Application](docs/screenshots/Screenshot%202026-12-19%20195146.png)

## Features

-   **Dashboard overview** with counts for total applications,
    applications in progress, interviews and offers.
-   **Application management (CRUD):** create, view, edit and delete job
    applications.
-   **Search:** find applications by company or role.
-   **Status filtering:** narrow the list by application status.
-   **Application details:** record company, role, status, applied date
    and optional notes.
-   **Persistent storage:** application records are stored in MongoDB.
-   **Form validation and feedback:** required fields, loading states,
    empty states and error messages.
-   **Responsive interface:** sidebar navigation, summary cards, filters
    and an application table.

## Technology stack

  -----------------------------------------------------------------------
  Layer                               Technologies
  ----------------------------------- -----------------------------------
  Frontend                            React, Vite, JavaScript, Axios,
                                      React Router, Lucide React

  Backend                             Node.js, Express.js

  Database                            MongoDB Atlas, Mongoose

  Development                         Git, GitHub, Code0 VS Code
                                      extension
  -----------------------------------------------------------------------

## Application architecture

The frontend communicates with the Express REST API. The backend uses
Mongoose models to read and write application records in MongoDB.

``` text
React + Vite frontend
        |
        | Axios / HTTP
        v
Express REST API (Node.js)
        |
        | Mongoose
        v
     MongoDB Atlas
```

### Frontend structure

``` text
client/
└── src/
    ├── app/
    │   └── App.jsx
    ├── components/
    │   ├── ApplicationFilters.jsx
    │   ├── ApplicationForm.jsx
    │   ├── ApplicationTable.jsx
    │   ├── Sidebar.jsx
    │   └── StatsCards.jsx
    ├── hooks/
    │   └── useApplications.js
    ├── pages/
    │   └── DashboardPage.jsx
    ├── services/
    │   └── applicationsApi.js
    ├── App.jsx
    ├── App.css
    └── index.css
```

### Backend structure

``` text
server/
├── config/
│   └── db.js
├── controllers/
│   └── applicationController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── Application.js
├── routes/
│   └── applicationRoutes.js
├── server.js
├── package.json
└── .env                 # local only; do not commit
```

### API endpoints

The application API is mounted at `/api/applications`.

  Method   Endpoint                  Purpose
  -------- ------------------------- -----------------------
  GET      `/api/applications`       Retrieve applications
  POST     `/api/applications`       Create an application
  PUT      `/api/applications/:id`   Update an application
  DELETE   `/api/applications/:id`   Delete an application

## Getting started

### Prerequisites

-   Node.js and npm
-   A MongoDB database (for example, a MongoDB Atlas cluster)
-   Git

### 1. Clone the repository

``` bash
git clone https://github.com/Inchara-V/ApplyTrack.git
cd ApplyTrack
```

### 2. Install backend dependencies

``` bash
cd server
npm install
```

Create a `server/.env` file containing your MongoDB connection string
and server port. Use the exact MongoDB environment-variable name read by
`server/config/db.js`.

Example (replace the placeholder with your own connection string; never
commit real credentials):

``` env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>
PORT=5000
```

If `server/config/db.js` reads a different variable name, use that name
instead of `MONGODB_URI`.

### 3. Start the backend

From the `server` directory:

``` bash
npm run dev
```

The API is configured to run on port `5000` by default. Keep this
terminal running.

### 4. Install frontend dependencies

Open a second terminal at the repository root:

``` bash
cd client
npm install
```

### 5. Start the frontend

``` bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Testing and verification

The following workflows were manually exercised during development:

-   Create job applications.
-   View saved applications.
-   Edit an application's details and status.
-   Delete an application.
-   Search by company or role.
-   Filter by application status.
-   Refresh the browser and confirm saved records remain available.

The frontend ESLint check and production build were also run
successfully during development:

``` bash
npm run lint
npm run build
```

Run those commands from the `client` directory.

> **Testing scope:** These are manual workflow checks and frontend lint/build checks. 
>- Nine backend validation tests passed using Node's built-in test runner.
>- Frontend ESLint and production build checks passed.
>- CRUD, search, filtering and database persistence were manually verified.
>- Live MongoDB integration tests are not automated.
> - Authentication and user-specific data isolation aren't implemented.
>- Frontend API URL is still configured for localhost.
>- Automated end-to-end tests haven't been added.
>- Modal accessibility needs further improvement.
>- Production deployment hasn't been completed.

## Code0 development experience

The required **Code0 VS Code extension** was used during development.
The following activities describe how it contributed and what was
independently checked.

### 1. Frontend architecture planning

-   **Code0 assistance:** Reviewed the dashboard requirements and
    proposed a component-based structure separating the page, sidebar,
    statistics, filters, table, form, API service and custom hook.
-   **Independent verification:** Reviewed the proposed responsibilities
    and data flow to ensure the UI would use a shared application state
    rather than maintain duplicate lists.
-   **Outcome:** Established a modular frontend plan before
    implementation.

### 2. API service and custom React hook

-   **Code0 assistance:** Implemented the Axios API service with GET,
    POST, PUT and DELETE operations, plus a `useApplications` hook for
    application data, loading state, errors and mutations.
-   **Independent verification:** Inspected both files, checked the
    endpoint paths against the backend route design, and ran the
    frontend lint and production build commands.
-   **Outcome:** Created a reusable frontend data layer for application
    CRUD operations.

### 3. Dashboard and application workflows

-   **Code0 assistance:** Implemented the dashboard page and reusable
    components for navigation, statistics, search, status filtering, the
    application table and the add/edit form.
-   **Independent verification:** Started the backend and frontend
    locally and manually tested creating, viewing, editing, deleting,
    searching and filtering application records. Refreshed the browser
    to check persistence.
-   **Outcome:** Delivered a functional dashboard connected to the
    Express API and MongoDB.

### 4. Code review and issue identification

-   **Code0 assistance:** Reviewed the working tree and source code for
    security, validation, API configuration, error handling, date
    handling, accessibility and testing gaps.
-   **Independent verification:** Checked the reported findings against
    the source and Git state, including whether `server/.env` was
    ignored and whether the application files were tracked.
-   **Outcome:** Identified follow-up hardening work, including
    credential hygiene, CORS restrictions, server-side validation, safer
    update fields, API URL configuration and automated tests.

## Known limitations and follow-up work

-   Authentication and per-user data isolation are not implemented. The
    current application is intended as a small single-user assessment
    project, not a multi-user production service.
-   CORS should be restricted to trusted frontend origins before
    deployment.
-   The API base URL should be configured through environment-specific
    settings for deployment rather than relying on a localhost URL.
-   Server-side validation should be strengthened for required fields,
    input types, string lengths and MongoDB IDs; update handlers should
    allow only explicitly supported fields.
-   Automated backend and frontend tests should be added.
-   Modal keyboard accessibility and any decorative controls should be
    reviewed and completed.
-   Production deployment and cross-device verification have not been
    documented here.

## Security

-   Keep `server/.env` out of version control.
-   Do not put MongoDB credentials or other secrets in source code,
    screenshots, issues or this README.
-   If a database credential was ever committed or shared, rotate it in
    MongoDB Atlas.
-   Use a restricted database user and configure CORS and validation
    before exposing the API publicly.

## Screenshots

Add screenshots of the dashboard and application form to a
`docs/screenshots/` directory, then uncomment or update the links below:

``` md
![ApplyTrack dashboard](docs/screenshots/dashboard.png)

![Add application form](docs/screenshots/add-application.png)
```

## Future improvements

-   User authentication and private application workspaces.
-   Automated tests for API routes and frontend workflows.
-   Deployment configuration and environment-specific API URLs.
-   Improved accessibility and keyboard navigation.
-   Additional analytics, reminders and application activity history.

## License

This project was created as a technical assessment. Add a license here
if you intend to distribute or reuse the project under specific terms.
