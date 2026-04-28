# Rapid Crisis Response

## 1. Project Overview

Rapid Crisis Response is a beginner-friendly full-stack web app for hospitality venues such as hotels, resorts, restaurants, and event spaces. It helps staff and managers quickly report emergencies, track live crisis status, and keep response teams aligned in one shared place.

This app is useful because hospitality emergencies can escalate quickly. A single dashboard makes it easier to collect details, reduce confusion, and coordinate action without relying on scattered calls or messages.

Key features:
- User registration and login with JWT authentication
- Create, view, update, and delete crisis incidents
- Status tracking for each incident
- Optional incident image upload
- Search and filter for faster incident review

Target users:
- Hotel staff
- Venue managers
- Security teams
- Emergency coordinators in hospitality environments

## 2. Tech Stack

Frontend:
- React with Vite
- React Router DOM
- Tailwind CSS
- Axios

Backend:
- Node.js
- Express.js
- JWT for authentication
- bcryptjs for password hashing
- Multer for optional image uploads

Temporary storage method:
- JSON files inside `server/data`
- Uploaded images stored in `server/uploads`

## 3. Folder Structure

```text
project-root/
|
|-- client/
|   |-- index.html
|   |-- package.json
|   |-- postcss.config.js
|   |-- tailwind.config.js
|   |-- vite.config.js
|   `-- src/
|       |-- api/
|       |   `-- api.js
|       |-- components/
|       |   |-- IncidentCard.jsx
|       |   |-- IncidentForm.jsx
|       |   |-- Navbar.jsx
|       |   `-- ProtectedRoute.jsx
|       |-- pages/
|       |   |-- CreateIncidentPage.jsx
|       |   |-- DashboardPage.jsx
|       |   |-- IncidentDetailsPage.jsx
|       |   |-- IncidentsPage.jsx
|       |   |-- LoginPage.jsx
|       |   `-- RegisterPage.jsx
|       |-- App.jsx
|       |-- index.css
|       `-- main.jsx
|
|-- server/
|   |-- controllers/
|   |   |-- authController.js
|   |   `-- incidentController.js
|   |-- data/
|   |   |-- fileHelpers.js
|   |   |-- incidents.json
|   |   `-- users.json
|   |-- middleware/
|   |   |-- authMiddleware.js
|   |   `-- uploadMiddleware.js
|   |-- routes/
|   |   |-- authRoutes.js
|   |   `-- incidentRoutes.js
|   |-- uploads/
|   |   `-- .gitkeep
|   |-- .env
|   |-- package.json
|   `-- server.js
|
`-- README.md
```

## 4. Features Implementation

### Authentication

- Register a new user with name, email, password, and role
- Login with email and password
- Protect incident routes using JWT
- Save users temporarily inside `server/data/users.json`

### Core Feature

The main app entity is an incident report.

- Create incident report
- View all incidents
- View one incident by ID
- Update incident details and status
- Delete incident
- Use a status system:
  - `Reported`
  - `In Progress`
  - `Resolved`

### Optional Features

- Upload an image with Multer
- Search incidents
- Filter incidents by status

## 5. Temporary Data Storage

This project does not use a database.

User fields:
- `id`
- `name`
- `email`
- `password`
- `role`

Incident fields:
- `id`
- `title`
- `description`
- `category`
- `location`
- `priority`
- `status`
- `contactName`
- `contactPhone`
- `image`
- `createdBy`
- `createdByName`
- `createdByRole`
- `createdAt`
- `updatedAt`

How storage works:
- Users are stored in `server/data/users.json`
- Incidents are stored in `server/data/incidents.json`
- Images are stored in `server/uploads`

Important note:
- Because this app uses JSON files instead of a real database, it is only meant for learning and small demos.
- JSON data usually stays after a server restart because it is saved to files.
- If you switch to pure in-memory arrays later, data would reset when the server restarts.

## 6. Backend Code

### `server/server.js`

Starts the Express server, enables CORS, parses JSON, exposes uploads, and loads the routes.

### Routes

- `server/routes/authRoutes.js`
- `server/routes/incidentRoutes.js`

### Controllers

- `server/controllers/authController.js`
- `server/controllers/incidentController.js`

