import OpenAI from "openai";

let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY environment variable is required for image generation");
    }
    openai = new OpenAI({ apiKey });
  }
  return openai;
}

export default async function generateImage(prompt: string): Promise<string> {
  const result = await getOpenAIClient().images.generate({
    model: "gpt-image-1",
    prompt,
    quality: 'high',
    size: '1536x1024',
    n: 1,
  })

  const base64Str = result.data?.[0].b64_json;

  if (!base64Str) {
    throw new Error("No image generated");
  }

  return base64Str;
}
