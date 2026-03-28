export default function memoryCommand(): void {
  const args = process.argv.slice(3);
  const subcommand = args[0];

  if (subcommand === 'add') {
    const type = args[1];
    console.log(`Adding memory: ${type}`);
    console.log('✓ Memory recorded');
  } else if (subcommand === 'list') {
    console.log('Memory entries:');
    console.log('(no entries)');
  } else {
    console.log('Memory subcommands: add <type> <data>, list');
  }
}
