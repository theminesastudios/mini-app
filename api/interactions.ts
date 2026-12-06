import { createBot } from "mini-interactions";
import { registerMiniInteractions } from "../src/mini-interactions.generated.js";

export const config = { runtime: "edge" };

const bot = createBot();
registerMiniInteractions(bot);

export default bot.fetch;
