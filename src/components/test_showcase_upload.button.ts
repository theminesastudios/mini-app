import { defineComponent } from "mini-interactions";
import { FileUploadBuilder, LabelBuilder, ModalBuilder } from "mini-interactions";

/** `test_showcase_upload` — opens a modal with a file upload component. */
export const showcaseUploadButton = defineComponent({
	customId: "test_showcase_upload",

	handler: (async (interaction) => {
		const modal = new ModalBuilder()
			.setCustomId("test_showcase_upload_modal")
			.setTitle("Showcase: File Upload")
			.addComponents(
				new LabelBuilder()
					.setLabel("Attach a file")
					.setDescription("File upload (type 19) — modal-only")
					.setComponent(
						new FileUploadBuilder()
							.setCustomId("sc_upload")
							.setMinValues(0)
							.setMaxValues(3)
							.setRequired(false),
					),
			);

		return interaction.showModal(modal);
	}),
});
