# Mini App — modular mini-interactions starter

Starter Discord HTTP-interactions bot using `mini-interactions` with generated static module manifests. Add files in the convention directories, regenerate the manifest, and deploy — no manual router wiring.

## Structure

| Path | Purpose |
| --- | --- |
| `api/interactions.ts` | Edge interactions endpoint using `createBot` |
| `src/commands/` | Slash command modules |
| `src/components/` | Button/select component modules |
| `src/modals/` | Modal submit modules |
| `src/mini-interactions.generated.ts` | Generated static manifest; do not edit |
| `api/index.ts` | Linked-roles landing page |
| `api/discord-oauth-callback.ts` | OAuth2 callback and token storage |
| `scripts/register.ts` | Command and linked-role metadata registration |

## Start

```bash
bun install
cp env.example .env # fill Discord and MongoDB values
bun run generate
bun run register
```

Deploy to Vercel, then set **Interactions Endpoint URL** to `https://<your-app>/api/interactions` and the OAuth redirect to `https://<your-app>/api/discord-oauth-callback`.

## Add a feature

Create a file in `src/commands`, `src/components`, or `src/modals`, then run:

```bash
bun run generate
```

Command module shape:

```ts
import { CommandBuilder, defineCommand } from "mini-interactions";

export const myCommand = defineCommand({
  data: new CommandBuilder().setName("my_command").setDescription("Does something"),
  handler: (interaction) => interaction.reply({ content: "Hello!" }),
});
```

Component/modal modules use `defineComponent({ customId, handler })` and `defineModal({ customId, handler })`. The generated manifest statically imports every module, so edge/serverless bundlers can trace them while you keep file-based auto-registration.
