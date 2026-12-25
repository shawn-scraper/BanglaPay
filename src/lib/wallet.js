
async function walletRequest(endpoint, options = {}) {
  const response = await fetch(
    `/.netlify/functions/${endpoint}`,
    {
      ...options,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      }
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || "Wallet request failed"
    );
  }

  return result;
}

export async function getWalletBalance() {
  return walletRequest("wallet-balance");
}

export async function getTransactions() {
  return walletRequest("wallet-transactions");
}

export async function createDepositRequest(data) {
  return walletRequest("create-deposit", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function createWithdrawalRequest(data) {
  return walletRequest("create-withdrawal", {
    method: "POST",
    body: JSON.stringify(data)
  });
}
