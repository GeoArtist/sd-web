import fb from "@/public/icons/socials/facebook.svg";
import li from "@/public/icons/socials/linkedin.svg";
import { SocialLinks } from "@/types/socialLinks";

export const socialLinks: SocialLinks[] = [
  {
    url: "https://www.facebook.com/profile.php?id=61568871523118",
    alt: { pl: "Soft-Data na Facebooku", en: "Soft-Data on Facebook" },
    icon: fb,
    shape: "circle",
  },
  {
    url: "https://www.linkedin.com/company/soft-data-pl/",
    alt: { pl: "Soft-Data na LinkedIn", en: "Soft-Data on LinkedIn" },
    icon: li,
    shape: "square",
  },
];
