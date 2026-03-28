#!/usr/bin/env node

import bootstrapCommand from './commands/bootstrap';
import contextCommand from './commands/context';
import memoryCommand from './commands/memory';
import trustCommand from './commands/trust';
import accessCommand from './commands/access';

const args = process.argv.slice(2);
const command = args[0];

const commands: Record<string, () => void> = {
  bootstrap: bootstrapCommand,
  context: contextCommand,
  memory: memoryCommand,
  trust: trustCommand,
  access: accessCommand,
};

if (!command || !commands[command]) {
  console.log(`
Uprofile CLI

Usage:
  uprofile [command] [options]

Commands:
  bootstrap   Initialize an agent
  context     Manage context
  memory      Manage memory
  trust       Manage trust scores
  access      Manage access grants
`);
  process.exit(0);
}

commands[command]();
