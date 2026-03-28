# Email Copilot Agent Example

An AI email assistant agent demonstrating message management, email provider trust, and permission handling.

## Features

- Email draft management
- Recipient management
- Mail service provider trust tracking
- Send authorization

## Usage

```typescript
import { Uprofile } from '@uprofile/client';

const agent = await Uprofile.bootstrap({
  identity: 'email-copilot',
});

// Set email context
await agent.context.set('user_email', 'user@example.com');
await agent.context.set('draft_mode', 'true');

// Log email draft
await agent.memory.add('email_draft', {
  to: 'recipient@example.com',
  subject: 'Meeting Summary',
  body: 'Here is the summary...',
  timestamp: Date.now(),
});

// Check mail provider trust
const gmailTrust = await agent.trust.score('gmail-api');

// Grant send permission
await agent.access.grant('user-123', 'send', 'email');
```

## Files

- `index.ts` - Main email copilot implementation
- `README.md` - This documentation
