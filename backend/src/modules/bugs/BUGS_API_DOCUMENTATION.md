# Bugs Module - API Documentation

## Overview
The Bugs Module handles the creation, management, and tracking of bug reports in the bounty hunting platform. Users can post bugs with bounty amounts, search for bugs, and track submissions against their bugs.

---

## Base URL
```
http://localhost:5000/api/bugs
```

## Authentication
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Bug Data Model

### Bug Object
```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "bountyAmount": "decimal",
  "status": "Open | In Review | Closed",
  "severity": "Low | Medium | High | Critical",
  "category": "string",
  "creatorId": "uuid",
  "winnerId": "uuid (nullable)",
  "isRewarded": "boolean",
  "submissionCount": "integer",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp",
  "creator": {
    "id": "uuid",
    "name": "string",
    "email": "string"
  },
  "submissions": [
    {
      "id": "uuid",
      "status": "Pending | Approved | Rejected"
    }
  ],
  "winner": {
    "id": "uuid",
    "name": "string",
    "email": "string"
  }
}
```

### Field Constraints
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| title | string | Min: 3, Max: 200 | Required |
| description | string | Min: 10 characters | Required |
| bountyAmount | decimal | > 0 | Required |
| status | enum | 'Open' \| 'In Review' \| 'Closed' | Default: 'Open' |
| severity | enum | 'Low' \| 'Medium' \| 'High' \| 'Critical' | Default: 'Medium' |
| category | string | Any string | Optional |
| isRewarded | boolean | true \| false | Default: false |
| submissionCount | integer | >= 0 | Auto-incremented |

---

## Endpoints

### 1. Create Bug
Post a new bug with bounty amount.

**Endpoint:** `POST /`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "XSS Vulnerability in Search Bar",
  "description": "Found a stored XSS vulnerability in the search functionality that allows users to inject malicious scripts.",
  "bountyAmount": 500,
  "category": "Security",
  "severity": "High"
}
```

**Validation Rules:**
- `title`: String, 3-200 characters (required)
- `description`: String, minimum 10 characters (required)
- `bountyAmount`: Number, must be greater than 0 (required)
- `category`: String (optional)
- `severity`: One of 'Low', 'Medium', 'High', 'Critical' (optional, default: 'Medium')

**Success Response (201):**
```json
{
  "message": "Bug posted successfully",
  "bug": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "XSS Vulnerability in Search Bar",
    "description": "Found a stored XSS vulnerability in the search functionality...",
    "bountyAmount": "500.00",
    "status": "Open",
    "severity": "High",
    "category": "Security",
    "creatorId": "550e8400-e29b-41d4-a716-446655440001",
    "isRewarded": false,
    "submissionCount": 0,
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T10:30:00Z"
  }
}
```

**Error Response (400 - Validation Error):**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "title",
      "message": "Title must be at least 3 characters"
    }
  ]
}
```

**Status Codes:**
- `201`: Bug created successfully
- `400`: Validation error
- `401`: Unauthorized

---

### 2. Get All Bugs
Retrieve all bugs with pagination and filtering.

**Endpoint:** `GET /`

**Authentication:** Not required

**Query Parameters:**
```
page (integer, optional): Page number, default 1
limit (integer, optional): Items per page, default 10
status (string, optional): Filter by status (Open, In Review, Closed)
severity (string, optional): Filter by severity (Low, Medium, High, Critical)
category (string, optional): Filter by category
```

**Example Request:**
```
GET /?page=1&limit=10&status=Open&severity=High
```

**Success Response (200):**
```json
{
  "message": "Bugs fetched successfully",
  "totalBugs": 25,
  "totalPages": 3,
  "currentPage": 1,
  "bugs": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "XSS Vulnerability in Search Bar",
      "description": "Found a stored XSS vulnerability...",
      "bountyAmount": "500.00",
      "status": "Open",
      "severity": "High",
      "category": "Security",
      "submissionCount": 2,
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T10:30:00Z",
      "creator": {
        "id": "550e8400-e29b-41d4-a716-446655440001",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "submissions": [
        { "id": "uuid1", "status": "Pending" },
        { "id": "uuid2", "status": "Approved" }
      ]
    }
  ]
}
```

