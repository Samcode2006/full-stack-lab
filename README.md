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
| Lab 11 | Managing login sessions, protecting routes, tracking profile visits, and logging out |
| Lab 12 | Token-based authentication with JSON Web Tokens (JWT) and protected routes |

## APIs, HTTP, and Postman

### What is an API?

An **API (Application Programming Interface)** defines a set of endpoints and rules that allow different software applications to communicate. In these labs, the Express server exposes a **REST-style web API** over HTTP: a client sends a request to a URL (such as `/students` or `/login`), and the server processes it and sends back a response—usually in **JSON** format.

### Why Postman is used

A web browser’s address bar can easily make `GET` requests, but backend APIs also rely on `POST`, `PUT`, and `DELETE` requests, custom headers, and JSON request bodies. **Postman** is an API client used to test and inspect endpoints directly without needing a frontend UI:

- **Choosing HTTP methods**: Send `GET`, `POST`, `PUT`, and `DELETE` requests to routes such as the student CRUD API in Labs 6–7.
- **Sending JSON payloads**: Attach raw JSON data in the request body (with `Content-Type: application/json`), which Express parses via `app.use(express.json())` into `req.body`.
- **Testing authentication**: Postman automatically stores and resends session cookies (such as `connect.sid` in Labs 9–11) and lets you attach `Authorization: Bearer <token>` headers for JWT-protected routes in Lab 12.
- **Inspecting responses**: View exact HTTP status codes, headers, and JSON/text responses returned by the server.

### HTTP methods and CRUD

Web APIs map standard HTTP methods to database **CRUD** (Create, Read, Update, Delete) operations, as seen in Lab 6–7:

| HTTP method | CRUD operation | Example in these labs |
|---|---|---|
| `POST` | Create | Add a new student (`POST /`), register or log in a user |
| `GET` | Read | Fetch all students (`GET /`) or access `/profile` |
| `PUT` | Update | Update an existing student by ID (`PUT /:id`) |
| `DELETE` | Delete | Remove a student by ID (`DELETE /:id`) |

### Common HTTP status codes

Status codes tell the client whether a request succeeded or why it failed:

- **`200 OK`** — Request succeeded (default for `res.json()` and `res.send()`).
- **`201 Created`** — A new resource was created, such as a student record in Labs 6–7 or a registered user in Lab 8.
- **`400 Bad Request`** — The client sent invalid data or failed schema/input validation.
- **`401 Unauthorized`** — Authentication is missing or invalid (wrong credentials, no active session, or a missing/invalid/expired JWT).
- **`403 Forbidden`** — The user is authenticated, but does not have permission for the resource (e.g., a regular user requesting `/admin` in Lab 10).
- **`404 Not Found`** — The route or requested record does not exist (Lab 3 catch-all handler and missing student IDs in Labs 6–7).
- **`409 Conflict`** — Request conflicts with existing data, such as registering a username that already exists in Lab 8.
- **`429 Too Many Requests`** — Returned by `express-rate-limit` in Lab 3 when a client exceeds the allowed request limit.
- **`500 Internal Server Error`** — An unexpected server or database error occurred.

## Node.js and Express

**Node.js** is a JavaScript runtime that lets JavaScript run outside the browser, including on a server. It provides the environment for running these lab applications.

**Express** is a web framework for Node.js. It helps create HTTP servers, define routes, process requests with middleware, and send responses. The labs use Express to build web apps and APIs, with routes organized into routers as the projects grow.

## Dependencies

A **dependency** is an external package a project uses instead of implementing that functionality itself. Each lab that has a `package.json` lists its packages there. Install packages from the relevant lab directory so they are available to that project. `package-lock.json` records the installed package versions for more consistent installs.

- **express** — Provides the server, routes, and middleware used throughout the labs.
- **express-rate-limit** — Restricts how often a client can make requests, as demonstrated in Lab 3.
- **express-validator** — Checks submitted values, such as a required name, valid email, or minimum age, in Lab 5.
- **mongoose** — Connects Node.js applications to MongoDB and provides schemas, models, and database operations in Labs 6–10 and 12.
- **dotenv** — Loads configuration, such as a MongoDB connection string or JWT secret, from environment variables.
- **bcryptjs** — Hashes passwords before storage and compares login passwords with their hashes.
- **express-session** — Stores session data on the server and uses a browser cookie to associate later requests with that session.
- **passport** and **passport-local** — Handle local username-and-password authentication and attach the authenticated user to the session in Lab 9.
- **jsonwebtoken** — Signs and verifies JSON Web Tokens (JWT) for stateless authentication and protected routes in Lab 12.
- **nodemon** — Restarts the development server when source files change. It is included in the Lab 5 project.

## JavaScript and Express concepts

### Asynchronous code: Promises and `async` / `await`

Database operations and some other tasks take time to finish. JavaScript represents work that finishes later with a **Promise**. An `async` function returns a Promise, and `await` pauses that function until the Promise settles, without blocking the server from handling other work.

```js
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
```

