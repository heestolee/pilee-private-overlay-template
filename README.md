# pilee private overlay template

A small, public-safe template for a private/local [pilee](https://github.com/heestolee/pilee) overlay package.

Use this when you want to keep pilee public and reusable, while storing your own company/project/local execution context in a separate package.

## What belongs where

| Layer | Keep here |
|---|---|
| `pilee` public package | Generic engines, commands, tools, safety doctrine, fallback behavior |
| Private overlay package | Concrete repo names, workspace roots, bootstrap commands, account aliases, local report paths, organization workflows |
| Local ignored config | Secrets, passwords, tokens, machine-only overrides, real account files |

This template only contains fake `acme` examples, so it can stay public. Your real overlay is usually private.

## Install a real overlay

After copying this template into your own repository:

```bash
pi install git:git@github.com:<you>/<your-overlay-repo>.git
pi update
```

`package.json#pi.skills` and `package.json#pi.prompts` are loaded by Pi automatically. Profile JSON files under `pi/profiles/*.json` are not native Pi resources; pilee discovers them explicitly from installed packages, `~/.pi/agent/profiles`, and project `.pi/profiles`.

## Structure

```text
.
├── pi/
│   ├── skills/
│   │   ├── acme-db-read/
│   │   └── acme-local-dev/
│   ├── prompts/
│   │   └── acme-pr-format.md
│   └── profiles/
│       └── acme-workflows.json
├── examples/
│   └── verify/
├── docs/
│   └── security-boundary.md
└── scripts/
    └── check-skills.mjs
```

## Customize

1. Rename the package in `package.json`.
2. Rename sample skills from `acme-*` to your namespace, e.g. `<org>-db-read`.
3. Replace fake profile values in `pi/profiles/acme-workflows.json`.
4. Keep real secrets out of Git; use Keychain, env managers, or ignored `*.local.json` files.
5. Run validation.

```bash
npm run check
```

## Profile example

`pi/profiles/acme-workflows.json` shows how a private overlay can provide values to pilee extensions:

- protected worktree repo match rules
- root directory and base branch choices
- dependency bootstrap markers and commands
- artifact/session roots
- preflight commands
- optional retro/report paths

The public pilee extension should degrade gracefully if no profile is installed.

## Security checklist

Before making your overlay public or sharing snippets:

- [ ] no real company/project/customer names unless intended
- [ ] no private repo URLs
- [ ] no account usernames, aliases, or emails
- [ ] no DB host/schema/table dumps
- [ ] no API tokens, webhooks, cookies, or passwords
- [ ] no local session paths or private history text
- [ ] all secrets are in ignored local config or secret storage

See [`docs/security-boundary.md`](docs/security-boundary.md).
