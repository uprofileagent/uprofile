# CLI Documentation

Command-line interface for Uprofile operations.

## Installation

```bash
npm install -g @uprofile/cli
```

## Commands

### Bootstrap

Initialize an agent:

```bash
uprofile bootstrap [identity]
```

Example:
```bash
uprofile bootstrap my-agent
```

### Context

Manage context values:

```bash
# Set a value
uprofile context set <key> <value>

# Get a value
uprofile context get <key>
```

### Memory

Manage memory entries:

```bash
# Add memory
uprofile memory add <type> <data>

# List memories
uprofile memory list
```

### Trust

Manage trust scores:

```bash
# Get trust score
uprofile trust score <service>

# Update trust score
uprofile trust update <service> <score>
```

### Access

Manage access grants:

```bash
# Create access grant
uprofile access grant <subject> <action> <resource>

# List grants
uprofile access list
```

## Examples

```bash
# Initialize an agent
uprofile bootstrap agent-1

# Set context
uprofile context set workspace production

# Add operation to memory
uprofile memory add operation '{"status":"completed"}'

# Check trust
uprofile trust score external-api

# Grant access
uprofile access grant user-123 read resource-456
```
