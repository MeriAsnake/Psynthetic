// EmailJS configuration
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string;

export const sendReceiptEmail = async (
  userEmail: string,
  dataset: any,
  purchase: any
) => {
  try {
    const templateParams = {
      to_email: userEmail,
      dataset_name: dataset.title,
      amount: `$${(purchase.amount / 100).toFixed(2)}`,
      order_date: new Date(purchase.created_at).toLocaleDateString(),
      download_link: `${process.env.NEXT_PUBLIC_BASE_URL}datasets/${dataset.id}/success`,
      current_year: new Date().getFullYear(),
    };

    console.log("Email template params:", templateParams);

    // Use EmailJS send endpoint with proper format
    const response = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PUBLIC_KEY}`,
        },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: templateParams,
        }),
      }
    );

    if (response.ok) {
      console.log("Email sent successfully");
      return { success: true };
    } else {
      const errorText = await response.text();
      throw new Error(`EmailJS API error: ${response.status} - ${errorText}`);
    }
  } catch (error) {
    console.error("❌ Email send failed:", error);
    return { success: false, error };
  }
};
