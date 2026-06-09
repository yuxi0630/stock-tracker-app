import { inngest } from "@/lib/inngest/client";
import { PERSONALIZED_WELCOME_EMAIL_PROMPT } from "./prompts";
import { OpenAI } from "openai"
import { sendWelcomeEmail } from "../nodemailer";


const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export const sendSignUpEmail = inngest.createFunction(
  { id: 'sign-up-email', triggers: { event: "app/user.created" }, },
  async ({ event, step }) => {
    const userProfile = `
    -Country:${event.data.country}
    -Investment goals:${event.data.investmentGoals}
    -Risk tolerance:${event.data.riskTolerance}
    -Preferred industry:${event.data.preferredIndustry}
    `
    const prompt = PERSONALIZED_WELCOME_EMAIL_PROMPT.replace('{{userProfile}}', userProfile)

    const response = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "deepseek-v4-flash",
    });

    await step.run('send-welcome-email', async () => {
      const introText =
        response.choices?.[0]?.message?.content ||
        'Thanks for joining Signalist. You now have the tools to track markets and make smarter moves.'
      const { data: { email, name } } = event;
      return await sendWelcomeEmail({ email, name, intro: introText })
    })

    return {
      success: true,
      message: 'Welcome email sent successfully'
    }

  }
)

