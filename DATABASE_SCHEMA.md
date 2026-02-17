# Bug Bounty Platform - Database Schema

## Overview
The Bug Bounty Platform uses PostgreSQL for data persistence. The database consists of 4 main tables with relationships to manage users, bugs, submissions, and rewards.

## Entity Relationship Diagram (ER Diagram)

```
┌─────────────────┐
│     USERS       │
├─────────────────┤
│ id (UUID) [PK]  │
│ name            │
│ email [UNIQUE]  │
│ password        │
│ role            │
│ totalEarnings   │
│ bugsPosted      │
│ bugsResolved    │
│ createdAt       │
│ updatedAt       │
└─────────────────┘
         ▲
         │
    ┌────┴──────────────────────┐
    │                           │
    │ creatorId          winnerId
    │                           │
┌───┴──────────────┐    ┌──────┴────────┐
│      BUGS        │    │    REWARDS    │
├──────────────────┤    ├───────────────┤
│ id (UUID) [PK]   │    │ id (UUID)[PK] │
│ title            │    │ submitterId   │
│ description      │    │ bugId         │
│ bountyAmount     │    │ amount        │
│ status           │    │ isProcessed   │
│ creatorId [FK]   │    │ processedAt   │
│ winnerId [FK]    │    │ createdAt     │
│ category         │    │ updatedAt     │
│ severity         │    └───────────────┘
│ isRewarded       │           ▲
│ submissionCount  │           │
│ createdAt        │           │
│ updatedAt        │    submitterId
└──────────────────┘           │
         ▲                      │
         │              ┌──────┴──────────┐
    bugId│              │                 │
         │         ┌─────┴────────────┐   │
         │         │   SUBMISSIONS    │   │
         │         ├──────────────────┤   │
         │         │ id (UUID) [PK]   │   │
         └─────────┤ bugId [FK]       │   │
                   │ submitterId [FK]─┼───┘
                   │ description      │
                   │ proof (JSON)     │
                   │ status           │
                   │ isWinner         │
                   │ feedback         │
                   │ rating           │
                   │ createdAt        │
                   │ updatedAt        │
                   └──────────────────┘
```

## Table Schemas

### 1. USERS Table

**Purpose:** Store user account information and statistics

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  totalEarnings DECIMAL(10, 2) DEFAULT 0,
  bugsPosted INTEGER DEFAULT 0,
  bugsResolved INTEGER DEFAULT 0,
  isActive BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns:**
- **id**: Unique identifier (UUID)
- **name**: User's full name
- **email**: Unique email address for login
- **password**: Hashed password using bcrypt
- **role**: User role (user/admin) - determines permissions
- **totalEarnings**: Total amount earned from approved submissions (DECIMAL 10,2 = max $99,999,999.99)
- **bugsPosted**: Counter for bugs created by user
- **bugsResolved**: Counter for submissions approved by user
- **isActive**: Account status (soft delete support)
- **createdAt/updatedAt**: Timestamps for auditing

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE INDEX on `email`

---

### 2. BUGS Table

**Purpose:** Store vulnerability/bug reports and their lifecycle

```sql
CREATE TABLE bugs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  bountyAmount DECIMAL(10, 2) NOT NULL,
  status ENUM('Open', 'In Review', 'Closed') DEFAULT 'Open',
  creatorId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  winnerId UUID REFERENCES users(id) ON DELETE SET NULL,
  category VARCHAR(100),
  severity ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Medium',
  isRewarded BOOLEAN DEFAULT false,
  submissionCount INTEGER DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns:**
- **id**: Unique identifier (UUID)
- **title**: Bug title/summary
- **description**: Detailed bug description
- **bountyAmount**: Reward amount for fixing the bug (DECIMAL 10,2)
- **status**: Bug lifecycle status
  - `Open`: Bug accepts new submissions
  - `In Review`: Reviewing submissions for approval
  - `Closed`: Bug is resolved, winner selected
- **creatorId**: Foreign key to users table (who posted the bug)
- **winnerId**: Foreign key to users table (who won the bounty, nullable)
- **category**: Bug category/type (e.g., "Security", "Performance")
- **severity**: Bug severity level
- **isRewarded**: Boolean flag indicating if bounty has been paid
- **submissionCount**: Counter for total submissions (for quick stats)
- **createdAt/updatedAt**: Timestamps

**Status Workflow:**
```
Open → [user submits] → In Review → [creator approves] → Closed
  ↓                        ↓              ↓
Multiple submissions   Review period   Bounty awarded
```

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `creatorId`
- FOREIGN KEY on `winnerId`
- INDEX on `status` (for filtering)
- INDEX on `severity` (for filtering)
- INDEX on `creatorId` (for user's bugs)

---

### 3. SUBMISSIONS Table

**Purpose:** Store bug fix submissions and approval history

```sql
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bugId UUID NOT NULL REFERENCES bugs(id) ON DELETE CASCADE,
  submitterId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  proof JSON,
  status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
  isWinner BOOLEAN DEFAULT false,
  feedback TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns:**
- **id**: Unique identifier (UUID)
- **bugId**: Foreign key to bugs table
- **submitterId**: Foreign key to users table (who submitted)
- **description**: Detailed fix description and reproduction steps
- **proof**: JSON array of proof URLs (images, videos, links, files)
  ```json
  ["https://example.com/image1.jpg", "https://example.com/video.mp4"]
  ```
- **status**: Submission status
  - `Pending`: Awaiting creator review
  - `Approved`: Creator approved (winner selected)
  - `Rejected`: Creator rejected (with feedback)
