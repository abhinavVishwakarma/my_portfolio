import { TransactionalEmailsApi, TransactionalEmailsApiApiKeys } from "@sendinblue/client";

const apiInstance = new TransactionalEmailsApi();
apiInstance.setApiKey(TransactionalEmailsApiApiKeys.apiKey, process.env.SENDINBLUE_API_KEY);

export async function POST(req) {
    console.log("Received request to send email");
  try {
    const { full_name, email, phone_no, message } = await req.json();

    const payload = {
      sender: { email: process.env.SENDER_EMAIL, name: "abhinav_portfolio" },
      to: [{ email: "abhinavkvish@gmail.com" }],
      subject: "From Abhinav Portfolio: " + full_name,
      htmlContent: `<pre>
Name: ${full_name}
Email: ${email}
Phone No: ${phone_no}
Message: ${message}
</pre>`,
    };

    const result = await apiInstance.sendTransacEmail(payload);
    return new Response(JSON.stringify({ success: true, result }), { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error.message);
    return new Response(JSON.stringify({ success: false, error: error?.message || String(error) }), { status: 500 });
  }
}
