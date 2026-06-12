export const sendSMS = async (phone, message) => {
  const apiKey = process.env.FAST2SMS_API_KEY;

  if (!apiKey) {
    console.log(`
============================================================
📱 SMS SIMULATION (No API Key set in .env)
To: \x1b[32m${phone}\x1b[0m
Message: \x1b[36m${message}\x1b[0m
Timestamp: ${new Date().toISOString()}
============================================================
`);
    return true;
  }

  try {
    // Fast2SMS requires digits only (no spaces, +, or other symbols)
    const cleanNumber = phone ? phone.replace(/\D/g, "") : "";
    if (!cleanNumber) {
      console.error("❌ SMS Error: Phone number is empty or invalid");
      return false;
    }

    const url = new URL("https://www.fast2sms.com/dev/bulkV2");
    url.searchParams.append("authorization", apiKey);
    url.searchParams.append("route", "q");
    url.searchParams.append("message", message);
    url.searchParams.append("language", "english");
    url.searchParams.append("flash", "0");
    url.searchParams.append("numbers", cleanNumber);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "accept": "application/json"
      }
    });

    const data = await response.json();
    console.log(`📱 Fast2SMS Response for ${cleanNumber}:`, data);
    return data.return === true;
  } catch (error) {
    console.error("❌ Error sending SMS via Fast2SMS:", error.message);
    return false;
  }
};
