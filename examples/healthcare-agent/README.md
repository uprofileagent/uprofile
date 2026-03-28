# Healthcare Agent Example

A healthcare coordination agent demonstrating secure data handling, patient context, and regulated access.

## Features

- Patient data management
- Medical record organization
- Provider access control
- HIPAA-compliant logging

## Usage

```typescript
import { Uprofile } from '@uprofile/client';

const agent = await Uprofile.bootstrap({
  identity: 'healthcare-agent',
});

// Set patient context
await agent.context.set('patient_id', 'P-12345');
await agent.context.set('care_level', 'critical');

// Record medical event
await agent.memory.add('medical_event', {
  type: 'appointment',
  provider: 'Dr. Smith',
  date: '2026-03-29',
  visit_type: 'checkup',
});

// Grant provider access
await agent.access.grant('provider-license-123', 'read', 'patient-records');
await agent.access.grant('provider-license-123', 'write', 'diagnosis');

// Check data source trust (labs, imaging, etc.)
const labTrust = await agent.trust.score('lab-partner');
```

## Files

- `index.ts` - Main healthcare agent implementation
- `README.md` - This documentation

## Compliance

This example follows healthcare data protection principles but should not be used in production without proper compliance review.
