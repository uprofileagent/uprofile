# Memory Model

Uprofile's memory system provides persistent, structured storage for agent data and operations.

## Overview

The memory module enables:
- Persistent event logging
- Structured data storage
- Historical retrieval
- Audit trails

## Memory Types

#### Activity
Logs of agent actions and decisions:
```typescript
await agent.memory.add('activity', {
  action: 'send_email',
  recipient: 'user@example.com',
  timestamp: Date.now(),
});
```

#### Operation
Business process completions:
```typescript
await agent.memory.add('operation', {
  type: 'payment_processed',
  amount: 100,
  status: 'completed',
});
```

#### Interaction
External service interactions:
```typescript
await agent.memory.add('interaction', {
  service: 'external-api',
  method: 'GET',
  response_code: 200,
  duration_ms: 245,
});
```

#### Context
Contextual snapshots:
```typescript
await agent.memory.add('context_snapshot', {
  user_id: 'user-123',
  workspace: 'production',
  timestamp: Date.now(),
});
```

## Retrieving Memory

```typescript
// Get all memories (limited to last 50)
const memories = await agent.memory.list(50);

// Returns array of { type, data, created_at }
```

## Storage

- Persistent PostgreSQL backend
- Indexed by agent_id and created_at
- Supports JSON queries
- Retention policies configurable

## Best Practices

- Use consistent memory types
- Include timestamps in data
- Log important operations
- Regular cleanup of old entries
- Use for compliance and auditing

## API

```
GET /api/v1/memory/{agentId}
POST /api/v1/memory/{agentId}
```
