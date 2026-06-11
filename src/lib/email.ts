import emailjs from "@emailjs/browser";

/**
 * EMAILJS CONFIG — Thay 3 giá trị bên dưới bằng ID từ tài khoản EmailJS của bạn.
 *
 * Hướng dẫn:
 * 1. Đăng ký miễn phí tại https://www.emailjs.com
 * 2. Add Email Service (Gmail) → kết nối tới nguyendunghuyen100690@gmail.com → copy SERVICE_ID
 * 3. Email Templates → Create New Template với các biến:
 *      {{subject}}, {{from_name}}, {{from_phone}}, {{from_email}},
 *      {{from_address}}, {{message}}
 *    Đặt "To Email" = nguyendunghuyen100690@gmail.com → copy TEMPLATE_ID
 * 4. Account → General → copy Public Key
 *
 * Ba giá trị này là PUBLIC KEY — an toàn để đặt trong code client.
 */
export const EMAILJS_CONFIG = {
  SERVICE_ID: "YOUR_SERVICE_ID",
  TEMPLATE_ID: "YOUR_TEMPLATE_ID",
  PUBLIC_KEY: "YOUR_PUBLIC_KEY",
};

export interface EmailPayload {
  subject: string;
  from_name: string;
  from_phone: string;
  from_email?: string;
  from_address?: string;
  message: string;
}

export const isEmailConfigured = () =>
  EMAILJS_CONFIG.SERVICE_ID !== "YOUR_SERVICE_ID" &&
  EMAILJS_CONFIG.TEMPLATE_ID !== "YOUR_TEMPLATE_ID" &&
  EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY";

export async function sendEmail(payload: EmailPayload): Promise<void> {
  if (!isEmailConfigured()) {
    throw new Error(
      "EmailJS chưa được cấu hình. Vui lòng cập nhật SERVICE_ID, TEMPLATE_ID và PUBLIC_KEY trong src/lib/email.ts"
    );
  }

  await emailjs.send(
    EMAILJS_CONFIG.SERVICE_ID,
    EMAILJS_CONFIG.TEMPLATE_ID,
    {
      subject: payload.subject,
      from_name: payload.from_name,
      from_phone: payload.from_phone,
      from_email: payload.from_email || "(không cung cấp)",
      from_address: payload.from_address || "(không cung cấp)",
      message: payload.message,
      to_email: "nguyendunghuyen100690@gmail.com",
    },
    { publicKey: EMAILJS_CONFIG.PUBLIC_KEY }
  );
}
