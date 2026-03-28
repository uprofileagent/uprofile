# Scheduler Agent Example

A task scheduling and execution agent that demonstrates memory, context, and trust capabilities.

## Features

- Task scheduling and tracking
- Execution status management
- Trust scoring for external services
- Audit trail of all operations

## Usage

```typescript
import { Uprofile } from '@uprofile/client';

const agent = await Uprofile.bootstrap({
  identity: 'scheduler-agent',
  apiUrl: 'http://localhost:3000',
  apiKey: process.env.UPROFILE_API_KEY,
});

// Set scheduling context
await agent.context.set('timezone', 'UTC');
await agent.context.set('max_concurrent_tasks', '5');

// Schedule a task
await agent.memory.add('task', {
  id: 'task-123',
  title: 'Process Invoices',
  scheduled_for: '2026-03-29T08:00:00Z',
  status: 'scheduled',
});

// Mark task as running
await agent.memory.add('task_status', {
  id: 'task-123',
  status: 'running',
  started_at: Date.now(),
});

// Check trust before executing external job service
const trustScore = await agent.trust.score('job-executor-service');

if (trustScore.score > 0.7) {
  // Execute task with external service
  await agent.memory.add('task_status', {
    id: 'task-123',
    status: 'completed',
    completed_at: Date.now(),
  });
} else {
  // Reduce trust after failure
  await agent.trust.update('job-executor-service', trustScore.score - 0.1);
}
```

## Files

- `index.ts` - Main scheduler agent implementation
- `README.md` - This documentation
