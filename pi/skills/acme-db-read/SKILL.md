---
name: acme-db-read
description: Example private-overlay skill for read-only database lookup in a fictional ACME environment. Use this as a template when your organization has a sanctioned read-only CLI or analytics tool. All values are fake.
---

# acme-db-read

Use the organization's approved read-only database access path. This sample intentionally uses fake commands and names.

## Workflow

1. Clarify environment: `dev`, `staging`, or `prod`.
2. Use the approved read-only tool first.
3. Prefer narrow `SELECT` queries with explicit columns and limits.
4. Do not infer credentials from application `.env` files.
5. Summarize findings without copying sensitive rows into public artifacts.

## Example commands

```bash
acme-db debug --env dev --query "select id, status from example_table limit 20"
acme-db analytics --query "select count(*) from example_table"
```

## Output format

```markdown
## ACME DB Read Summary
- Environment: dev/staging/prod
- Tool: acme-db debug / acme-db analytics
- Query purpose: ...
- Result summary: ...
- Sensitive data copied: no
```

## Safety

- This skill is read-only.
- For writes/migrations, create a separate private skill with explicit human approval gates.
- Keep real hosts, credentials, and account aliases out of this template.
