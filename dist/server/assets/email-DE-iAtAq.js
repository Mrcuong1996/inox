import "@emailjs/browser";
async function sendEmail(payload) {
  {
    throw new Error(
      "EmailJS chưa được cấu hình. Vui lòng cập nhật SERVICE_ID, TEMPLATE_ID và PUBLIC_KEY trong src/lib/email.ts"
    );
  }
}
export {
  sendEmail as s
};
