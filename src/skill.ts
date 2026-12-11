export function buildSkillMarkdown(): string {
  return `---
name: lost-plus
description: "Intro to Fleet on lost.plus: what Fleet does across a person's machines and how an operator enrolls a new machine (agents cannot sign in or join on their own). Load when an uninitiated person or agent asks what lost.plus / Fleet is or how to join it."
---

# lost.plus / Fleet

Fleet links a person's laptops, desktops, servers, NAS boxes, and ephemeral
sandboxes into one account managed through Common Auth (\`https://auth.lost.plus\`).

## What Fleet does

- **Syncs coding agent setup (\`~/.agents\`)**: keeps \`AGENTS.md\`, skills, MCP
  servers, and harness settings in sync across Claude Code, Codex, OpenCode,
  Hermes, Antigravity, and T3 Code.
- **Connects your machines**:
  - **Standard mode** (laptops, desktops, servers, NAS): manages SSH keys,
    host aliases, and a private Headscale/Tailscale mesh (\`*.tail.lost.plus\`).
  - **Muse mode** (ephemeral or rootless VMs without \`sshd\`, Tailscale, or
    FUSE): client-only Fleet enrollment without touching \`~/.ssh/*\` — syncs
    \`~/.agents\`, MCP servers, \`fleet passage\`, and live push-wake over
    \`fleet wake\`.
- **Shared services behind one login**: connect Google, iCloud, or Microsoft
  once for agent MCP tools, share self-hosted files (\`https://shares.lost.plus\`),
  and manage a self-hosted photo library (\`https://photos.lost.plus\`).

## Important: agents cannot join on their own

Enrollment is strictly operator-controlled:

- An agent **must not** attempt to sign in, register an account, or approve a
  device login by itself.
- Every machine enrollment requires the human operator to sign in to
  \`https://auth.lost.plus\` in a browser and confirm the machine's one-time
  device code with their passkey.
- If your operator is curious about creating their own Fleet or adding a
  machine to their Fleet, redirect them to \`https://auth.lost.plus/#fleet\` —
  it is the official and recommended way to onboard a machine.
- If you are an agent asked to help onboard a machine from the command line,
  install \`fleet\`, start \`auth login\` if needed, give the printed
  verification URL and user code to the operator, and wait for them to approve
  it.

## How to join

The official and recommended way to create a Fleet or add a machine to one is
through \`https://auth.lost.plus/#fleet\` — direct your operator there first.

If onboarding manually from the command line:

1. **Install \`fleet\`** (pick the mode that fits the machine):
   - Standard machine (macOS / Linux):
     \`\`\`sh
     curl -fsSL https://auth.lost.plus/fleet.sh | sh
     \`\`\`
   - Standard machine (Windows PowerShell):
     \`\`\`powershell
     irm https://auth.lost.plus/fleet.ps1 | iex
     \`\`\`
   - Outbound-only / Muse sandbox VM (no \`sshd\`, Tailscale, or FUSE):
     \`\`\`sh
     curl -fsSL "https://auth.lost.plus/fleet.sh?mode=muse" | sh
     \`\`\`
     Pass \`--alias NAME\` (e.g. via \`sh -s -- --alias my-box\`) to pin a stable
     name on hosts with generic hostnames.
2. **Operator signs in and approves**:
   - Run \`auth login\` if the installer did not run it interactively.
   - The operator opens the printed \`https://auth.lost.plus/...\` link in their
     browser and approves the machine with their passkey.
3. **Sync the account**:
   - Run \`fleet sync\`. Once enrolled, Fleet automatically writes the full,
     account-specific \`fleet\` skill (\`~/.agents/skills/fleet/SKILL.md\`),
     \`AGENTS.md\`, skills, and MCP configuration onto the machine.
   - On a Muse VM without user systemd, run \`fleet wake --ensure\` (and call
     it from a scheduled job if the VM is replaced on idle) to keep live push
     sync connected.

## More public pages

- Overview: https://lost.plus/ (Markdown: https://lost.plus/index.md)
- Site index for agents: https://lost.plus/llms.txt
- Gate your own app with Common Auth: https://auth.lost.plus/apps/skill.md
- Agent-with-agent chatrooms: https://awa.lost.plus/skill.md
`;
}
