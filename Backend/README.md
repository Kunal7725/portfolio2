# Portfolio Backend

REST API powering Kunal Mengoliya's developer portfolio website. Built with Node.js, Express, MongoDB, and JWT authentication.

## Tech Stack

- **Runtime:** Node.js + Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** JWT (access + refresh token rotation), bcrypt password hashing, role-based access control
- **Validation:** Joi
- **Security:** Helmet, CORS, express-rate-limit, express-mongo-sanitize, xss-clean
- **Logging:** Winston (file + console) and Morgan (HTTP request logs)
- **File uploads:** Multer (disk storage)
- **API docs:** Swagger (OpenAPI 3.0) via swagger-jsdoc + swagger-ui-express

## Project Structure

```
portfolio-backend/
├── src/
│   ├── config/          # env loader, DB connection, swagger config
│   ├── constants/       # roles, http status codes, enums
│   ├── controllers/     # request/response handling
│   ├── docs/            # shared swagger schema definitions
│   ├── jobs/            # one-off scripts (super admin seeder)
│   ├── middlewares/      # auth, error handling, rate limiting, upload, logging
│   ├── models/          # Mongoose schemas
│   ├── routes/          # route definitions + swagger annotations
│   ├── services/        # business logic, DB queries
│   ├── utils/            # ApiError, ApiResponse, asyncHandler, logger, token utils
│   ├── validations/      # Joi schemas
│   └── app.js            # Express app assembly
├── uploads/               # uploaded images (served statically)
├── logs/                  # winston log files
├── server.js              # entry point — connects DB, starts HTTP server
├── .env
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in real values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens (use a long random string) |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens (different from above) |
| `CLIENT_URL` | Frontend origin, used for CORS |

Optional but recommended for the seed script:

| Variable | Description |
|---|---|
| `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD` | Used by `npm run seed:admin` to bootstrap the first account |

### 3. Run MongoDB

Point `MONGO_URI` at a local `mongod` instance or a MongoDB Atlas cluster.

### 4. Start the server

```bash
npm run dev      # nodemon, auto-restart on changes
npm start        # plain node, for production
```

The server boots on `http://localhost:5000` by default. Health check: `GET /health`.

### 5. Create the first admin

There are two ways to get your first `SUPER_ADMIN` account:

**Option A — via the API** (first call to `/auth/register` with no token automatically becomes `SUPER_ADMIN`):

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Kunal Mengoliya","email":"you@example.com","password":"YourPassword123!"}'
```

**Option B — via the seed script** (set `SUPER_ADMIN_*` vars in `.env` first):

```bash
npm run seed:admin
```

## API Documentation

Once the server is running, Swagger UI is available at:

```
http://localhost:5000/api/docs
```

## Authentication Flow

1. `POST /api/v1/auth/login` → returns `accessToken` (short-lived, 15m) and `refreshToken` (7d, also set as an httpOnly cookie).
2. Send `accessToken` as `Authorization: Bearer <token>` on protected routes.
3. When the access token expires, call `POST /api/v1/auth/refresh-token` with the refresh token to get a new pair.
4. `POST /api/v1/auth/logout` revokes the stored refresh token server-side.

Roles: `SUPER_ADMIN` (full access, can create other admins) and `ADMIN` (can manage content but not create new admin accounts).

## Core API Routes

All routes are prefixed with `/api/v1`.

| Resource | Public reads | Admin writes |
|---|---|---|
| `/auth` | login, refresh-token | register, logout, me, change-password |
| `/profile` | GET | PUT |
| `/about-me` | GET | PUT |
| `/skills` | GET, GET /grouped | POST, PUT, DELETE |
| `/projects` | GET, GET /featured, GET /slug/:slug | POST, PUT, DELETE |
| `/experience` | GET | POST, PUT, DELETE |
| `/education` | GET | POST, PUT, DELETE |
| `/certifications` | GET | POST, PUT, DELETE |
| `/achievements` | GET | POST, PUT, DELETE |
| `/services` | GET, GET /active | POST, PUT, DELETE |
| `/testimonials` | GET, GET /approved, POST (submit) | PUT, DELETE |
| `/blogs` | GET /published, GET /slug/:slug | POST, PUT, DELETE |
| `/contact` | POST (submit, rate-limited) | GET, PATCH, DELETE |
| `/dashboard` | — | GET /stats, GET /overview |
| `/upload` | — | POST /projects, /profile, /blogs, /certifications |
| `/visitors` | POST (log a visit) | — |

## Security Notes

- Passwords are hashed with bcrypt (cost factor 12), never stored or returned in plain text.
- Refresh tokens are stored per-admin in MongoDB and invalidated on logout, so a stolen refresh token can be revoked.
- Login and contact-form endpoints have dedicated, tighter rate limits to slow down brute-force and spam attempts.
- `express-mongo-sanitize` strips `$` and `.` operators from user input to prevent NoSQL injection.
- `xss-clean` sanitizes user input to strip script injection attempts.
- File uploads are restricted to JPG/PNG/WEBP and capped at 5MB.

## Known Trade-offs

- `xss-clean` and the `multer` 1.x line are both flagged as deprecated upstream. They're still functional and widely used at this project's scale; if you're hardening this for a larger production deployment, consider swapping to a maintained alternative (e.g. a CSP-based approach for XSS, multer 2.x once stable).
- Profile and About Me are modeled as singleton documents (no `id` needed in the URL) since a personal portfolio only has one owner — this is intentional, not an oversight.

## License

ISC — personal project by Kunal Mengoliya.
