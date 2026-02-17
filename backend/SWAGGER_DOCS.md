# Bug Bounty Platform - Swagger API Documentation

## Accessing Swagger Documentation

The API documentation is available through Swagger UI at:

```
http://localhost:5000/api-docs
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Setup

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bug_bounty_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret_key
CORS_ORIGIN=http://localhost:3000
```

### Start the Server

```bash
npm start
```

The server will be running on `http://localhost:5000`

## Swagger Features

### 1. View API Endpoints
All API endpoints are documented with:
- Request/Response schemas
- Required parameters
- Authentication requirements
- Example responses

### 2. Try It Out
The Swagger UI includes a "Try it out" button that allows you to:
- Test API endpoints directly
- Add authorization headers
- See live responses

### 3. Authentication
To access protected endpoints:
1. Register a user at `POST /api/users/register`
2. Login at `POST /api/users/login` to get a JWT token
3. Click the "Authorize" button in Swagger UI
4. Enter the token in the format: `Bearer YOUR_JWT_TOKEN`

## API Endpoints Overview

### Users Module
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/all` - Get all users (Admin)
- `GET /api/users/{userId}` - Get user by ID

### Bugs Module
- `GET /api/bugs` - Get all bugs with pagination
- `GET /api/bugs/search` - Search bugs
- `GET /api/bugs/{bugId}` - Get bug details
- `POST /api/bugs` - Create new bug
- `PUT /api/bugs/{bugId}` - Update bug
- `DELETE /api/bugs/{bugId}` - Delete bug
- `GET /api/bugs/user/my-bugs` - Get user's bugs

### Submissions Module
- `POST /api/submissions` - Create submission
- `GET /api/submissions/bug/{bugId}` - Get bug submissions
- `GET /api/submissions/{submissionId}` - Get submission details
- `GET /api/submissions/user/my-submissions` - Get user's submissions
- `PUT /api/submissions/{submissionId}` - Update submission
- `DELETE /api/submissions/{submissionId}` - Delete submission
- `POST /api/submissions/{submissionId}/approve` - Approve submission
- `POST /api/submissions/{submissionId}/reject` - Reject submission

### Rewards Module
- `GET /api/rewards/user/my-rewards` - Get user's rewards
- `GET /api/rewards/{rewardId}` - Get reward details
- `GET /api/rewards/user/summary` - Get reward summary
- `GET /api/rewards/admin/pending` - Get pending rewards (Admin)
- `PUT /api/rewards/{rewardId}/status` - Update reward status (Admin)

## Error Handling

All errors from the API include:
- `message`: Human-readable error message
- `errors`: Array of validation errors (if applicable) with:
  - `path`: Array of property path
  - `message`: Specific error message

Example error response:
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "path": ["email"],
      "message": "Invalid email format"
    }
  ]
}
```

## Backend Architecture

The backend uses a modular architecture with:
- **Models**: Database schema definitions
- **Services**: Business logic implementation
- **Controllers**: Request/response handling
- **Routes**: API endpoint definitions
- **Middleware**: Authentication, validation, error handling
- **Validation**: Zod schema validation specs

## Technologies Used

- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **API Documentation**: Swagger/OpenAPI 3.0

## Next Steps

1. Test all endpoints using Swagger UI
2. Integrate with your frontend application
3. Set up database migrations
4. Configure payment gateway integration
5. Implement email notifications

For more information, refer to the comprehensive Swagger documentation at `/api-docs`.
