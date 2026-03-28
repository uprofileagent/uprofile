# TypeScript SDK Documentation

Complete guide to using the @uprofile/client SDK.

## Installation

```bash
npm install @uprofile/client
```

## Initialize Client

```typescript
import { Uprofile } from '@uprofile/client';

const client = await Uprofile.bootstrap({
  identity: 'agent-id',
  apiUrl: 'http://localhost:3000',
  apiKey: 'your-key',
});
```

## Context Module

```typescript
// Set a value
await client.context.set('key', 'value');

// Get a value
const value = await client.context.get('key');
```

## Memory Module

```typescript
// Add to memory
await client.memory.add('type', { data: 'here' });

// List memories
const memories = await client.memory.list(50);
```

## Trust Module

```typescript
// Get trust score
const score = await client.trust.score('service-name');

// Update trust score
await client.trust.update('service-name', 0.95);
```

## Access Module

```typescript
// Grant access
await client.access.grant('user-id', 'read', 'resource-id');

// List grants
const grants = await client.access.list();
```

## Types

All types are exported from the main module:

```typescript
import type {
  Profile,
  MemoryEntry,
  TrustScore,
  AccessGrant,
} from '@uprofile/client';
```