### Middleware

- `server/middleware/authMiddleware.js`
- `server/middleware/uploadMiddleware.js`

### Temporary data files

- `server/data/users.json`
- `server/data/incidents.json`
- `server/data/fileHelpers.js`

All backend code is already included in this project folder.

## 7. Frontend Code

Pages:
- Login page
- Register page
- Dashboard page
- Create incident page
- Incident list page
- Incident details page

Components:
- Navbar
- Incident form
- Incident card
- Protected route

Frontend tools:
- Tailwind CSS for styling
- Axios for API calls
- React Router DOM for page navigation

All frontend code is already included in the `client` folder.

## 8. Authentication Flow

How JWT works:
- After registration or login, the backend creates a token using the user ID and a secret key.
- That token is sent back to the frontend.

How token is stored:
- The frontend saves the login response in `localStorage` under the key `auth`.

How protected routes work:
- The React `ProtectedRoute` component checks if `auth` exists in `localStorage`.
- If not, the user is redirected to the login page.

How backend verifies token:
- Axios sends the token in the `Authorization` header.
- The Express auth middleware reads the token, verifies it with `JWT_SECRET`, and finds the user from `users.json`.

## 9. Installation Commands

Backend:

```bash
cd server
npm init -y
npm install express cors dotenv bcryptjs jsonwebtoken multer nodemon
```

Frontend:

```bash
cd client
npm create vite@latest . -- --template react
npm install
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Note:
- This project already includes the file structure and package files.
- You mainly need to run `npm install` inside both `server` and `client`.

## 10. Run Commands

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Package scripts:

Server:
- `npm run dev` starts nodemon
- `npm start` starts Node normally

Client:
- `npm run dev` starts Vite
- `npm run build` builds production files
- `npm run preview` previews the build

## 11. Environment Variables

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
JWT_SECRET=your_secret_key
```

This file is already included in the project.

## 12. README Guide

This README includes:
- Project description
- Features
- Tech stack
- Setup steps
- API endpoints
- Storage explanation
- Testing steps
- Future improvements

## 13. How to Test

1. Open a terminal for the backend and run:

```bash
cd server
npm install
npm run dev
```

2. Open another terminal for the frontend and run:

```bash
cd client
npm install
npm run dev
```

3. Visit the frontend URL shown by Vite, usually `http://localhost:5173`

4. Register a new user

5. Login if needed

6. Create a new incident report

7. Open the incident list page

8. Open one incident's details page

9. Edit the incident status or details

10. Delete the incident if needed

## 14. Beginner Notes

Which file to read first:
- Start with `server/server.js`
- Then read `client/src/App.jsx`

How frontend connects to backend:
- `client/src/api/api.js` creates a reusable Axios instance
- It sends requests to `http://localhost:5000/api`

How Express routes work:
- Routes receive the request
- Routes call controller functions
- Controllers contain the main logic

How JWT protects routes:
- The frontend sends the token in the request header
- The backend checks the token before allowing access

Why no database is used:
- This project is meant to stay simple for beginners
- JSON files are easier to understand than setting up MongoDB right away

Common errors and fixes:
- If you get `Network Error`, make sure the backend is running on port `5000`
- If the frontend is blank, make sure the client dependencies are installed
- If login fails, confirm the user exists in `server/data/users.json`
- If image upload fails, use `jpg`, `jpeg`, `png`, or `webp`
- If token errors happen, clear `localStorage` and log in again

## 15. Future Improvements

- Add MongoDB later for real persistent storage
- Add Socket.IO for real-time crisis updates
- Deploy the frontend on Vercel
- Deploy the backend on Render
- Add SMS or email notifications
- Add AI-based incident summaries or triage suggestions
- Add a mobile app for field staff
- Add role-based dashboards for guests, staff, and responders

## API Endpoints

Authentication:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Incidents:
- `GET /api/incidents`
- `GET /api/incidents/:id`
- `POST /api/incidents`
- `PUT /api/incidents/:id`
- `DELETE /api/incidents/:id`

## Final Notes

This project is intentionally simple. It is designed to help beginners learn how a frontend and backend talk to each other, how JWT authentication works, and how CRUD features are built without adding database complexity too early.
