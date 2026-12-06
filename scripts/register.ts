import "dotenv/config";

import { createBot, RoleConnectionMetadataTypes } from "mini-interactions";
import { MiniInteraction } from "mini-interactions/node";
import { registerMiniInteractions } from "../src/mini-interactions.generated.js";

const botToken = process.env.DISCORD_BOT_TOKEN;

if (!botToken) {
	console.log("⚠️ DISCORD_BOT_TOKEN not found. Skipping registration.");
	process.exit(0);
}

const bot = createBot();
registerMiniInteractions(bot);
await bot.syncCommands();
console.log("✅ Commands registered.");

const mini = new MiniInteraction();
await mini.registerMetadata(botToken, [
	{
		key: "is_miniapp",
		name: "Is Mini App?",
		description: "Is the user an assistant?",
		type: RoleConnectionMetadataTypes.BooleanEqual,
	},
]);
console.log("✅ Linked-role metadata registered.");
