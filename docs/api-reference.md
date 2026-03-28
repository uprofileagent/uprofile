# API Reference

Complete REST API documentation for Uprofile.

## Base URL

```
https://api.uprofileai.com/api/v1
```

## Authentication

All requests require a Bearer token in the Authorization header:

```
Authorization: Bearer <your-api-key>
```

## Profile Endpoints

### Get Profile
```
GET /profile/{agentId}
```

### Update Profile
```
PUT /profile/{agentId}
```

## Context Endpoints

### Get Context
```
GET /context/{agentId}
```

### Set Context Value
```
POST /context/{agentId}
Content-Type: application/json

{
  "key": "user_id",
  "value": "user-123"
}
```

## Memory Endpoints

### Get Memory
```
GET /memory/{agentId}?limit=50
```

### Add Memory
```
POST /memory/{agentId}
Content-Type: application/json

{
  "type": "operation",
  "data": { "status": "completed" }
}
```

## Trust Endpoints

### Get Trust Score
```
GET /trust/{agentId}/{serviceName}
```

### Update Trust Score
```
POST /trust/{agentId}/{serviceName}
Content-Type: application/json

{
  "score": 0.85
}
```

## Access Grant Endpoints

### Get Access Grants
```
GET /access-grants/{agentId}
```

### Create Access Grant
```
POST /access-grants/{agentId}
Content-Type: application/json

{
  "subject": "user-123",
  "action": "read",
  "resource": "resource-456"
}
```

## Response Format

All responses are JSON:

```json
{
  "success": true,
  "data": {
    ...
  }
}
```

## Error Responses

```json
{
  "error": "Description of the error",
  "status": 400
}
```
