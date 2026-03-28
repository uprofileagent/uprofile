import { Uprofile } from '@uprofile/client';

async function runEmailCopilot() {
  const agent = await Uprofile.bootstrap({
    identity: 'email-copilot',
  });

  console.log('📧 Email Copilot Agent Started');

  // Set email context
  await agent.context.set('user_email', 'user@example.com');
  await agent.context.set('draft_mode', 'true');
  console.log('✓ Email context configured');

  // Create email drafts
  const drafts = [
    {
      to: 'team@example.com',
      subject: 'Weekly Sync',
      body: 'Meeting summary and action items',
    },
    {
      to: 'client@example.com',
      subject: 'Project Update',
      body: 'Status report for current project',
    },
  ];

  for (const draft of drafts) {
    await agent.memory.add('email_draft', {
      ...draft,
      timestamp: Date.now(),
    });
    console.log(`✓ Draft created: ${draft.subject}`);
  }

  // Check mail provider trust
  const providerTrust = await agent.trust.score('gmail-api');
  console.log(`✓ Email provider trust: ${providerTrust.score}`);

  // Grant send permissions
  await agent.access.grant('user-123', 'send', 'email');
  console.log('✓ Send permission granted');

  // Grant read permission to assistant
  await agent.access.grant('assistant-role', 'read', 'drafts');
  console.log('✓ Read permission granted');

  console.log('✓ Email copilot completed');
}

runEmailCopilot().catch(console.error);
