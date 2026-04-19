# Add-Validation-Layer
# 🚀 Request Validation System using Zod

## 📌 Overview

This project implements a **schema-based request validation system** using Zod in a Node.js backend.

It ensures that all incoming API requests are validated before reaching the business logic, making the system **secure, predictable, and production-ready**.

---

## 🎯 Features

* ✅ Schema-based validation using Zod
* 🔄 Reusable validation logic
* ⚡ Lightweight and fast
* 🧩 Middleware-based integration
* 🔒 Prevents invalid or malicious input

---

## 🛠 Tech Stack

* Node.js
* Express.js
* Zod

---

## ⚙️ How It Works

1. Define a schema using Zod
2. Pass schema to validation middleware
3. Middleware validates incoming request (`req.body`)
4. If valid → request proceeds
5. If invalid → returns **400 Bad Request**

---

## 🧱 Implementation

---

### 1️⃣ Validation Schema

```js
const { z } = require("zod");

exports.registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
```

---

### 2️⃣ Validation Middleware

```js
module.exports = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: err.errors[0].message,
    });
  }
};
```

---

### 3️⃣ Usage in Route

```js
router.post("/register", validate(registerSchema), register);
```

---

## 🔥 Example API Behavior

| Input                  | Result        |
| ---------------------- | ------------- |
| Valid email & password | ✅ Success     |
| Invalid email          | ❌ Error (400) |
| Short password         | ❌ Error (400) |

---

## 🧠 Why Zod?

* Works in both **backend and frontend**
* Simple and readable schemas
* Strong validation with minimal code
* Future-ready for fullstack applications

---

## 🚨 Benefits

* Prevents invalid data entering system
* Reduces runtime errors
* Improves API reliability
* Keeps controllers clean

---

## ⚡ Future Improvements

* Shared schemas with frontend (Next.js)
* Custom error formatting
* Validation for query params & headers
* Integration with TypeScript

---

## 📁 Project Structure

```
src/
  validators/
    user.validator.js
  middlewares/
    validate.middleware.js
  controllers/
  routes/
```

---

## 📊 Status

🚧 In Progress – Building scalable and secure backend systems step by step.

---

## 👨‍💻 Author

Backend Engineer focused on scalable systems, modern validation, and production-ready architecture.
