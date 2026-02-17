# Rewards Module - API Documentation

## Overview
The Rewards Module handles reward management and payment processing. When a submission is approved, a reward is automatically created. Users can track their rewards, claim them, and view their reward history and summary statistics.

---

## Base URL
```
http://localhost:5000/api/rewards
```

## Authentication
All endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Reward Data Model

### Reward Object
```json
{
  "id": "uuid",
  "bugId": "uuid",
  "userId": "uuid",
  "amount": "decimal",
  "status": "Pending | Processing | Completed | Failed",
  "paymentMethod": "string (nullable)",
  "paymentId": "string (nullable)",
  "notes": "string (nullable)",
  "claimedAt": "ISO 8601 timestamp (nullable)",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp",
  "user": {
    "id": "uuid",
    "name": "string",
    "email": "string"
  },
  "bug": {
    "id": "uuid",
    "title": "string",
    "bountyAmount": "decimal"
  }
}
```

### Reward Status Flow
```
Pending (Initial)
  ↓
Processing (Admin reviewing)
  ↓
Either:
  a) Completed (Payment successful)
  b) Failed (Payment failed)
```

### Field Constraints
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| amount | decimal | > 0 | Auto-set from bug bounty |
| status | enum | 'Pending' \| 'Processing' \| 'Completed' \| 'Failed' | Default: 'Pending' |
| paymentMethod | string | Any string | Optional (PayPal, Bank Transfer, etc.) |
| paymentId | string | Unique | Optional (transaction ID) |
| claimedAt | timestamp | ISO 8601 | Set when status = 'Completed' |

---

## Endpoints

### 1. Get User's Rewards
Retrieve all rewards for the authenticated user.

**Endpoint:** `GET /user/my-rewards`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
```
status (string, optional): Filter by status (Pending, Processing, Completed, Failed)
page (integer, optional): Page number, default 1
limit (integer, optional): Items per page, default 10
```

**Example Request:**
```
GET /user/my-rewards?status=Completed&page=1&limit=10
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "User rewards fetched successfully",
  "count": 3,
  "rewards": [
    {
      "id": "reward-001",
      "bugId": "bug-1",
      "userId": "user-1",
      "amount": "500.00",
      "status": "Completed",
      "paymentMethod": "PayPal",
      "paymentId": "TXN123456",
      "notes": "Payment processed successfully",
      "claimedAt": "2026-02-15T11:30:00Z",
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T11:30:00Z",
      "bug": {
        "id": "bug-1",
        "title": "XSS Vulnerability in Search Bar",
        "bountyAmount": "500.00"
      }
    },
    {
      "id": "reward-002",
      "bugId": "bug-2",
      "userId": "user-1",
      "amount": "300.00",
      "status": "Pending",
      "paymentMethod": null,
      "paymentId": null,
      "claimedAt": null,
      "createdAt": "2026-02-15T09:00:00Z",
      "updatedAt": "2026-02-15T09:00:00Z",
      "bug": {
        "id": "bug-2",
        "title": "SQL Injection in Login",
        "bountyAmount": "300.00"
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
- `200`: Rewards retrieved successfully
- `401`: Unauthorized
- `500`: Server error

---

### 2. Get Reward by ID
Retrieve details of a specific reward.

**Endpoint:** `GET /:rewardId`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
```
rewardId (string, UUID format): The ID of the reward
```

**Example Request:**
```
GET /reward-001
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Reward fetched successfully",
  "reward": {
    "id": "reward-001",
    "bugId": "bug-1",
    "userId": "user-1",
    "amount": "500.00",
    "status": "Completed",
    "paymentMethod": "PayPal",
    "paymentId": "TXN123456",
    "notes": "Payment processed successfully",
    "claimedAt": "2026-02-15T11:30:00Z",
    "createdAt": "2026-02-15T10:30:00Z",
    "updatedAt": "2026-02-15T11:30:00Z",
    "user": {
      "id": "user-1",
      "name": "Jane Smith",
      "email": "jane@example.com"
    },
    "bug": {
      "id": "bug-1",
      "title": "XSS Vulnerability in Search Bar",
      "bountyAmount": "500.00"
    }
  }
}
```

**Error Response (404):**
```json
{
  "error": "Reward not found"
}
```

**Error Response (401):**
```json
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200`: Reward retrieved successfully
- `401`: Unauthorized
- `404`: Reward not found

---

### 3. Get Reward Summary
Retrieve a summary of the user's reward statistics.

**Endpoint:** `GET /user/summary`

**Authentication:** Required (Bearer Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Reward summary fetched successfully",
  "summary": {
    "totalEarned": "5500.00",
    "totalPending": "1200.00",
    "totalProcessing": "800.00",
    "totalWithdrawn": "3500.00",
    "rewardCount": 12,
    "pendingCount": 2,
    "completedCount": 8,
    "failedCount": 1,
    "averageRewardAmount": "458.33",
    "highestReward": "1000.00",
    "lowestReward": "100.00"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200`: Summary retrieved successfully