- **isWinner**: Boolean flag for the approved winning submission
- **feedback**: Creator's feedback/comments on submission
- **rating**: Creator's rating (1-5 stars)
- **createdAt/updatedAt**: Timestamps

**Constraints:**
- One user can only submit ONCE per bug (enforced at application level)
- When submission is approved: bug.winnerId is set, bug.status becomes 'Closed'

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `bugId`
- FOREIGN KEY on `submitterId`
- INDEX on `bugId` (for getting all submissions for a bug)
- INDEX on `submitterId` (for getting user's submissions)
- INDEX on `status` (for filtering)

---

### 4. REWARDS Table

**Purpose:** Track bounty payments and earnings

```sql
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submitterId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  bugId UUID NOT NULL REFERENCES bugs(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  isProcessed BOOLEAN DEFAULT false,
  processedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns:**
- **id**: Unique identifier (UUID)
- **submitterId**: Foreign key to users table (winner)
- **bugId**: Foreign key to bugs table
- **amount**: Reward amount (same as bug.bountyAmount)
- **isProcessed**: Payment status (false = pending, true = paid)
- **processedAt**: Timestamp when payment was processed
- **createdAt/updatedAt**: Timestamps

**Workflow:**
1. Submission approved → Reward created with isProcessed = false
2. Payment gateway processes → isProcessed = true, processedAt set
3. User's totalEarnings updated

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `submitterId`
- FOREIGN KEY on `bugId`
- INDEX on `isProcessed` (for payment processing)
- INDEX on `submitterId` (for user's rewards)

---

## Data Flow & Relationships

### Creating a Bug
```
User creates bug
  ↓
Bug record created (status='Open', creatorId=user.id)
  ↓
Bug accepts submissions
```

### Submitting a Fix
```
User submits fix
  ↓
Submission created (status='Pending', bugId=bug.id, submitterId=user.id)
  ↓
Bug.submissionCount incremented
  ↓
Creator notified (future: email)
```

### Approving & Awarding
```
Creator reviews submission
  ↓
Creator approves submission
  ↓
Submission.status = 'Approved'
  ↓
Submission.isWinner = true
  ↓
Bug.winnerId = submitter.id
  ↓
Bug.status = 'Closed'
  ↓
Reward created
  ↓
User.totalEarnings increased
  ↓
User.bugsResolved incremented
```

---

## Enum Values

### User Roles
```
'user'   - Regular user (post bugs, submit fixes)
'admin'  - Administrator (manage all bugs, moderation)
```

### Bug Status
```
'Open'       - Accepting submissions
'In Review'  - Creator reviewing submissions
'Closed'     - Winner selected, bounty awarded
```

### Bug Severity
```
'Low'        - Minor issue
'Medium'     - Moderate issue
'High'       - Critical issue
'Critical'   - Severe vulnerability
```

### Submission Status
```
'Pending'    - Awaiting creator review
'Approved'   - Approved (creator selected as winner)
'Rejected'   - Rejected (creator provided feedback)
```

---

## Constraints & Business Rules

1. **One submission per user per bug**
   - User can only submit once for each bug

2. **Only one winner per bug**
   - Only one submission can be approved per bug

3. **Creator cannot submit to own bugs**
   - Bug creator cannot submit solutions for their own bugs

4. **Proof data validation**
   - Proof field accepts array of strings (URLs)
   - Can be null/empty (optional)

5. **Rating scale**
   - Rating field: 1-5 stars (optional)
   - Only set when submission approved

6. **Soft deletes**
   - Users marked inactive instead of deleted (isActive flag)
   - Foreign key cascades ensure data integrity

---

## Database Migrations

The database schema is managed using Sequelize ORM. Models automatically handle:
- Table creation
- Column definitions
- Relationships
- Default values
- Timestamps

```bash
# Run migrations (happens on server startup)
npm run dev

# Check current schema
psql -U postgres -d bug_bounty_db -c "\dt"
```

---

## Query Examples

### Get all open bugs
```sql
SELECT * FROM bugs WHERE status = 'Open' ORDER BY createdAt DESC;
```

### Get submissions for a bug
```sql
SELECT s.*, u.name, u.email FROM submissions s
JOIN users u ON s.submitterId = u.id
WHERE s.bugId = 'bug-id' ORDER BY s.createdAt DESC;
```

### Get user's total earnings
```sql
SELECT SUM(amount) as totalEarnings FROM rewards 
WHERE submitterId = 'user-id' AND isProcessed = true;
```

### Get bug statistics
```sql
SELECT 
  COUNT(*) as totalBugs,
  SUM(CASE WHEN status = 'Open' THEN 1 ELSE 0 END) as openBugs,
  SUM(CASE WHEN status = 'Closed' THEN 1 ELSE 0 END) as closedBugs,
  SUM(bountyAmount) as totalBounty
FROM bugs WHERE creatorId = 'user-id';
```

---

## Performance Considerations

1. **Indexes on Foreign Keys**: All FK columns have indexes for faster joins
2. **Submission Count Counter**: Pre-calculated on bugs table for faster stats
3. **User Earnings Denormalization**: Cached totalEarnings to avoid aggregation queries
4. **Soft Deletes**: Using isActive flag allows recovery and audit trails
5. **JSON Storage**: Proof data stored as JSON for flexibility with array of URLs

---

## Backup & Recovery

Recommended backup strategy:
```bash
# Full database backup
pg_dump -U postgres bug_bounty_db > backup.sql

# Restore from backup
psql -U postgres bug_bounty_db < backup.sql

# Backup schedule: Daily at 2 AM
```
