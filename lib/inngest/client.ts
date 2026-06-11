import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: 'signalist',
  signingKey: process.env.INNGEST_SIGNING_KEY!,
  ai: { openai: { apiKey: process.env.DEEPSEEK_API_KEY } }
})