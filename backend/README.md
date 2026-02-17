# Bug Bounty Platform - Backend

A Node.js REST API backend for a Bug Bounty platform built with Express.js and PostgreSQL.

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection configuration
│   ├── controllers/
│   │   ├── userController.js    # User management logic
│   │   ├── bugController.js     # Bug management logic
│   │   └── submissionController.js # Submission management logic
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT authentication
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Bug.js               # Bug model
│   │   ├── Submission.js        # Submission model
│   │   └── index.js             # Model associations
│   ├── routes/
│   │   ├── userRoutes.js        # User routes
│   │   ├── bugRoutes.js         # Bug routes
│   │   └── submissionRoutes.js  # Submission routes
│   └── utils/
│       └── validators.js        # Input validation schemas
├── server.js                     # Express app setup & startup
├── package.json                  # Dependencies
├── .env.example                  # Environment variables template
└── README.md                     # Documentation
```

## Features

### User Management
- User registration with password hashing
- JWT-based login authentication
- User profile management
- User role assignment (user/admin)
- Track user statistics (bugs posted, bugs resolved, total earnings)

### Bug Management
- Create bugs with title, description, bounty amount
- View all bugs with filtering by status, severity, category
- Detailed bug pages with submissions and status tracking
- Update and delete bugs (creator only)
- Search bugs by keyword and bounty range
- Track bug status: Open → In Review → Closed

### Bug Submissions
- Submit solutions for open bugs
- Prevent duplicate submissions from same user
- Attach proof (images, videos, links, files)
- View submission history
- Update pending submissions (submitter only)

### Review & Approval
- Bug creator reviews submissions
- Approve one submission as winner
- Rejection with feedback option
- Automatic winner declaration and bounty calculation
- Update winner's earnings and statistics

## Installation

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn

### Setup Steps

1. **Clone and Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Create Database**
   ```sql
   CREATE DATABASE bug_bounty_db;
   ```

3. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=bug_bounty_db
   DB_PORT=5432
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the Server**
   ```bash
   # Development with auto-reload
   npm run dev

   # Production
   npm start
   ```

Server will run on `http://localhost:5000`

## API Endpoints

### User Endpoints
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get current user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)
- `GET /api/users/all` - Get all users (protected)
- `GET /api/users/:userId` - Get user by ID (protected)

### Bug Endpoints
- `POST /api/bugs` - Create new bug (protected)
- `GET /api/bugs` - List all bugs with pagination & filtering
- `GET /api/bugs/:bugId` - Get bug details
- `PUT /api/bugs/:bugId` - Update bug (creator only, protected)
- `DELETE /api/bugs/:bugId` - Delete bug (creator only, protected)
- `GET /api/bugs/user/my-bugs` - Get user's posted bugs (protected)
- `GET /api/bugs/search?keyword=&minBounty=&maxBounty=` - Search bugs

### Submission Endpoints
- `POST /api/submissions` - Submit solution (protected)
- `GET /api/submissions/bug/:bugId` - Get submissions for bug
- `GET /api/submissions/:submissionId` - Get submission details
- `GET /api/submissions/user/my-submissions` - Get user's submissions (protected)
- `PUT /api/submissions/:submissionId` - Update submission (protected)
- `DELETE /api/submissions/:submissionId` - Delete submission (protected)
- `POST /api/submissions/:submissionId/approve` - Approve submission (creator only, protected)
- `POST /api/submissions/:submissionId/reject` - Reject submission (creator only, protected)

## Database Schema

### Users Table
- id (UUID, primary key)
- name (string)
- email (string, unique)
- password (string, hashed)
- role (enum: user, admin)
- totalEarnings (decimal)
- bugsPosted (integer)
- bugsResolved (integer)
- isActive (boolean)
- timestamps

### Bugs Table
- id (UUID, primary key)
- title (string)
- description (text)
- bountyAmount (decimal)
- status (enum: Open, In Review, Closed)
- creatorId (UUID, foreign key)
- winnerId (UUID, foreign key)
- category (string)
- severity (enum: Low, Medium, High, Critical)
- isRewarded (boolean)
- submissionCount (integer)
- timestamps

### Submissions Table
- id (UUID, primary key)
- bugId (UUID, foreign key)
- submitterId (UUID, foreign key)
- description (text)
- proof (json)
- status (enum: Pending, Approved, Rejected)
- isWinner (boolean)
- feedback (text)
- rating (integer, 1-5)
- timestamps

## Authentication

The API uses JWT (JSON Web Token) for protected routes. 

**Include token in requests:**
```
Authorization: Bearer <token>
```

Tokens expire after 7 days (configurable via `JWT_EXPIRE` in .env)

## Error Handling

The API returns structured error responses:
```json
{
  "error": "Error message here"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error

## Next Steps

1. Frontend development (React/Vue)
2. Payment gateway integration (Stripe/Razorpay)
3. File upload service (AWS S3/Cloudinary)
4. Email notifications
5. Admin dashboard
6. Analytics and reporting
