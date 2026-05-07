# Security boundary

This template is safe to publish because every value is fake.

A real overlay often contains sensitive operational context. Keep these out of public repositories:

- company-specific repo names and private remote URLs
- real workspace roots or local session directories
- account aliases, usernames, emails, and customer identifiers
- DB hosts, schemas, dumps, and write SQL for production data
- Notion database IDs, webhooks, API keys, cookies, passwords, SSH keys
- raw private history, transcripts, and support/customer context

## Recommended storage

| Data | Storage |
|---|---|
| Generic skill workflow | committed overlay skill |
| Concrete non-secret command/path | private overlay profile |
| Secret/token/password | Keychain, password manager, secret manager |
| Machine-only override | ignored `*.local.json` |
| Raw session/private history | local-only, never copied to public docs |

## Publishing rule

If a value only works for one company, account, or machine, keep the public package generic and move the concrete value into a private overlay or local ignored config.
