---
name: acme-local-dev
description: Example private-overlay skill for starting or diagnosing a fictional ACME local development environment. Use as a template for organization-specific commands, ports, and health checks. All values are fake.
---

# acme-local-dev

Start or diagnose the fictional ACME local development stack.

## Workflow

1. Check whether services are already running.
2. Check dependency markers from the private profile.
3. Start the smallest required service set.
4. Run health checks before declaring success.
5. If startup fails, capture logs and identify the first failing service.

## Example commands

```bash
npm install
npm run dev
npm run healthcheck
```

## Health check example

```bash
curl -fsS http://localhost:3000/health
```

## Output format

```markdown
## ACME Local Dev Summary
- Services requested: ...
- Started: yes/no
- Health checks: pass/fail
- URLs: http://localhost:3000
- Logs to inspect: ...
```

## Safety

Do not commit real ports, internal URLs, or customer data into this template. Put concrete values in your private overlay profile or ignored local config.
