export interface SiteSettings {
  site_name: string;
  contact_email: string;
  contact_phone: string;
  office_address: string;
  social_linkedin: string;
  social_instagram: string;
  social_tiktok: string;
  social_twitter: string;
  social_youtube: string;
}

/**
 * Public site settings exported from the production database.
 * Private server/SMTP credentials are intentionally excluded from client bundles.
 */
export const SITE_SETTINGS: SiteSettings = {
  site_name: "Tex & Turnkey Interiors",
  contact_email: "support@skydepart.com",
  contact_phone: "+1 313 438-SKDT",
  office_address:
    "2 Street 65 - Dubai Investment Park - 2\nDubai - United Arab Emirates\nP.O.BOX : 33258",
  social_linkedin: "https://www.linkedin.com/company/tex-and-turnkey-interiors",
  social_instagram: "https://www.instagram.com/texandturnkey",
  social_tiktok: "https://www.tiktok.com/@texandturnkey",
  social_twitter: "https://twitter.com/texandturnkey",
  social_youtube: "https://www.youtube.com/@texandturnkey",
};
