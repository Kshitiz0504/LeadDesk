# LeadDesk

LeadDesk is a full-stack lead management application
developed as part of the Software Development internship
assessment for Cybersync Technologies.

It provides customer enquiry collection, lead management,
spam protection, automated notifications and daily reporting.

## Live Deployment

## Live Deployment

- **Live Application:** [LeadDesk](https://leaddesk-one-tau.vercel.app/)
- **Backend API:** [Render API](https://leaddesk-backend-8ifg.onrender.com)
- **API Health Check:** [Health Status](https://leaddesk-backend-8ifg.onrender.com/api/health)
- **GitHub Repository:** [Source Code](https://github.com/Kshitiz0504/LeadDesk)

### Administrator Access

The administrator password is shared separately with
the assessment reviewer for security purposes.

### Hosting Note

The backend is hosted on Render's free instance.
The first request after inactivity may take longer
due to server cold starts.
## Features

### Public Enquiry System

- Responsive customer enquiry form
- Client-side and server-side validation
- Indian mobile number validation
- Duplicate detection using email or phone within 24 hours
- Honeypot-based spam protection
- Maximum five submissions per IP per hour

### Admin Dashboard

- Password-based administrator authentication
- JWT authentication using HTTP-only cookies
- Search by name, email or phone
- Budget and status filtering
- Pagination and newest-first sorting
- Lead status management with timestamped history
- Filtered CSV export

### Automated Operations

- Webhook notification when a lead becomes qualified
- Configurable webhook timeouts
- Automatic retries using exponential backoff
- Secret-protected daily summary endpoint
- Status-wise and budget-wise lead statistics

## Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Zod
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Zod
- Helmet
- Express Rate Limit

### Testing

- Vitest
- Supertest
- MongoDB Memory Server

## Project Structure

'''text
LeadDesk/
    Backend/
        src/
            config/
            controllers/
            middleware/
            models/
            routes/
            services/
            utils/
            validators/
        tests/
        .env.example
    frontend/
        src/
    README.md
    TESTS.md
    BUG_HUNT.md
    AUTOMATION.md
    OPERATIONS.md
    BUILD_LOG.md
    '''

## Local Installation

### Prerequisites

- Node.js 22.12+ or a compatible newer LTS version
- npm
- MongoDB Atlas or a local MongoDB instance

### Backend Setup

```bash
cd Backend
npm install
```

Create a .env file using .env.example as a reference.

Configure the required environment variables and run:

```bash
npm run dev
```

The backend runs at http://localhost:5000.

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:5173.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| MONGO_URI | MongoDB connection string |
| ADMIN_PASSWORD | Administrator password |
| JWT_SECRET | JWT signing secret |
| CLIENT_URL | Allowed frontend origin |
| CRON_SECRET | Daily summary authentication secret |
| WEBHOOK_URL | Qualified lead notification destination |
| WEBHOOK_TIMEOUT_MS | Webhook request timeout |
| WEBHOOK_MAX_RETRIES | Maximum webhook retries |
| WEBHOOK_RETRY_DELAY_MS | Initial retry delay |

### Frontend

### Frontend API Configuration

The frontend uses relative `/api` requests through Axios.

- Local development: API requests are forwarded through
  the Vite development proxy.
- Production: Vercel rewrites API requests to the
  Render backend.

This approach supports same-origin authentication
using HTTP-only cookies and avoids reliance on
third-party cookies.

No frontend environment variables are required.

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | API health check |
| POST | /api/leads | Submit customer enquiry |
| POST | /api/admin/login | Administrator login |
| GET | /api/admin/me | Verify admin session |
| GET | /api/cron/daily | Retrieve daily summary |

Additional protected admin routes support lead retrieval,
status updates and CSV exports.

The daily summary endpoint requires the x-cron-secret
request header.

Daily statistics use UTC date boundaries.

## Automated Testing

```bash
cd Backend
npm test
```

Test results:

- Total tests: 10
- Passed: 10
- Failed: 0

Tests cover validation, duplicate detection, spam
protection and rate limiting.

An isolated temporary MongoDB instance is used to
avoid modifying production data.

See TESTS.md for detailed test coverage.

## Scalability and System Design

If LeadDesk receives 50,000 leads per day and serves
20 staff members, the first likely bottlenecks would
be database queries, concurrent duplicate submissions
and large CSV exports.

I would introduce the following improvements:

- Optimize MongoDB indexes and analyze slow queries.
- Implement concurrency-safe duplicate detection.
- Introduce Redis for distributed rate limiting.
- Move webhook delivery to a persistent job queue.
- Use cursor-based pagination for large datasets.
- Stream CSV exports to reduce memory consumption.
- Introduce individual staff accounts with role-based
  access control and audit logging.
- Horizontally scale the backend behind a load balancer.
- Monitor API latency, database performance and
  webhook delivery failures.

These improvements would increase reliability,
security and scalability without requiring a complete
rewrite of the existing MERN architecture.

## Current Limitations

- Webhook retries are handled within the backend process.
- Rate limiting uses an in-memory store.
- Simultaneous duplicate submissions may cause race conditions.
- Administration currently uses a shared password.
- Daily reporting requires an external scheduler for
  automatic report delivery.

## Improvements With Two Additional Days

- Persistent webhook delivery and failure tracking.
- Concurrency-safe duplicate protection.
- Distributed rate limiting.
- Individual administrator accounts.
- Additional authentication and automation tests.
- Automated deployment and monitoring workflows.
- Production-grade CSRF protection.
- Improved accessibility and dashboard analytics.

## AI Assistance Disclosure

ChatGPT was used to assist with:

- Project planning and architecture.
- Backend route and controller implementation.
- MongoDB schema and validation logic.
- Authentication and security implementation.
- Frontend component implementation.
- Webhook retry and daily summary logic.
- Automated test generation and debugging.
- Bug hunt analysis and technical documentation.

I integrated the generated suggestions into the
application, configured the development environment,
tested the functionality and reviewed the implementation.

## Additional Documentation

- [Bug Hunt](./BUG_HUNT.md) — Security analysis and corrected login code
- [Automation](./AUTOMATION.md) — SOP-07 and proposed automation workflow
- [Operations Guide](./OPERATIONS.md) — Non-technical operational guide
- [Test Results](./TESTS.md) — Automated test coverage
- [Build Log](./BUILD_LOG.md) — Development progress

## Author

Kshitiz Shukla

Developed for the Cybersync Technologies Software
Development Internship Assessment.