const functions = require("firebase-functions");
const https = require("https");

// Set your Mailchimp credentials securely
const MAILCHIMP_API_KEY = "ad290a82f6ccb9c028f10153460d4c2a-us22";
const MAILCHIMP_AUDIENCE_ID = "743fa12ea4";
const DATACENTER = MAILCHIMP_API_KEY.split("-")[1]; // Extracts 'us22' from your API key

exports.subscribeToNewsletter = functions.https.onCall((data, context) => {
  const email = data.email;

  if (!email) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "The function must be called with one argument 'email'.",
    );
  }

  const postData = JSON.stringify({
    email_address: email,
    status: "subscribed",
  });

  const options = {
    hostname: `${DATACENTER}.api.mailchimp.com`,
    path: `/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": postData.length,
      Authorization: `apikey ${MAILCHIMP_API_KEY}`,
    },
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let responseBody = "";
      res.on("data", (chunk) => {
        responseBody += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ success: true, message: "Successfully subscribed!" });
        } else {
          console.error("Mailchimp API Error:", responseBody);
          reject(
            new functions.https.HttpsError(
              "internal",
              "Failed to subscribe. Please try again.",
            ),
          );
        }
      });
    });

    req.on("error", (error) => {
      console.error("Request Error:", error);
      reject(
        new functions.https.HttpsError("internal", "An unexpected error occurred."),
      );
    });

    req.write(postData);
    req.end();
  });
});