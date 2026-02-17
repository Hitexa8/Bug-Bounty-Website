# Submissions Module - API Documentation

## Overview
The Submissions Module manages bug fix submissions from security researchers. Users submit solutions/fixes for posted bugs, which are then reviewed and approved by the bug creator. Approved submissions lead to reward creation.

---

## Base URL
```
http://localhost:5000/api/submissions
```

## Authentication
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Submission Data Model

### Submission Object
```json
{
  "id": "uuid",
  "bugId": "uuid",
  "submitterId": "uuid",
  "description": "string",
  "proof": "object (JSON)",
  "status": "Pending | Approved | Rejected",
  "isWinner": "boolean",
  "feedback": "string (nullable)",
  "rating": "integer 1-5 (nullable)",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp",
  "submitter": {
    "id": "uuid",
    "name": "string",
    "email": "string"
  },
  "bug": {
    "id": "uuid",
    "title": "string",
    "bountyAmount": "decimal",
    "status": "string"
  }
}
```

### Proof Object Example
```json
{
  "images": ["https://example.com/proof1.png", "https://example.com/proof2.png"],
  "videos": ["https://example.com/proof.mp4"],
  "links": ["https://example.com/detailed-proof"],
  "details": "Additional proof details"
}
```

### Field Constraints
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| bugId | uuid | Valid bug ID | Required |
| description | string | Min: 10 characters | Required |
| proof | object | JSON object | Optional |
| status | enum | 'Pending' \| 'Approved' \| 'Rejected' | Default: 'Pending' |
| isWinner | boolean | true \| false | Default: false |
| feedback | string | Any text | Optional |
| rating | integer | 1-5 | Optional |

---

## Endpoints

