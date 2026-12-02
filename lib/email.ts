import { Resend } from 'resend';
import { serverEnv } from '@/env/server';
import SearchCompletedEmail from '@/components/emails/lookout-completed';
import { LCX_AI, absoluteUrl, getAppOrigin } from '@/lib/site-metadata';

const resend = new Resend(serverEnv.RESEND_API_KEY);

interface SendLookoutCompletionEmailParams {
  to: string;
  chatTitle: string;
  assistantResponse: string;
  chatId: string;
}

export async function sendLookoutCompletionEmail({
  to,
  chatTitle,
  assistantResponse,
  chatId,
}: SendLookoutCompletionEmailParams) {
  try {
    const data = await resend.emails.send({
      from: `${LCX_AI.siteName} <noreply@lcx.ai>`,
      to: [to],
      subject: `Lookout complete — ${chatTitle} | ${LCX_AI.siteName}`,
      react: SearchCompletedEmail({
        chatTitle,
        assistantResponse,
        chatId,
        appUrl: getAppOrigin(),
        iconUrl: absoluteUrl('/lcx-icon.png'),
      }),
    });

    console.log('✅ Lookout completion email sent successfully:', data.data?.id);
    return { success: true, id: data.data?.id };
  } catch (error) {
    console.error('❌ Failed to send lookout completion email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
