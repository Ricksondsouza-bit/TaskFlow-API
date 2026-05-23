# TaskFlow API

TaskFlow API is a full-stack task management application with a REST API backend and a React frontend. Users can register, log in, receive a JWT token, and manage their own tasks from a protected dashboard.

## Tech Stack

Backend:

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- bcryptjs password hashing
- express-validator
- dotenv
- cors
- helmet
- morgan

Frontend:

- React.js
- Vite
- React Router
- Axios
- localStorage for JWT storage

## Project Structure

```text
taskflow-api/
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middleware/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- validators/
|   |   `-- index.js
|   |-- .env
|   |-- .env.example
|   |-- package.json
|   `-- swagger.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- styles.css
|   |-- package.json
|   |-- .env.example
|   `-- index.html
`-- README.md
```

## Environment Variables

Create a `.env` file inside `backend/`. You can copy it from `backend/.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow_api
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

Create a `.env` file inside `frontend/`. You can copy it from `frontend/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

For PowerShell on Windows, use `npm.cmd install` if `npm install` is blocked by execution policy.

## How To Run

Start MongoDB locally first, then run the backend:

```bash
cd backend
npm run dev
```

Run the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

Frontend runs on:

```text
http://localhost:5173
```

## API Documentation

Swagger/OpenAPI documentation is included at:

```text
backend/swagger.json
```

You can import this file into tools such as Swagger Editor, Postman, or Hoppscotch to test the API endpoints.

## API Endpoints

Auth:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/auth/me
```

Tasks:

```text
POST   /api/v1/tasks
GET    /api/v1/tasks
GET    /api/v1/tasks/:id
PUT    /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
```

Admin:

```text
GET /api/v1/tasks/admin/all
```

Health:

```text
GET /health
```

## Authentication

Task routes are protected. Send the JWT token in the request header:

```text
Authorization: Bearer <token>
```

The frontend stores the JWT in `localStorage` as `taskflow_token`.

## Frontend Features

- Register page with name, email, and password
- Login page with email and password
- Protected dashboard route
- Add, edit, delete, and list tasks
- Success and error messages from API responses
- JWT stored in browser `localStorage`

## Security Features

- Password hashing with bcrypt
- JWT authentication middleware
- Role-based admin/user middleware
- Input validation with express-validator
- Input sanitization for MongoDB query injection protection
- Helmet security headers
- CORS configured for frontend origin
- Rate limiting on API requests

## Scalability Note

The project uses a modular backend structure with separate folders for routes, controllers, models, middleware, validators, and config. This makes it easier to add new modules such as notes, projects, teams, or notifications without changing existing task/auth code.

For production scalability, the API can be deployed behind a load balancer, MongoDB can be hosted on MongoDB Atlas with replica sets, and Redis can be added for caching frequently accessed data or storing rate-limit/session metadata. Background jobs can be moved to a queue system such as BullMQ, and logs/metrics can be centralized using tools like Winston, Morgan, Prometheus, or a cloud logging provider.

## Submission Checklist

- Push the complete project to GitHub.
- Do not commit `.env` files.
- Include `backend/.env.example` and `frontend/.env.example`.
- Include `backend/swagger.json` for API documentation.
- Include this `README.md` with setup and run instructions.
- Make sure backend and frontend both run locally before submitting.

## Example Requests

Register:

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alex\",\"email\":\"alex@example.com\",\"password\":\"Password123\"}"
```

Login:

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"alex@example.com\",\"password\":\"Password123\"}"
```

Create task:

```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d "{\"title\":\"Finish TaskFlow\",\"description\":\"Complete API and frontend\",\"status\":\"todo\"}"
```
