// Replace placeholders using owner-approved details only. No invented claims.
// Leave liveMode false until the release checklist is complete.
export const COMPANY = {
  liveMode: false,
  deploymentBase: "/firstProject/", // use "/" on a dedicated domain
  launchApproved: false,
  contentApproved: false,
  deliveryVerified: false, // owner approval after contact delivery and content review
  licence: "", businessHours: "", warranty: "", testimonials: [], certifications: [],
  approvedServiceAreas: [], // owner verified only
  leadEndpoint: "", // reserved for verified HTTPS backend; not enabled by this release

  theme: "forest", // forest | navy | graphite | sand
  careerEnquiries: false, // enable only with owner approval
  pwa: false, // optional offline public fallback; requires HTTPS and production build
  seoLaunch: false, // enable only after real company details and content approval
  streetAddress: "",
  addressLocality: "",
  addressRegion: "",
  analyticsId: "", // optional, not automatically loaded; see README
  locations: [], // {slug, name, nameAr, description, descriptionAr, details, detailsAr} verified only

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
  projects: [] // { title, titleAr, category, description, descriptionAr, image, alt, beforeImage, afterImage, location, locationAr, scope, scopeAr, materials, materialsAr, completedOn }
};
