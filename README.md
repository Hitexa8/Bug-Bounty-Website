# 🐛 Bug Bounty Platform

A full-stack web application for managing bug bounty programs. Users can post bugs/vulnerabilities, receive solutions, and reward winners with bounties.

**Live Demo:** http://localhost:3000 (after setup)  
**API Docs:** http://localhost:5000/api-docs (Swagger UI)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Documentation](#documentation)
- [Usage Guide](#usage-guide)
- [API Overview](#api-overview)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Features
- ✅ **User Authentication** - JWT-based login/registration with password hashing
- ✅ **Bug Management** - Create, list, search, and filter bugs by severity/status
- ✅ **Submissions** - Users can submit fixes with descriptions and proof (images/links)
- ✅ **Approval Workflow** - Bug creators review submissions and approve winners
- ✅ **Bounty System** - Automatic reward calculation and earnings tracking
- ✅ **Dashboard** - User statistics and activity overview
- ✅ **Responsive UI** - Mobile-friendly React frontend with Tailwind CSS

### Advanced Features
- 📊 Real-time statistics and submission tracking
- 🔍 Advanced bug search and filtering
- 👥 User roles and permission management
- 💰 Earnings dashboard with total rewards
- 📝 Detailed bug reports with proof uploads
- ⭐ Rating and feedback system
- 🎯 Status tracking (Open → In Review → Closed)

---

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL with Sequelize ORM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Zod schema validation
- **API Docs:** Swagger/OpenAPI 3.0
- **Password Hashing:** bcryptjs

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **State Management:** Context API
- **Styling:** Tailwind CSS
- **UI Components:** Lucide React icons
- **HTTP Client:** Axios

### DevOps & Tools
- **Version Control:** Git
- **Package Manager:** npm
- **Environment:** Node.js 14+
- **Database:** PostgreSQL 12+

---

## 📁 Project Structure

```
Bug Bounty Website/
├── backend/                          # Node.js/Express API
│   ├── src/
│   │   ├── config/                   # Database & Swagger configuration
│   │   │   ├── db.js
│   │   │   ├── models.js
│   │   │   └── swagger.js
│   │   ├── middlewares/              # Express middleware
│   │   │   ├── auth.middleware.js    # JWT verification
│   │   │   ├── error.middleware.js   # Error handling
│   │   │   ├── role.middleware.js    # Permission checking
│   │   │   └── validate.middleware.js # Input validation
│   │   ├── modules/                  # Feature modules (MVC pattern)
│   │   │   ├── users/
│   │   │   │   ├── user.controller.js
│   │   │   │   ├── user.model.js
│   │   │   │   ├── user.routes.js
│   │   │   │   ├── user.service.js
│   │   │   │   └── user.validation.js
│   │   │   ├── bugs/
│   │   │   │   ├── bug.controller.js
│   │   │   │   ├── bug.model.js
│   │   │   │   ├── bug.routes.js
│   │   │   │   ├── bug.service.js
│   │   │   │   └── bug.validation.js
│   │   │   ├── submissions/
│   │   │   │   ├── submission.controller.js
│   │   │   │   ├── submission.model.js
│   │   │   │   ├── submission.routes.js
│   │   │   │   ├── submission.service.js
│   │   │   │   └── submission.validation.js
│   │   │   └── rewards/
│   │   │       ├── reward.controller.js
│   │   │       ├── reward.model.js
│   │   │       ├── reward.routes.js
│   │   │       ├── reward.service.js
│   │   │       └── reward.validation.js
│   │   ├── utils/
│   │   │   ├── constants.js          # Enums and constants
│   │   │   └── generateToken.js      # JWT token generation
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Server startup
│   ├── package.json
│   ├── .env.example
│   ├── README.md                     # Backend documentation
│   ├── SWAGGER_DOCS.md               # Swagger setup guide
│   └── uploads/                      # Temp file storage
│
├── frontend/                         # React web application
│   ├── src/
│   │   ├── components/               # Reusable React components
│   │   │   ├── ProtectedRoute.jsx    # Route guard for auth
│   │   │   ├── Dashboard/
│   │   │   │   ├── RecentBugsCard.jsx
│   │   │   │   ├── RecentSubmissionsCard.jsx
│   │   │   │   └── StatCard.jsx
│   │   │   └── Layout/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/                    # Page components (routes)
│   │   │   ├── AuthPage.jsx          # Login/Register
│   │   │   ├── DashboardPage.jsx     # Home dashboard
│   │   │   ├── BugsPage.jsx          # Browse bugs
│   │   │   ├── BugDetailPage.jsx     # View bug & submit fix
│   │   │   ├── SubmissionsPage.jsx   # My submissions
│   │   │   ├── RewardsPage.jsx       # Earnings
│   │   │   ├── ProfilePage.jsx       # User profile
│   │   │   ├── ReportBugPage.jsx     # Create new bug
│   │   │   └── LandingPage.jsx       # Welcome page
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Global auth state
│   │   ├── hooks/
│   │   │   └── useServices.js        # Custom hooks for API calls
│   │   ├── services/                 # API client services
│   │   │   ├── apiClient.js          # Axios configuration
│   │   │   ├── bugService.js
│   │   │   ├── submissionService.js
│   │   │   ├── userService.js
│   │   │   ├── rewardService.js
│   │   │   └── index.js
│   │   ├── utils/
│   │   │   ├── constants.js          # App constants
│   │   │   ├── validators.js         # Form validation
│   │   │   ├── apiUtils.js           # API helpers
│   │   │   └── storage.js            # LocalStorage helpers
│   │   ├── App.jsx                   # Main app component
│   │   ├── index.js                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── README.md
│
├── DATABASE_SCHEMA.md                # Database structure & ER diagram
└── README.md                         # This file

```

---

## 🚀 Quick Start

### Requirements
- Node.js 14+ and npm
- PostgreSQL 12+
- Git

### 1-Minute Setup

```bash
# Clone the repository
git clone <repo-url>
cd "Bug Bounty Website"

# Backend setup
cd backend
npm install
cp .env.example .env

# Frontend setup (new terminal)
cd frontend
npm install

# Start both servers
# Terminal 1 (backend)
cd backend && npm run dev    # Runs on http://localhost:5000

# Terminal 2 (frontend)
cd frontend && npm start     # Opens http://localhost:3000
```

Then open http://localhost:3000 in your browser.

---

## 📖 Setup Instructions

### Step 1: Prerequisites Setup

#### PostgreSQL Installation
```bash
# macOS
brew install postgresql

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# Windows
# Download from https://www.postgresql.org/download/windows/
```

#### Node.js Installation
```bash
# Download from https://nodejs.org/ (LTS recommended)
# Verify installation
node --version
npm --version
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create database (in PostgreSQL)
psql -U postgres
CREATE DATABASE bug_bounty_db;
\q

# Configure environment variables
cp .env.example .env
# Edit .env with your database credentials:
# DB_HOST=localhost
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=bug_bounty_db
# DB_PORT=5432
# PORT=5000
# JWT_SECRET=your_secret_key_here

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

### Step 3: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
# REACT_APP_API_URL=http://localhost:5000/api

# Start development server
npm start
# Application opens on http://localhost:3000
```

### Step 4: Verify Installation

```bash
# Backend: Check API is running
curl http://localhost:5000/api/bugs

# Frontend: Should open in browser at http://localhost:3000
```

---

## 🔐 Environment Variables

### Backend (.env)

```bash
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=bug_bounty_db
DB_PORT=5432

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Swagger Documentation
SWAGGER_ENABLED=true
```

### Frontend (.env)

```bash
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_JWT_KEY=auth_token
```

---

## 📚 Documentation

### Available Documentation Files

| Document | Location | Purpose |
|----------|----------|---------|
| Backend README | `backend/README.md` | Backend setup & API endpoints |
| Swagger API Docs | `backend/SWAGGER_DOCS.md` | Interactive API documentation |
| Database Schema | `DATABASE_SCHEMA.md` | Database structure & ER diagram |
| Bugs API | `backend/src/modules/bugs/BUGS_API_DOCUMENTATION.md` | Bugs module API |
| Submissions API | `backend/src/modules/submissions/SUBMISSIONS_API_DOCUMENTATION.md` | Submissions API |
| Rewards API | `backend/src/modules/rewards/REWARDS_API_DOCUMENTATION.md` | Rewards API |

### Access Swagger UI

1. Start backend: `npm run dev` (in backend folder)
2. Open browser: http://localhost:5000/api-docs
3. All endpoints documented with "Try it out" feature

---

## 💡 Usage Guide

### For Bug Creators (Posting Bugs)

1. **Register/Login**
   - Go to http://localhost:3000
   - Click "Sign Up" or login with credentials

2. **Create a Bug**
   - Click "Report Bug" in navigation
   - Fill in details:
     - Title: "SQL Injection in Login Form"
     - Description: Detailed description
     - Bounty: $500
     - Severity: Critical
     - Category: Security
   - Submit form

3. **Review Submissions**
   - Go to your bug detail page
   - Scroll to "Review Submissions" section
   - Click "Approve" for best submission
   - Add feedback and rating (1-5 stars)
   - Submitter becomes winner

### For Bug Hunters (Submitting Solutions)

1. **Browse Bugs**
   - Go to "Bugs" page
   - Filter by severity/status
   - Click on bug to view details

2. **Submit Fix**
   - Click "Submit Fix" button
   - Fill in submission:
     - Description: How you fixed it
     - Proof: Add links to screenshots/videos
   - Submit form

3. **Track Status**
   - Go to "Submissions" page
   - See all your submissions and status
   - Approved submissions show earned amount

### For Administrators

- Access `/admin` (future feature)
- Manage users and bugs
- Moderate submissions

---

## 🔌 API Overview

### Authentication

All protected endpoints require JWT token in header:

```bash
Authorization: Bearer <your_jwt_token>
```

### Main Endpoints

#### Users
- `POST /api/users/register` - Create account
- `POST /api/users/login` - Login
- `GET /api/users/profile` - Get profile (protected)
- `PUT /api/users/profile` - Update profile (protected)

#### Bugs
- `POST /api/bugs` - Create bug (protected)
- `GET /api/bugs` - List all bugs
- `GET /api/bugs/:bugId` - Get bug details
- `PUT /api/bugs/:bugId` - Update bug (creator only, protected)
- `DELETE /api/bugs/:bugId` - Delete bug (creator only, protected)
- `GET /api/bugs/user/my-bugs` - Get your bugs (protected)
- `GET /api/bugs/search?keyword=...` - Search bugs

#### Submissions
- `POST /api/submissions` - Submit fix (protected)
- `GET /api/submissions/bug/:bugId` - Get submissions for bug
- `GET /api/submissions/user/my-submissions` - Your submissions (protected)
- `POST /api/submissions/:submissionId/approve` - Approve (creator only, protected)
- `POST /api/submissions/:submissionId/reject` - Reject (creator only, protected)

#### Rewards
- `GET /api/rewards/my-rewards` - Your earnings (protected)
- `GET /api/rewards/user/:userId` - User's total earnings

### Example Requests

```bash
# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Create bug
curl -X POST http://localhost:5000/api/bugs \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "SQL Injection",
    "description": "...",
    "bountyAmount": 500,
    "severity": "Critical",
    "category": "Security"
  }'

# Submit fix
curl -X POST http://localhost:5000/api/submissions \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "bugId": "uuid-here",
    "description": "Fix details...",
    "proof": ["https://link1.jpg", "https://link2.jpg"]
  }'

# Approve submission
curl -X POST http://localhost:5000/api/submissions/:submissionId/approve \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "feedback": "Great solution!",
    "rating": 5
  }'
```

---

## 🧪 Testing

### Test Accounts (After Setup)

```
Email: test@example.com
Password: Test@123

Email: hunter@example.com
Password: Hunter@123
```

### Test Workflows

1. **Bug Creator Flow**
   - Register as bug creator
   - Create a bug with bounty
   - Wait for submissions
   - Review and approve best submission

2. **Bug Hunter Flow**
   - Register as bug hunter
   - View available bugs
   - Submit fix with proof
   - Track submission status
   - Check earned amount

---

## 🚨 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Linux/macOS - Kill process using port 5000
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Database connection error:**
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1"

# Recreate database
psql -U postgres
DROP DATABASE bug_bounty_db;
CREATE DATABASE bug_bounty_db;
\q
```

**JWT errors:**
- Check `JWT_SECRET` is set in `.env`
- Verify token not expired (7 days)

### Frontend Issues

**CORS errors:**
- Ensure backend is running on localhost:5000
- Check `REACT_APP_API_URL` in frontend `.env`

**Blank page:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors
- Ensure backend API is accessible

**Lost login:**
- Clear localStorage: F12 → Application → LocalStorage → Clear
- Login again

---

## 📊 Database Schema

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for:
- Complete ER diagram
- Table schemas with descriptions
- Relationships and constraints
- Query examples
- Performance considerations

---

## 🔄 Workflow Diagram

```
┌─────────────────────────────────────────────────────────┐
│              BUG BOUNTY WORKFLOW                         │
└─────────────────────────────────────────────────────────┘

1. BUG CREATOR POSTS BUG
   ├─ Create new bug
   ├─ Set title, description, bounty
   ├─ Choose severity and category
   └─ Bug status: "Open" ✓

2. BUG HUNTERS VIEW BUG
   ├─ Browse available bugs
   ├─ Filter by severity/category
   ├─ View details and proof requirements
   └─ Decide to submit

3. BUG HUNTER SUBMITS FIX
   ├─ Write detailed fix description
   ├─ Add proof (images/videos/links)
   ├─ Submit solution
   └─ Bug status: "In Review" ✓

4. BUG CREATOR REVIEWS
   ├─ View all submissions
   ├─ Read descriptions and proofs
   ├─ Select best solution
   └─ Provide feedback and rating

5. WINNER DECLARED
   ├─ Approved submission marked as winner
   ├─ Bug closed (status: "Closed")
   ├─ Reward created
   └─ Winner's earnings updated ✓

6. HUNTER GETS PAID
   ├─ Bounty amount added to account
   ├─ Visible in Earnings/Dashboard
   ├─ Can withdraw or reinvest
   └─ Profile stats updated ✓
```

---

## 📈 Performance Tips

1. **Database Indexing** - Indexed on frequently queried fields
2. **Caching** - User submissions cached on frontend
3. **Lazy Loading** - Components load on demand
4. **Pagination** - Bugs loaded 10 per page
5. **Connection Pooling** - Database connection pool configured

---

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT authentication with expiration
- ✅ SQL injection protection (Sequelize ORM)
- ✅ XSS protection (React escapes by default)
- ✅ CORS enabled for localhost only
- ✅ Input validation with Zod schemas
- ✅ Protected routes with middleware
- ✅ Role-based access control (creator-only operations)

---

## 🚀 Deployment

### Deploy Backend (Heroku)
```bash
cd backend
heroku create bug-bounty-api
git push heroku main
```

### Deploy Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy the 'build' folder
```

See individual README files for detailed deployment guides.

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📞 Support

For issues or questions:
1. Check documentation in README files
2. Review Swagger API docs at `/api-docs`
3. Check browser console for errors
4. Review backend logs

---

## 🎯 Roadmap

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications to users
- [ ] File upload to cloud storage (AWS S3)
- [ ] Admin dashboard for moderation
- [ ] User profile badges and reputation
- [ ] Advanced analytics and reporting
- [ ] Mobile app (React Native)
- [ ] Leaderboards for top bug hunters
- [ ] Company profiles for bug bounty programs
- [ ] Chat/messaging between creator and hunter

---

**Made with ❤️ by the Bug Bounty Platform Team**

Last Updated: February 2026
