export const privacy = {
  name: "Privacy Policy",
  href: "/privacy/",
  intro: "You can browse Sri Lakshmi PGs without creating an account or sharing your name, phone number or email address.",
  sections: [
    {
      title: "Website analytics",
      text: "When enabled, we use Google Analytics 4 to understand which pages people visit and which buttons they click. This can include room enquiries, gallery views and FAQ interactions. Analytics may use cookies or online identifiers and collect technical information such as device type and browser.",
    },
    {
      title: "How people use the site",
      text: "If Microsoft Clarity is enabled, it can collect clicks, scrolling and device information to create heatmaps and session recordings. We mark the chat panel for masking so its text is hidden in recordings.",
    },
    {
      title: "Personal details and chat",
      text: "The enquiry form prepares a WhatsApp message in your browser. When you select Send Enquiry via WhatsApp, your details go to WhatsApp for review. We do not save your form entries on this site. For AI replies, our server sends your question and recent chat context to Google Gemini. Google may use free-tier inputs and responses to improve its products. Local answers are available if the service is unavailable. Your browser keeps your questions in this tab’s session storage until you restart the chat or end the session. We count chat actions without sending your typed questions as analytics events. Please avoid entering sensitive details.",
    },
    {
      title: "Calls, WhatsApp and maps",
      text: "When you open WhatsApp from the chatbot, your question is passed to WhatsApp to prepare a message. You choose whether to send it. Calling or messaging the hostel may share your number with us. Directions links open Google Maps. These services have their own privacy policies.",
    },
    {
      title: "Privacy questions",
      // TODO: confirm with client
      text: "A dedicated privacy contact will be listed here once confirmed.",
    },
  ],
  providers: [
    { name: "Google privacy policy", href: "https://policies.google.com/privacy" },
    { name: "Microsoft privacy statement", href: "https://privacy.microsoft.com/privacystatement" },
    { name: "WhatsApp privacy policy", href: "https://www.whatsapp.com/legal/privacy-policy" },
  ],
};
