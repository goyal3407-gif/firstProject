// Replace placeholders using owner-approved details only. No invented claims.
// Leave liveMode false until the release checklist is complete.
export const COMPANY = {
  liveMode: false,
  name: "",
  nameAr: "",
  logo: "",
  phone: "",
  whatsapp: "", // E.164 digits, without + (e.g. 971XXXXXXXXX)
  email: "",
  supportEmail: "", // verified inbox for complaints; falls back to email
  address: "",
  serviceAreas: ["UAE"],
  websiteUrl: "",
  instagram: "",
  facebook: "",
  maps: "",
  emailjs: { serviceId: "", publicKey: "", quoteTemplateId: "", supportTemplateId: "" }, // Public identifiers only; fixed recipients in provider dashboard.
  projects: [] // { title, titleAr, category, description, descriptionAr, image, alt }
};