**Error Response (500):**
```json
{
  "error": "Internal server error"
}
```

**Status Codes:**
- `200`: Bugs retrieved successfully
- `500`: Server error

---

### 3. Get Bug by ID
Retrieve details of a specific bug including submissions.

**Endpoint:** `GET /:bugId`

**Authentication:** Not required

**URL Parameters:**
```
bugId (string, UUID format): The ID of the bug to retrieve
```

**Example Request:**
```
GET /550e8400-e29b-41d4-a716-446655440000
```

**Success Response (200):**
```json
{
  "message": "Bug details fetched successfully",
  "bug": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "XSS Vulnerability in Search Bar",
    "description": "Found a stored XSS vulnerability in the search functionality that allows users to inject malicious scripts.",
    "bountyAmount": "500.00",
    "status": "Open",
    "severity": "High",
    "category": "Security",
    "submissionCount": 3,
    "isRewarded": false,
    "creatorId": "550e8400-e29b-41d4-a716-446655440001",
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T10:30:00Z",
    "creator": {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "submissions": [
      {
        "id": "sub-1",
        "submitter": {
          "id": "user-1",
          "name": "Jane Smith"
        },
        "status": "Pending"
      },
      {
        "id": "sub-2",
        "submitter": {
          "id": "user-2",
          "name": "Bob Johnson"
        },
        "status": "Approved"
      }
    ],
    "winner": null
  }
}
```

**Error Response (404):**
```json
{
  "error": "Bug not found"
}
```

**Status Codes:**
- `200`: Bug retrieved successfully
- `404`: Bug not found

---

### 4. Update Bug
Update bug details (only bug creator can update).

**Endpoint:** `PUT /:bugId`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters:**
```
bugId (string, UUID format): The ID of the bug to update
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description with more details",
  "bountyAmount": 750,
  "severity": "Critical",
  "category": "Critical Security"
}
```

**Validation Rules:**
- `title`: String, 3-200 characters (optional)
- `description`: String, minimum 10 characters (optional)
- `bountyAmount`: Number, must be greater than 0 (optional)
- `severity`: One of 'Low', 'Medium', 'High', 'Critical' (optional)
- `category`: String (optional)

**Success Response (200):**
```json
{
  "message": "Bug updated successfully",
  "bug": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Updated Title",
    "description": "Updated description with more details",
    "bountyAmount": "750.00",
    "severity": "Critical",
    "category": "Critical Security",
    "status": "Open",
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T11:00:00Z"
  }
}
```

**Error Response (400 - Not Author):**
```json
{
  "error": "Only bug creator can update this bug"
}
```

**Error Response (404):**
```json
{
  "error": "Bug not found"
}
```

**Status Codes:**
- `200`: Bug updated successfully
- `400`: Not authorized or validation error
- `401`: Unauthorized
- `404`: Bug not found

---

### 5. Delete Bug
Delete a bug (only bug creator can delete).

**Endpoint:** `DELETE /:bugId`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
```
bugId (string, UUID format): The ID of the bug to delete
```

**Example Request:**
```
DELETE /550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Bug deleted successfully",
  "bugId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Error Response (400 - Not Author):**
```json
{
  "error": "Only bug creator can delete this bug"
}
```

**Error Response (404):**
```json
{
  "error": "Bug not found"
}
```

**Status Codes:**
- `200`: Bug deleted successfully
- `400`: Not authorized
- `401`: Unauthorized
- `404`: Bug not found

---

### 6. Get My Bugs
Retrieve all bugs posted by the authenticated user.

**Endpoint:** `GET /my-bugs`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Your bugs fetched successfully",
  "count": 3,
  "bugs": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "XSS Vulnerability in Search Bar",
      "description": "Found a stored XSS vulnerability...",
      "bountyAmount": "500.00",
      "status": "Open",
      "severity": "High",
      "category": "Security",
      "submissionCount": 2,
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T10:30:00Z"
    }
  ]
}
```

**Error Response (401):**
```json
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200`: Bugs retrieved successfully
- `401`: Unauthorized
- `500`: Server error

---

### 7. Search Bugs
Search bugs by keyword and filter by bounty range.

**Endpoint:** `GET /search`

**Authentication:** Not required

