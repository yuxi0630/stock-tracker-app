import { Resend } from 'resend';
import { WELCOME_EMAIL_TEMPLATE, NEWS_SUMMARY_EMAIL_TEMPLATE } from './templates';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendWelcomeEmail = async ({ email, name, intro }: WelcomeEmailData) => {
  const htmlTemplate = WELCOME_EMAIL_TEMPLATE.replace('{{name}}', name).replace('{{intro}}', intro);

  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || 'Signalist <onboarding@resend.dev>',
    to: [email],
    subject: 'Welcome to Signalist - your stock market toolkit is ready!',
    html: htmlTemplate,
  });

  if (error) {
    throw new Error(`Resend failed: ${JSON.stringify(error)}`);
  }

  console.log(`Email sent successfully to ${email}`, data);
}

export const sendNewsSummaryEmail = async ({ email, date, newsContent }: { email: string; date: string; newsContent: string }) => {
  const htmlTemplate = NEWS_SUMMARY_EMAIL_TEMPLATE.replace('{{date}}', date).replace('{{newsContent}}', newsContent);

  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || 'Signalist News <onboarding@resend.dev>',
    to: [email],
    subject: `📈 Market News Summary Today - ${date}`,
    text: `Today's market news summary from Signalist`,
    html: htmlTemplate,
  });

  if (error) {
    throw new Error(`Resend failed: ${JSON.stringify(error)}`);
  }

  console.log(`News summary email sent successfully to ${email}`, data);
}

