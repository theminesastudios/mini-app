import { component } from "mini-interactions";

/** `test_role_select` — role select menu that replies with resolved roles. */
export const roleSelect = component(
	"test_role_select",
	async (interaction) => {
		const roles = interaction.getRoles();
		const names = roles.map((r) => `<@&${r.id}>`).join(", ") || "—";

		return interaction.reply({
			content: `**🏷️ Role select** — you picked: ${names}`,
		});
	},
);
