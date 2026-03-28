# Permissions and Access Control

Uprofile's access control system provides fine-grained permission management for AI agents.

## Overview

The access module enables:
- Permission grants (subject, action, resource)
- Role-based access management
- Audit logging
- Dynamic permission evaluation

## Access Grants

An access grant consists of three components:

```typescript
await agent.access.grant(
  subject,    // 'user-123' or '*' for any
  action,     // 'read', 'write', 'execute', 'delete'
  resource    // 'resource-id' or '*' for any
);
```

## Grant Examples

```typescript
// Allow user to read resource
await agent.access.grant('user-123', 'read', 'doc-456');

// Allow user to perform any action on resource
await agent.access.grant('user-123', '*', 'workspace-789');

// Allow any user to read public resource
await agent.access.grant('*', 'read', 'public-data');

// Restrict: no grants = no access
```

## Permission Matrix

| Action | Description |
|--------|-------------|
| read | View/retrieve resource |
| write | Modify resource |
| execute | Run/invoke resource |
| delete | Remove resource |

## Subject Types

- **Specific User**: `user-{id}`
- **Wildcard**: `*` (any user)
- **Agent**: `agent-{id}`
- **Role**: `role-{name}`

## Listing Grants

```typescript
const grants = await agent.access.list();
// Returns array of all grants for agent
```

## Best Practices

- Principle of least privilege
- Regular grant audits
- Revoke unused permissions
- Document permission policies
- Log permission checks

## API

```
GET /api/v1/access-grants/{agentId}
POST /api/v1/access-grants/{agentId}
```

## Security Considerations

- Grants are immutable (create new, don't modify)
- All grant operations are logged
- Evaluation happens at request time
- Caching recommended for performance
- Regular compliance reviews required
