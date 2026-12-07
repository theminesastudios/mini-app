import { component } from "mini-interactions";

/** `test_channel_select` — channel select menu that replies with resolved channels. */
export const channelSelect = component(
	"test_channel_select",
	async (interaction) => {
		const channels = interaction.getChannels();
		const mentions = channels.map((c) => `<#${c.id}>`).join(", ") || "—";

		return interaction.reply({
			content: `**💬 Channel select** — you picked: ${mentions}`,
		});
	},
);