### 1. Create Submission
Submit a fix/solution for a bug.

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
  "bugId": "550e8400-e29b-41d4-a716-446655440000",
  "description": "Found the XSS vulnerability in the search input validation. The application was not properly escaping user input before rendering it in the DOM. I've identified the vulnerable function and provided a fix.",
  "proof": {
    "images": ["https://example.com/vulnerability.png", "https://example.com/fix.png"],
    "videos": ["https://example.com/proof.mp4"],
    "details": "Proof includes screenshots of the vulnerability and video demonstration of the fix"
  }
}
```

**Validation Rules:**
- `bugId`: Valid UUID (required)
- `description`: String, minimum 10 characters (required)
- `proof`: JSON object (optional)
- User cannot submit twice for same bug

**Success Response (201):**
```json
{
  "message": "Submission created successfully",
  "submission": {
    "id": "sub-001",
    "bugId": "550e8400-e29b-41d4-a716-446655440000",
    "submitterId": "550e8400-e29b-41d4-a716-446655440001",
    "description": "Found the XSS vulnerability in the search input validation...",
    "proof": {
      "images": ["https://example.com/vulnerability.png", "https://example.com/fix.png"],
      "videos": ["https://example.com/proof.mp4"],
      "details": "Proof includes screenshots..."
    },
    "status": "Pending",
    "isWinner": false,
    "feedback": null,
    "rating": null,
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T10:30:00Z"
  }
}
```

**Error Response (400 - Bug Not Found):**
```json
{
  "error": "Bug not found"
}
```

**Error Response (400 - Bug Closed):**
```json
{
  "error": "Cannot submit for a closed bug"
}
```

**Error Response (400 - Duplicate Submission):**
```json
{
  "error": "You have already submitted for this bug"
}
```

**Status Codes:**
- `201`: Submission created successfully
- `400`: Validation error, bug closed, or duplicate submission
- `401`: Unauthorized

---

### 2. Get Submissions by Bug
Retrieve all submissions for a specific bug.

**Endpoint:** `GET /bug/:bugId`

**Authentication:** Not required

**URL Parameters:**
```
bugId (string, UUID format): The ID of the bug
```

**Example Request:**
```
GET /bug/550e8400-e29b-41d4-a716-446655440000
```

**Success Response (200):**
```json
{
  "message": "Submissions fetched successfully",
  "count": 3,
  "submissions": [
    {
      "id": "sub-001",
      "bugId": "550e8400-e29b-41d4-a716-446655440000",
      "submitterId": "user-1",
      "description": "Found the XSS vulnerability...",
      "status": "Approved",
      "isWinner": true,
      "rating": 5,
      "feedback": "Excellent submission with clear proof",
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T11:00:00Z",
      "submitter": {
        "id": "user-1",
        "name": "Jane Smith",
        "email": "jane@example.com"
      }
    },
    {
      "id": "sub-002",
      "bugId": "550e8400-e29b-41d4-a716-446655440000",
      "submitterId": "user-2",
      "description": "Another approach to fix...",
      "status": "Pending",
      "isWinner": false,
      "rating": null,
      "feedback": null,
      "createdAt": "2026-02-15T10:45:00Z",
      "updatedAt": "2026-02-15T10:45:00Z",
      "submitter": {
        "id": "user-2",
        "name": "Bob Johnson",
        "email": "bob@example.com"
      }
    }
  ]
}
```

**Error Response (404):**
```json
{
  "error": "Bug not found"
}
```

**Status Codes:**
- `200`: Submissions retrieved successfully
- `404`: Bug not found

---

### 3. Get Submission by ID
Retrieve details of a specific submission.

**Endpoint:** `GET /:submissionId`

**Authentication:** Not required

**URL Parameters:**
```
submissionId (string, UUID format): The ID of the submission
```

**Example Request:**
```
GET /sub-001
```

**Success Response (200):**
```json
{
  "message": "Submission fetched successfully",
  "submission": {
    "id": "sub-001",
    "bugId": "550e8400-e29b-41d4-a716-446655440000",
    "submitterId": "user-1",
    "description": "Found the XSS vulnerability in the search input validation...",
    "proof": {
      "images": ["https://example.com/vulnerability.png"],
      "videos": ["https://example.com/proof.mp4"]
    },
    "status": "Approved",
    "isWinner": true,
    "rating": 5,
    "feedback": "Excellent submission",
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T11:00:00Z",
    "submitter": {
      "id": "user-1",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "bug": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "XSS Vulnerability in Search Bar",
      "bountyAmount": "500.00",
      "status": "In Review"
    }
  }
}
```

**Error Response (404):**
```json
{
  "error": "Submission not found"
}
```

**Status Codes:**
- `200`: Submission retrieved successfully
- `404`: Submission not found

---

### 4. Get My Submissions
Retrieve all submissions created by the authenticated user.

**Endpoint:** `GET /my-submissions`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Your submissions fetched successfully",
  "count": 5,
  "submissions": [
    {
      "id": "sub-001",
      "bugId": "bug-1",
      "description": "Found the XSS vulnerability...",
      "status": "Approved",
      "isWinner": true,
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T11:00:00Z",
      "bug": {
        "id": "bug-1",
        "title": "XSS Vulnerability in Search Bar",
        "bountyAmount": "500.00",
        "status": "In Review"
      }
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
- `200`: Submissions retrieved successfully
- `401`: Unauthorized
- `500`: Server error

---

### 5. Update Submission
Update a submission (only submitter can update if status is Pending).

**Endpoint:** `PUT /:submissionId`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters:**
```
submissionId (string, UUID format): The ID of the submission
```

**Request Body:**
```json
{
  "description": "Updated description with additional findings",
  "proof": {
    "images": ["https://example.com/new-proof.png"],
    "details": "Additional proof details"
  }
}
```

**Validation Rules:**
- `description`: String, minimum 10 characters (optional)
- `proof`: JSON object (optional)
- Only submitter can update pending submissions

**Success Response (200):**
```json
{
  "message": "Submission updated successfully",
  "submission": {
    "id": "sub-001",
    "bugId": "bug-1",
    "description": "Updated description with additional findings",
    "proof": {
      "images": ["https://example.com/new-proof.png"],
      "details": "Additional proof details"
    },
    "status": "Pending",
    "updatedAt": "2026-02-15T10:45:00Z"
  }
}
```

**Error Response (400 - Cannot Update):**
```json
{
  "error": "Cannot update non-pending submissions"
}
```

**Status Codes:**
- `200`: Submission updated successfully
- `400`: Not authorized or submission already approved/rejected
- `401`: Unauthorized
- `404`: Submission not found

---

### 6. Delete Submission
Delete a submission (only submitter can delete if status is Pending).

**Endpoint:** `DELETE /:submissionId`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
```
submissionId (string, UUID format): The ID of the submission to delete
```

**Success Response (200):**
```json
{
  "message": "Submission deleted successfully",
  "submissionId": "sub-001"
}
```

**Error Response (400):**
```json
{
  "error": "Cannot delete non-pending submissions"
}
```

**Status Codes:**
- `200`: Submission deleted successfully
- `400`: Cannot delete approved/rejected submissions
- `401`: Unauthorized
- `404`: Submission not found

---

### 7. Approve Submission
Approve a submission and mark as winner (only bug creator can approve).

**Endpoint:** `PUT /:submissionId/approve`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters:**
```
submissionId (string, UUID format): The ID of the submission to approve
```

**Request Body:**
```json
{
  "feedback": "Excellent work! Perfect fix for the vulnerability.",
  "rating": 5
}
```

**Validation Rules:**
- `feedback`: String (optional)
- `rating`: Integer 1-5 (optional)
- Only bug creator can approve

**Success Response (200):**
```json
{
  "message": "Submission approved successfully",
  "submission": {
    "id": "sub-001",
    "bugId": "bug-1",
    "submitterId": "user-1",
    "status": "Approved",
    "isWinner": true,
    "feedback": "Excellent work! Perfect fix for the vulnerability.",
    "rating": 5,
    "updatedAt": "2026-02-15T11:00:00Z"
  },
  "reward": {
    "id": "reward-1",
    "bugId": "bug-1",
    "userId": "user-1",
    "amount": "500.00",
    "status": "Pending"
  }
}
```

**Error Response (400 - Not Creator):**
```json
{
  "error": "Only bug creator can approve submissions"
}
```

**Status Codes:**
- `200`: Submission approved successfully
- `400`: Not authorized or submission already approved
- `401`: Unauthorized
- `404`: Submission not found

---

### 8. Reject Submission
Reject a submission with feedback (only bug creator can reject).

**Endpoint:** `PUT /:submissionId/reject`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters:**
```
submissionId (string, UUID format): The ID of the submission to reject
```

**Request Body:**
```json
{
  "feedback": "The proof provided does not adequately demonstrate the fix. Please resubmit with more detailed documentation."
}
```

**Validation Rules:**
- `feedback`: String (optional but recommended)
- Only bug creator can reject

**Success Response (200):**
```json
{
  "message": "Submission rejected successfully",
  "submission": {
    "id": "sub-001",
    "bugId": "bug-1",
    "status": "Rejected",
    "feedback": "The proof provided does not adequately demonstrate the fix...",
    "updatedAt": "2026-02-15T11:00:00Z"
  }
}
```

**Error Response (400 - Not Creator):**
```json
{
  "error": "Only bug creator can reject submissions"
}
```

**Status Codes:**
- `200`: Submission rejected successfully
- `400`: Not authorized or submission already rejected
- `401`: Unauthorized
- `404`: Submission not found

---

## Status Codes Reference

| Code | Meaning | Use Case |
|------|---------|----------|
| 200 | OK | Successful GET, PUT requests |
| 201 | Created | Successful POST (submission creation) |
| 400 | Bad Request | Validation errors, not authorized |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Submission or bug doesn't exist |
| 500 | Internal Server Error | Server-side error |

---

## Submission Workflow

### Typical Submission Lifecycle
```
1. Create Submission (Status: Pending)
   ↓
