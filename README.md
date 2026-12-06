# FullStackDev (FSD) Lab Programmes

This repository contains practical labs covering backend development with Node.js and Express, from basic routes and middleware to MongoDB-backed APIs and authentication.

## Lab programmes

| Lab | Topics covered |
|---|---|
| Lab 1 | Creating a basic Express server and route |
| Lab 2 | Middleware, logging requests, and organizing routes and controllers |
| Lab 3 | Serving static files, rate limiting, and handling 404 responses |
| Lab 4 | Organizing nested and hierarchical Express routes |
| Lab 5 | Parsing JSON requests and validating input |
| Labs 6–7 | Building a student CRUD API with MongoDB and Mongoose |
| Lab 8 | User registration and login with hashed passwords |
| Lab 9 | Session-based authentication with Passport’s local strategy |
| Lab 10 | Role-based authorization for admin and regular-user routes |

## Node.js and Express

**Node.js** is a JavaScript runtime that lets JavaScript run outside the browser, including on a server. It provides the environment for running these lab applications.

**Express** is a web framework for Node.js. It helps create HTTP servers, define routes, process requests with middleware, and send responses. The labs use Express to build web apps and APIs, with routes organized into routers as the projects grow.

## Libraries used

- **express** — HTTP server, routing, and middleware.
- **express-rate-limit** — Limits repeated requests to help protect endpoints.
- **express-validator** — Validates and reports errors in incoming request data.
- **mongoose** — Defines MongoDB models and performs database operations.
- **dotenv** — Loads configuration values from environment variables.
- **bcryptjs** — Hashes passwords and checks submitted passwords against stored hashes.
- **express-session** — Creates and manages user sessions.
- **passport** and **passport-local** — Provides local username-and-password authentication.
- **nodemon** — Restarts the development server when files change (included in the Lab 5 project).

Dependencies are installed within the relevant lab project; see its `package.json`.