### `req`, `res`, and `next`

Express passes these arguments to route handlers and middleware:

- **`req` (request)** contains information about the incoming request, such as route parameters (`req.params`), query values (`req.query`), and submitted data (`req.body`).
- **`res` (response)** is used to send a response, for example with `res.send()`, `res.json()`, or `res.status()`.
- **`next`** passes control to the next middleware or route handler. Middleware that finishes its work without sending a response should call `next()`.

```js
function checkLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).send("Please login first");
    }

    next();
}

app.get("/profile", checkLogin, (req, res) => {
    res.json({ username: req.session.user });
});
```

### Middleware and routes

**Middleware** runs during the request-response cycle. It can inspect or update the request, validate data, check authentication, log activity, or end the request with a response. Middleware is registered with `app.use()` and can be applied to all routes or mounted under a path.

A **route** matches an HTTP method and URL, then runs its handler. For example, `app.get("/profile", ...)` handles GET requests to `/profile`. Express routers let related routes be organized into separate modules.

### CommonJS modules

These projects use CommonJS. `require()` loads another module, and `module.exports` makes values available to other files. This lets an application separate routes, controllers, middleware, and models into their own files.

```js
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);
```

## MongoDB, Mongoose, and environment variables

### What is MongoDB?

**MongoDB** is a NoSQL, document-oriented database. Instead of storing records in fixed tables with rows and columns like a relational (SQL) database, MongoDB stores data as flexible, JSON-like documents (stored internally as BSON) grouped into **collections** (for example, `students` or `users`).

### MongoDB vs. Mongoose

- **MongoDB** is the database server that stores and retrieves documents.
- **Mongoose** is an **ODM (Object Data Modeling)** library for Node.js that connects to MongoDB (`mongoose.connect()`), enforces structure and validation through schemas, and gives JavaScript models convenient query methods such as `create()`, `find()`, `findOne()`, `findOneAndUpdate()`, and `findOneAndDelete()`.

### Environment variables (`.env`)

Sensitive values such as database connection strings (`MONGO_URI`), session secrets (`SESSION_SECRET`), and token signing keys (`JWT_SECRET`) should not be hardcoded in source files. Placing them in a `.env` file (excluded via `.gitignore`) and loading them with `require("dotenv").config()` exposes them safely on `process.env`.

### Mongoose schemas and models

A **schema** describes the shape and rules for documents in a MongoDB collection. It can define fields, their data types, and rules such as `required` or `unique`.

A **model** is created from a schema and provides methods for working with the corresponding collection—for example, creating, finding, updating, and deleting documents.

```js
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    studentId: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    department: { type: String, required: true },
    age: { type: Number, required: true }
});

const Student = mongoose.model("Student", studentSchema);
```

Here, `studentSchema` defines the expected student fields and validation rules. `Student` is the model used by routes to interact with student documents in MongoDB. For example, `Student.create()` adds a document and `Student.find()` retrieves documents.

## Authentication, authorization, and security

### Authentication vs. Authorization

- **Authentication** verifies *who* the user is—checking a username and password during `/login`, verifying an active session, or validating a JWT.
- **Authorization** checks *what* an authenticated user is allowed to do. For example, in Lab 10, both `admin` and `user` roles can log in (`401` if not logged in), but only a user with `role === "admin"` can access `/admin` (others receive `403 Forbidden`).

### Password hashing (`bcryptjs`)

Passwords should never be stored in plain text. In Labs 8–10 and 12, `bcrypt.hash(password, 10)` runs a one-way cryptographic hash with a generated salt (cost factor `10`) before saving to MongoDB. During login, `bcrypt.compare(password, user.passwordHash)` checks whether the entered password produces the same hash without ever decrypting the stored value.

### Rate limiting

**Rate limiting** restricts how many requests a single client can send within a time window. In Lab 3, `express-rate-limit` allows up to 5 requests per minute (`windowMs: 1 * 60 * 1000`, `max: 5`) to help protect endpoints against abuse and automated brute-force traffic.

### Sessions vs. JSON Web Tokens (stateful vs. stateless)

- **Session-based authentication (Labs 9–11)**: When a user logs in, the server stores session data (such as `req.session.user` and `req.session.visits`) on the server and sends a session ID cookie (`connect.sid`) to the client. Subsequent requests automatically include that cookie so the server can look up the session. Logging out destroys the server session with `req.session.destroy()` and removes the cookie with `res.clearCookie("connect.sid")`.
- **Token-based authentication with JWT (Lab 12)**: Authentication is **stateless**—the server does not store session state in memory. After verifying credentials on `POST /login`, the server signs a **JSON Web Token (JWT)** containing user claims (`id`, `username`) and an expiration (`expiresIn: "1h"`) using `process.env.JWT_SECRET`. For protected routes such as `GET /profile`, the client sends the token in the `Authorization` header (`Bearer <token>`), and the server verifies it with `jwt.verify()`. If the token is missing, invalid, or expired, the server responds with `401`.

```js
const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);
```
