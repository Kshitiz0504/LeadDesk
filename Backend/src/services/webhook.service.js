import axios from "axios";

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const sendQualifiedLeadWebhook = async (lead) => {
  const webhookUrl = process.env.WEBHOOK_URL;

  const timeout = Number(
    process.env.WEBHOOK_TIMEOUT_MS || 5000
  );

  const maxRetries = Number(
    process.env.WEBHOOK_MAX_RETRIES || 3
  );

  const retryDelay = Number(
    process.env.WEBHOOK_RETRY_DELAY_MS || 1000
  );

  if (!webhookUrl) {
    console.warn("[Webhook] WEBHOOK_URL is not configured");

    return {
      success: false,
      reason: "Webhook URL not configured",
      attempts: 0,
    };
  }

  const payload = {
    event: "lead.qualified",
    timestamp: new Date().toISOString(),
    lead: {
      id: String(lead._id),
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      budget: lead.budget,
      status: lead.status,
    },
  };

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await axios.post(
        webhookUrl,
        payload,
        {
          timeout,
          headers: {
            "Content-Type": "application/json",
          },
          maxRedirects: 0,
        }
      );

      console.log(
        `[Webhook] Delivered successfully on attempt ${attempt + 1}`
      );

      return {
        success: true,
        attempts: attempt + 1,
        statusCode: response.status,
      };
    } catch (error) {
      console.error(
        `[Webhook] Attempt ${attempt + 1} failed:`,
        error.code || error.response?.status || "Request failed"
      );

      if (attempt === maxRetries) {
        return {
          success: false,
          attempts: attempt + 1,
          reason: "Webhook delivery failed",
        };
      }

      const delay = retryDelay * Math.pow(2, attempt);

      await sleep(delay);
    }
  }
};