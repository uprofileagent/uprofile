# Research Agent Example

An AI research agent that demonstrates memory for findings, context for research state, and trust for data sources.

## Features

- Research topic tracking
- Source trust evaluation
- Finding storage and retrieval
- Citation management

## Usage

```typescript
import { Uprofile } from '@uprofile/client';

const agent = await Uprofile.bootstrap({
  identity: 'research-agent',
});

// Set research context
await agent.context.set('topic', 'AI Safety');
await agent.context.set('research_phase', 'data_collection');

// Log research finding
await agent.memory.add('finding', {
  source: 'arxiv.org',
  title: 'Research Paper Title',
  url: 'https://...',
  relevance_score: 0.95,
});

// Check trust of research source
const sourceTrust = await agent.trust.score('arxiv.org');

// Grant access to research data
await agent.access.grant('research-team', 'read', 'findings');
```

## Files

- `index.ts` - Main research agent implementation
- `README.md` - This documentation
