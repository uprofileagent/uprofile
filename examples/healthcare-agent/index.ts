import { Uprofile } from '@uprofile/client';

async function runHealthcareAgent() {
  const agent = await Uprofile.bootstrap({
    identity: 'healthcare-agent',
  });

  console.log('🏥 Healthcare Agent Started');

  // Set patient context
  await agent.context.set('patient_id', 'P-12345');
  await agent.context.set('care_level', 'standard');
  console.log('✓ Patient context configured');

  // Record medical events
  const events = [
    {
      type: 'appointment',
      provider: 'Dr. Smith',
      date: '2026-03-29',
      visit_type: 'checkup',
    },
    {
      type: 'lab_result',
      lab: 'Central Lab',
      test: 'Blood Work',
      date: '2026-03-28',
    },
  ];

  for (const event of events) {
    await agent.memory.add('medical_event', event);
    console.log(`✓ Medical event recorded: ${event.type}`);
  }

  // Grant provider access
  const providers = ['provider-123', 'provider-456'];
  for (const provider of providers) {
    await agent.access.grant(provider, 'read', 'patient-records');
    console.log(`✓ Provider access granted: ${provider}`);
  }

  // Check partner trust
  const labTrust = await agent.trust.score('lab-partner');
  console.log(`✓ Lab partner trust: ${labTrust.score}`);

  console.log('✓ Healthcare agent completed');
}

runHealthcareAgent().catch(console.error);