- `401`: Unauthorized
- `500`: Server error

---

### 4. Get All Pending Rewards (Admin Only)
Retrieve all pending rewards requiring admin review.

**Endpoint:** `GET /admin/pending`

**Authentication:** Required (Bearer Token - Admin Role)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "message": "Pending rewards fetched successfully",
  "count": 5,
  "rewards": [
    {
      "id": "reward-001",
      "userId": "user-1",
      "bugId": "bug-1",
      "amount": "500.00",
      "status": "Pending",
      "createdAt": "2026-02-15T10:30:00Z",
      "updatedAt": "2026-02-15T10:30:00Z",
      "user": {
        "id": "user-1",
        "name": "Jane Smith",
        "email": "jane@example.com"
      },
      "bug": {
        "id": "bug-1",
        "title": "XSS Vulnerability in Search Bar"
      }
    }
  ]
}
```

**Error Response (403 - Not Admin):**
```json
{
  "error": "Admin access required"
}
```

**Status Codes:**
- `200`: Pending rewards retrieved successfully
- `401`: Unauthorized
- `403`: Admin access required
- `500`: Server error

---

### 5. Update Reward Status (Admin Only)
Update reward status and payment details (admin only).

**Endpoint:** `PUT /:rewardId`

**Authentication:** Required (Bearer Token - Admin Role)

**Request Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters:**
```
rewardId (string, UUID format): The ID of the reward to update
```

**Request Body:**
```json
{
  "status": "Processing",
  "paymentMethod": "PayPal",
  "paymentId": "TXN123456789",
  "notes": "Payment initiated, processing..."
}
```

**For Completing Payment:**
```json
{
  "status": "Completed",
  "paymentMethod": "Bank Transfer",
  "paymentId": "BTR987654321",
  "notes": "Payment successfully transferred to user's bank account"
}
```

**Validation Rules:**
- `status`: One of 'Pending', 'Processing', 'Completed', 'Failed' (required)
- `paymentMethod`: String (optional)
- `paymentId`: String, must be unique (optional)
- `notes`: String (optional)
- Only admin can update

**Success Response (200):**
```json
{
  "message": "Reward status updated successfully",
  "reward": {
    "id": "reward-001",
    "bugId": "bug-1",
    "userId": "user-1",
    "amount": "500.00",
    "status": "Processing",
    "paymentMethod": "PayPal",
    "paymentId": "TXN123456789",
    "notes": "Payment initiated, processing...",
    "claimedAt": null,
    "updatedAt": "2026-02-15T11:00:00Z"
  }
}
```

**Error Response (400 - Invalid Status):**
```json
{
  "error": "Invalid status provided"
}
```

**Error Response (403 - Not Admin):**
```json
{
  "error": "Admin access required"
}
```

**Error Response (404):**
```json
{
  "error": "Reward not found"
}
```

**Status Codes:**
- `200`: Reward status updated successfully
- `400`: Invalid data or duplicate paymentId
- `401`: Unauthorized
- `403`: Admin access required
- `404`: Reward not found

---

## Status Codes Reference

| Code | Meaning | Use Case |
|------|---------|----------|
| 200 | OK | Successful GET, PUT requests |
| 400 | Bad Request | Validation errors, invalid status |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Admin access required |
| 404 | Not Found | Reward doesn't exist |
| 500 | Internal Server Error | Server-side error |

---

## Reward Lifecycle

### Complete Workflow
```
1. User submits solution → Submission: Pending
   ↓
