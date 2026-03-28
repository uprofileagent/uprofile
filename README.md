<div align="center">

![Uprofile AI](https://uprofileai.com/favicon.png)

# Uprofile

Universal identity, memory, trust, and permission infrastructure for AI agents.

[![npm version](https://img.shields.io/npm/v/@uprofile/client?style=flat-square)](https://www.npmjs.com/package/@uprofile/client)
[![API Status](https://img.shields.io/badge/API%20status-live-green?style=flat-square)](https://api.uprofileai.com)
[![Docs](https://img.shields.io/badge/docs-docs.uprofileai.com-blue?style=flat-square)](https://docs.uprofileai.com)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

</div>

## Overview

Uprofile is a monorepo containing the complete platform for agent identity, context, memory, trust, and permissions. It includes the REST API, web landing page, TypeScript SDK, and CLI tooling—everything needed to deploy autonomous agents with persistent identity and cryptographic trust.

## What's Inside

- **apps/api** — REST API server hosted at api.uprofileai.com
- **apps/web** — Landing page and documentation at uprofileai.com
- **packages/client** — @uprofile/client TypeScript SDK
- **packages/cli** — @uprofile/cli terminal tooling

## Prerequisites

- Node.js 20+
- pnpm 8+
- PostgreSQL

## Getting Started

```bash
git clone https://github.com/uprofileagent/uprofile.git
cd uprofile
pnpm install
cp .env.example .env
pnpm dev
```

## Quickstart

```typescript
import { Uprofile } from '@uprofile/client';

const agent = await Uprofile.bootstrap({ identity: 'agent-uuid' });

await agent.context.set('user_id', 'user-123');
await agent.memory.add('event', { type: 'initialized' });
const score = await agent.trust.score('service-name');
await agent.access.grant('user-123', 'read', 'resource-id');
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## Links

- [Website](https://uprofileai.com)
- [Docs](https://docs.uprofileai.com)
- [API Reference](https://api.uprofileai.com/reference)
- [SDK](https://www.npmjs.com/package/@uprofile/client)
- [CLI](https://www.npmjs.com/package/@uprofile/cli)
- [X](https://x.com/Uprofile_Ai)
- [GitHub](https://github.com/uprofileagent/uprofile)

## License

MIT
