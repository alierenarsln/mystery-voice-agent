// Slack (or any incoming-webhook) notifier — SERVER ONLY. No-op unless
// SLACK_WEBHOOK_URL (or the legacy ALERT_WEBHOOK_URL) is set. Fire-and-forget:
// never throws, so a notification failure can't break the request that triggered it.
export async function notifySlack(text: string): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL || process.env.ALERT_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  } catch {
    // non-fatal
  }
}
