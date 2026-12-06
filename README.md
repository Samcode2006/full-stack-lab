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

## Mongoose schemas and models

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

## Token-based authentication (JWT)

In Lab 12 (`Lab12/webToken`), authentication is stateless using **JSON Web Tokens (JWT)** instead of server-side sessions:

1. **Login (`POST /login`)**: After verifying the user's credentials with `bcryptjs`, the server signs a token containing user claims (such as `id` and `username`) using `jwt.sign()` and a secret from `process.env.JWT_SECRET`.
2. **Protected routes (`GET /profile`)**: The client sends the token in the `Authorization` header (`Bearer <token>`). The server extracts the token and verifies it with `jwt.verify()`. If the token is missing, invalid, or expired, the server responds with `401`.

```js
const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);
```
