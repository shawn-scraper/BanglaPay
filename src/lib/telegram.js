
const API_URL = "/.netlify/functions/telegram-notify";

export async function sendTelegramNotification(data) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error || "Telegram notification failed"
      );
    }

    return {
      success: true,
      data: result
    };

  } catch (error) {
    console.error("Telegram Error:", error);

    return {
      success: false,
      error: error.message
    };
  }
}

export async function notifyDepositRequest(data) {
  return sendTelegramNotification({
    type: "deposit",
    ...data
  });
}

export async function notifyWithdrawalRequest(data) {
  return sendTelegramNotification({
    type: "withdrawal",
    ...data
  });
}