2. Bug creator reviews
   ↓
3. Either:
   a) Approve → Reward created (Status: Approved, isWinner: true)
   b) Reject → Resubmission possible (Status: Rejected)
   
4. If approved → Reward processing
```

---

## React Integration Examples

### Create Submission
```javascript
const createSubmission = async (bugId, submissionData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/api/submissions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        bugId,
        ...submissionData
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data.submission;
  } catch (error) {
    console.error('Create submission error:', error.message);
  }
};
```

### Get Submissions for Bug
```javascript
const fetchSubmissionsByBug = async (bugId) => {
  try {
    const response = await fetch(`http://localhost:5000/api/submissions/bug/${bugId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch submissions');
    }

    const data = await response.json();
    return data.submissions;
  } catch (error) {
    console.error('Fetch submissions error:', error.message);
  }
};
```

### Get My Submissions
```javascript
const fetchMySubmissions = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/api/submissions/my-submissions', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch submissions');
    }

    const data = await response.json();
    return data.submissions;
  } catch (error) {
    console.error('Fetch my submissions error:', error.message);
  }
};
```

### Approve Submission
```javascript
const approveSubmission = async (submissionId, approvalData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:5000/api/submissions/${submissionId}/approve`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(approvalData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Approve submission error:', error.message);
  }
};
```

### Reject Submission
```javascript
const rejectSubmission = async (submissionId, rejectionData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:5000/api/submissions/${submissionId}/reject`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(rejectionData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Reject submission error:', error.message);
  }
};
```

---

## Best Practices

1. **Proof Documentation**: Always include detailed proof with images/videos
2. **Clear Descriptions**: Write clear, detailed descriptions of your findings
3. **Update Before Rejection**: Update your submission if it's rejected and resubmit
4. **Follow Guidelines**: Ensure your submission meets the bug creator's requirements
5. **Professional Feedback**: When approving/rejecting, provide constructive feedback

---

*Last Updated: 2026-02-15*