**Query Parameters:**
```
keyword (string, required): Search term for title or description
minBounty (number, optional): Minimum bounty amount
maxBounty (number, optional): Maximum bounty amount
```

**Example Request:**
```
GET /search?keyword=XSS&minBounty=100&maxBounty=1000
```

**Success Response (200):**
```json
{
  "message": "Bugs found",
  "count": 5,
  "bugs": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "XSS Vulnerability in Search Bar",
      "description": "Found a stored XSS vulnerability...",
      "bountyAmount": "500.00",
      "status": "Open",
      "severity": "High",
      "category": "Security",
      "submissionCount": 2,
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T10:30:00Z",
      "creator": {
        "id": "550e8400-e29b-41d4-a716-446655440001",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  ]
}
```

**Error Response (500):**
```json
{
  "error": "Search failed"
}
```

**Status Codes:**
- `200`: Search successful
- `500`: Server error

---

## Status Codes Reference

| Code | Meaning | Use Case |
|------|---------|----------|
| 200 | OK | Successful GET, PUT requests |
| 201 | Created | Successful POST (bug creation) |
| 400 | Bad Request | Validation errors, not authorized |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Bug doesn't exist |
| 500 | Internal Server Error | Server-side error |

---

## React Integration Examples

### Create Bug
```javascript
const createBug = async (bugData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/api/bugs', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bugData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data.bug;
  } catch (error) {
    console.error('Create bug error:', error.message);
  }
};
```

### Get All Bugs
```javascript
const fetchAllBugs = async (filters = {}) => {
  try {
    const params = new URLSearchParams({
      page: filters.page || 1,
      limit: filters.limit || 10,
      ...(filters.status && { status: filters.status }),
      ...(filters.severity && { severity: filters.severity }),
      ...(filters.category && { category: filters.category })
    });

    const response = await fetch(`http://localhost:5000/api/bugs?${params}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch bugs');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch bugs error:', error.message);
  }
};
```

### Get Bug by ID
```javascript
const fetchBugById = async (bugId) => {
  try {
    const response = await fetch(`http://localhost:5000/api/bugs/${bugId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch bug');
    }

    const data = await response.json();
    return data.bug;
  } catch (error) {
    console.error('Fetch bug error:', error.message);
  }
};
```

### Update Bug
```javascript
const updateBug = async (bugId, updateData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:5000/api/bugs/${bugId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data.bug;
  } catch (error) {
    console.error('Update bug error:', error.message);
  }
};
```

### Delete Bug
```javascript
const deleteBug = async (bugId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:5000/api/bugs/${bugId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Delete bug error:', error.message);
  }
};
```

### Get My Bugs
```javascript
const fetchMyBugs = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/api/bugs/my-bugs', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch your bugs');
    }

    const data = await response.json();
    return data.bugs;
  } catch (error) {
    console.error('Fetch my bugs error:', error.message);
  }
};
```

### Search Bugs
```javascript
const searchBugs = async (keyword, filters = {}) => {
  try {
    const params = new URLSearchParams({
      keyword,
      ...(filters.minBounty && { minBounty: filters.minBounty }),
      ...(filters.maxBounty && { maxBounty: filters.maxBounty })
    });

    const response = await fetch(`http://localhost:5000/api/bugs/search?${params}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Search failed');
    }

    const data = await response.json();
    return data.bugs;
  } catch (error) {
    console.error('Search bugs error:', error.message);
  }
};
```

---

## Severity Levels

| Level | Priority | What It Means |
|-------|----------|---------------|
| Critical | P0 | System-breaking, data loss, security breach |
| High | P1 | Major functionality broken, significant impact |
| Medium | P2 | Minor feature broken, workaround available |
| Low | P3 | UX improvement, cosmetic issue, nice-to-have fix |

---

## Common Workflows

### 1. Create and Track a Bug
```
1. User creates bug with POST /
2. Bug appears with status 'Open'
3. Other users can submit solutions via /submissions
4. Bug creator reviews submissions
5. Approved submission winner receives reward
```

### 2. Search and Apply for Bugs
```
1. User searches bugs with GET /search?keyword=XSS
2. User views bug details with GET /:bugId
3. User creates submission for the bug
4. Submission status updates as creator reviews
```

---

*Last Updated: 2026-02-15*
