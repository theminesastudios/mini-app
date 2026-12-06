import { defineComponent } from "mini-interactions";

/** `test_channel_select` — channel select menu that replies with resolved channels. */
export const channelSelect = defineComponent({
	customId: "test_channel_select",

	handler: (async (interaction) => {
		const channels = interaction.getChannels();
		const mentions = channels.map((c) => `<#${c.id}>`).join(", ") || "—";

		return interaction.reply({
			content: `**💬 Channel select** — you picked: ${mentions}`,
		});
	}),
});
