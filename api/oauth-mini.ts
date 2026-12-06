import { MiniInteraction } from "mini-interactions/node";

export const mini = new MiniInteraction({
	debug: true,
	publicKey: process.env.DISCORD_PUBLIC_KEY?.trim(),
});
