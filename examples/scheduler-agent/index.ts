import { Uprofile } from '@uprofile/client';

async function runSchedulerAgent() {
  const agent = await Uprofile.bootstrap({
    identity: 'scheduler-agent',
  });

  console.log('🗓️ Scheduler Agent Started');

  // Set scheduling context
  await agent.context.set('timezone', 'UTC');
  await agent.context.set('max_concurrent_tasks', '5');
  console.log('✓ Context configured');

  // Schedule a task
  await agent.memory.add('task', {
    id: 'task-123',
    title: 'Process Invoices',
    scheduled_for: new Date(Date.now() + 3600000).toISOString(),
    status: 'scheduled',
  });
  console.log('✓ Task scheduled');

  // Mark task as running
  await agent.memory.add('task_status', {
    id: 'task-123',
    status: 'running',
    started_at: Date.now(),
  });
  console.log('✓ Task execution started');

  // Check trust
  const trustScore = await agent.trust.score('job-executor-service');
  console.log(`✓ Trust score for service: ${trustScore.score}`);

  // Grant execution permission
  await agent.access.grant('executor-role', 'execute', 'task-123');
  console.log('✓ Execution permission granted');

  console.log('✓ Scheduler agent completed');
}

runSchedulerAgent().catch(console.error);