2. Bug creator approves → Submission: Approved
   ↓
3. Reward auto-created → Reward: Pending
   ↓
4. Admin reviews → Reward: Processing
   ↓
5. Admin processes payment → Reward: Completed (with claimedAt)
   ↓
6. User receives funds
```

### Possible Failure Flow
```
Reward: Pending
   ↓
Admin reviews payment issues
   ↓
Reward: Failed (with notes explaining issue)
   ↓
Admin can retry or contact user
```

---

## React Integration Examples

### Get User's Rewards
```javascript
const fetchMyRewards = async (filters = {}) => {
  try {
    const token = localStorage.getItem('token');
    const params = new URLSearchParams({
      page: filters.page || 1,
      limit: filters.limit || 10,
      ...(filters.status && { status: filters.status })
    });

    const response = await fetch(`http://localhost:5000/api/rewards/user/my-rewards?${params}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch rewards');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch rewards error:', error.message);
  }
};
```

### Get Reward Summary
```javascript
const fetchRewardSummary = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:5000/api/rewards/user/summary', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch summary');
    }

    const data = await response.json();
    return data.summary;
  } catch (error) {
    console.error('Fetch summary error:', error.message);
  }
};
```

### Get Reward by ID
```javascript
const fetchRewardById = async (rewardId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:5000/api/rewards/${rewardId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch reward');
    }

    const data = await response.json();
    return data.reward;
  } catch (error) {
    console.error('Fetch reward error:', error.message);
  }
};
```

### Display Reward Status (Helper)
```javascript
const getRewardStatusColor = (status) => {
  const colors = {
    'Pending': '#FFA500',      // Orange
    'Processing': '#4169E1',   // Blue
    'Completed': '#32CD32',    // Lime Green
    'Failed': '#FF6347'        // Tomato Red
  };
  return colors[status] || '#808080';
};

const getRewardStatusLabel = (status) => {
  const labels = {
    'Pending': 'Awaiting Review',
    'Processing': 'Being Processed',
    'Completed': 'Received',
    'Failed': 'Payment Failed'
  };
  return labels[status] || status;
};
```

### Reward Card Component Example
```javascript
const RewardCard = ({ reward }) => {
  return (
    <div className="reward-card">
      <div className="reward-header">
        <h3>{reward.bug.title}</h3>
        <span className={`status ${reward.status.toLowerCase()}`}>
          {getRewardStatusLabel(reward.status)}
        </span>
      </div>
      
      <div className="reward-amount">
        ${parseFloat(reward.amount).toFixed(2)}
      </div>
      
      <div className="reward-details">
        <p><strong>Status:</strong> {reward.status}</p>
        <p><strong>Date:</strong> {new Date(reward.createdAt).toLocaleDateString()}</p>
        {reward.paymentId && (
          <p><strong>Transaction:</strong> {reward.paymentId}</p>
        )}
      </div>
      
      {reward.notes && (
        <div className="reward-notes">
          <strong>Notes:</strong> {reward.notes}
        </div>
      )}
    </div>
  );
};
```

---

## Best Practices

1. **Track Payment Status**: Always check reward status before assuming payment
2. **Verify Transaction IDs**: Keep track of PaymentId for record-keeping
3. **Handle Failures Gracefully**: Display user-friendly messages for failed payments
4. **Regular Updates**: Show reward summary on dashboard
5. **Notifications**: Notify users when rewards are completed
6. **Admin Communication**: Maintain notes for transparency

---

## Payment Methods Supported
- PayPal
- Bank Transfer
- Stripe
- Crypto (if applicable)
- Check/Wire Transfer

---

## Common Issues & Solutions

### Issue: Reward Status Stuck in "Pending"
**Solution:** Contact admin to verify submission was properly approved

### Issue: Payment Failed
**Possible Causes:**
- Invalid payment details
- Insufficient funds
- Payment processor error
- Account verification needed

**Solution:** Admin will update notes with reason, user should check email

### Issue: Missing Rewards
**Solution:** Verify submission was marked as "Approved" and check reward creation timestamp

---

*Last Updated: 2026-02-15*
