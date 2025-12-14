"use client";

import { useEffect } from "react";
import emailjs from "@emailjs/browser";

interface EmailSenderProps {
  userEmail: string;
  items: Array<{ dataset_id: number; price: number }>;
  onComplete?: () => void;
}

export function EmailSender({
  userEmail,
  items,
  onComplete,
}: EmailSenderProps) {
  useEffect(() => {
    const sendEmails = async () => {
      console.log("🚀 EmailSender component loaded");

    
      // Check if email already sent for this session
      const emailKey = `email_sent_${items.map((i) => i.dataset_id).join("_")}`;
      if (sessionStorage.getItem(emailKey)) {
        console.log("Email already sent for this purchase");
        return;
      }

      // const SERVICE_ID =  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
      // const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
      // const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

      const SERVICE_ID = "service_tagie0q";
      const TEMPLATE_ID = "template_z0gsa77";
      const PUBLIC_KEY = "448339UXkF2sep4UU";

      for (const item of items) {
        try {
          await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
              to_email: userEmail,
              dataset_name: `Dataset ${item.dataset_id}`,
              amount: `$${item.price.toFixed(2)}`,
              order_date: new Date().toLocaleDateString(),
              download_link: `${window.location.origin}/api/download/direct?id=${item.dataset_id}`,
              current_year: new Date().getFullYear(),
            },
            {
              publicKey: PUBLIC_KEY,
            }
          );
          console.log(`Email sent for dataset ${item.dataset_id}`);
        } catch (error) {
          console.error(`Email failed for dataset ${item.dataset_id}:`, error);
        }
      }

      // Mark emails as sent
      sessionStorage.setItem(emailKey, "true");
      onComplete?.();
    };

    sendEmails();
  }, [userEmail, items, onComplete]);

  return null;
}
