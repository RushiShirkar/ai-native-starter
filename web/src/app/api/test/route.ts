import { openai } from "../../../ai/openai";
import { streamText } from "ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const prompt = body.prompt;

    if (!prompt) {
      return Response.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = streamText({
      model: openai("gpt-4.1-mini"),
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI assistant focused on concise responses.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("API TEST ERROR:", error);

    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}