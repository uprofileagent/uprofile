# Quickstart Guide

Get started with Uprofile AI in minutes.

## Installation

```bash
npm install @uprofile/client
```

## Basic Usage

```typescript
import { Uprofile } from '@uprofile/client';

// Initialize the client
const agent = await Uprofile.bootstrap({
  identity: 'my-agent',
  apiUrl: 'http://localhost:3000',
  apiKey: 'your-api-key',
});

// Set context
await agent.context.set('user_id', 'user-123');

// Add to memory
await agent.memory.add('operation', {
  type: 'completed',
  timestamp: Date.now(),
});

// Get trust score
const score = await agent.trust.score('external-service');
console.log('Trust score:', score);

// Grant access
await agent.access.grant('user-123', 'read', 'resource-123');
```

## Next Steps

- [API Reference](./api-reference.md)
- [Trust Model](./trust-model.md)
- [Memory Model](./memory-model.md)
- [CLI Documentation](./cli.md)
