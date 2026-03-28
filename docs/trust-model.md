# Trust Model

Uprofile's trust model enables cryptographic verification and trust scoring for AI agent interactions.

## Overview

The trust module provides:
- Trust scoring for external services (0.0 - 1.0)
- Verification tracking
- Interaction history
- Risk assessment

## Trust Score

Each agent maintains trust scores for services it interacts with:

```typescript
const score = await agent.trust.score('payment-processor');
// Returns: { score: 0.92, updated_at: Date }
```

## Score Interpretation

- **0.90 - 1.0**: High trust - fully verified
- **0.70 - 0.89**: Medium trust - partially verified
- **0.50 - 0.69**: Low trust - needs verification
- **0.0 - 0.49**: Very low trust - risky interaction

## Updating Trust

```typescript
// Increase trust after successful verification
await agent.trust.update('service', 0.95);

// Decrease trust after security incident
await agent.trust.update('service', 0.30);
```

## Verification Process

1. Agent performs operation with service
2. Result is logged to activity stream
3. Trust score adjusted based on outcome
4. Historical record maintained for audit

## Best Practices

- Start with conservative trust scores
- Increase gradually based on successful interactions
- Decrease immediately on security events
- Regular trust audits recommended
- Document trust policy for compliance

## API

```
GET /api/v1/trust/{agentId}/{serviceName}
POST /api/v1/trust/{agentId}/{serviceName}
```
