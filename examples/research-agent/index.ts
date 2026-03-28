import { Uprofile } from '@uprofile/client';

async function runResearchAgent() {
  const agent = await Uprofile.bootstrap({
    identity: 'research-agent',
  });

  console.log('🔬 Research Agent Started');

  // Set research context
  await agent.context.set('topic', 'AI Safety');
  await agent.context.set('research_phase', 'data_collection');
  console.log('✓ Research context configured');

  // Log research findings
  const findings = [
    {
      source: 'arxiv.org',
      title: 'AI Safety Overview',
      relevance: 0.95,
    },
    {
      source: 'ieee.org',
      title: 'Modern AI Systems',
      relevance: 0.88,
    },
  ];

  for (const finding of findings) {
    await agent.memory.add('finding', finding);
    console.log(`✓ Finding recorded: ${finding.title}`);
  }

  // Check source trust
  for (const source of ['arxiv.org', 'ieee.org']) {
    const trust = await agent.trust.score(source);
    console.log(`✓ Source trust (${source}): ${trust.score}`);
  }

  // Grant research access
  await agent.access.grant('research-team', 'read', 'findings');
  console.log('✓ Research access granted');

  console.log('✓ Research agent completed');
}

runResearchAgent().catch(console.error);
