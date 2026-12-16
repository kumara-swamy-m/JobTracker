# JobTrack: Job Application Tracker

A full-stack MERN application that helps job seekers log, track and manage their job applications in one place.

## Problem
Job seekers apply to many companies and lose track of where they applied, what stage each application is at, and what to follow up on. JobTrack gives them one dashboard to manage this.

## Features
- Add, edit and delete job applications (company, role, status, applied date, location, job link, notes)
- Filter by status (Applied, Interview, Offer, Rejected) and search by company or role
- Dashboard with a count of applications per status
- Server-side validation and centralized error handling (400, 404, 500)
- Client-side form validation, loading states and error messages
- Delete confirmation, responsive UI

## Tech Stack
- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Tools:** [Jest, Supertest, Postman, Git/GitHub]

## Architecture
```
JobTracker/
├── client/                 # React frontend
│   └── src/ (components, services/api.js, ...)
├── server/                 # Express backend
│   └── src/ (config, models, controllers, routes, middleware, app.js, server.js)
└── README.md
```
**Request flow:** React form → Axios service (`api.js`) → Express route (validation) → controller → Mongoose model → MongoDB → JSON response → React state update. Errors thrown anywhere are passed to a central error-handling middleware that returns a consistent `{ success: false, message }` response.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/applications | Create application |
| GET | /api/applications | List (supports `?status=` and `?search=`) |
| GET | /api/applications/:id | Get one |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |
| GET | /api/applications/stats | Count per status |

## Setup and Installation
Prerequisites: Node.js 18+, MongoDB (local or Atlas)

```bash
git clone https://github.com/kumara-swamy-m/[repo-name].git
cd [repo-name]

# Backend
cd server
npm install
cp .env.example .env      # set MONGO_URI and PORT

# Frontend
cd ../client
npm install
cp .env.example .env      # set VITE_API_URL (e.g. http://localhost:5000/api)
```

## Running the Application
```bash
# Terminal 1: backend
cd server && npm run dev

# Terminal 2: frontend
cd client && npm run dev
```
Open the URL shown by Vite (usually http://localhost:5173).

## Testing
[Describe what you actually did. Examples:]
- Manually tested all CRUD operations through the UI
- Tested API endpoints in Postman, including missing fields (400), invalid ObjectId (400) and unknown id (404)
- Verified stored documents in MongoDB Compass
- [If done: automated tests: `cd server && npm test` → X tests passing]



Demo: [link, or remove this line]

## AI Development Experience

### Tools used
- **Antigravity:** generated the initial project scaffold from a detailed prompt.
- **Code0:** [see below]

### Code0 usage

### Code0 Tasks

**1. Code Understanding – Request Flow Analysis**

**Asked:** Explain the complete request flow for creating an application, from the React form to MongoDB, including API communication and centralized error handling.

**How it helped:** Code0 explained the responsibilities of React components, Axios services, Express routes, controllers, Mongoose models, and the error-handling middleware.

**Verified:** Traced the request using temporary console logs in the controller and tested the API using Postman.

**Outcome:** Understood the complete request lifecycle, how application data is validated and stored in MongoDB, and how errors are propagated and handled centrally.

**2. API Testing – Jest and Supertest**

**Asked:** Generate automated API tests for creating, listing, filtering, retrieving, updating, and deleting applications, including invalid ObjectIds and missing required fields, using Jest, Supertest, and MongoDB Memory Server.

**How it helped:** Code0 provided a structured test suite covering normal API operations, edge cases, and error responses.

**Verified:** Reviewed the generated test cases and executed the API test suite against an isolated in-memory MongoDB database.

**Outcome:** Improved API reliability by identifying issues in request handling, response validation, and error scenarios. Added automated tests to make future changes easier to verify.

**3. Validation and Edge-Case Review**

**Asked:** Review the Application model and API validation logic to identify missing edge cases, including empty strings, whitespace-only values, excessively long inputs, invalid URLs, and future dates.

**How it helped:** Code0 highlighted potential validation gaps and recommended additional checks at the API and model levels.

**Verified:** Reviewed validation behavior for empty fields, invalid URLs, and whitespace-only inputs through API requests.

**Outcome:** Improved input validation to reject invalid application data, provide meaningful error messages, and maintain better data consistency in MongoDB.




## Known Limitations
- No authentication or multi-user support
- No pagination for large lists
- [Limited/no automated frontend tests]
- Not deployed (runs locally)
- [Add any real bug you noticed]

## Author
Kumara Swamy M
