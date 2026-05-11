import { createOpenAI } from "ai";
import { env } from "@/lib/env";

// Vercel AI SDK provider instance, used like: model: openai("gpt-4.1-mini")
export const openai = createOpenAI({
  apiKey: env.OPENAI_API_KEY,
});