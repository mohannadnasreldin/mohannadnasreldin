import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

/**
 * Single source of truth for contact details and social profiles.
 * Every surface (hero, contact, footer, dock, command palette) reads from here.
 */
export const SITE_URL = "https://mohannadnasreldin.is-a.dev";
export const EMAIL = "mohannadnasr.20@gmail.com";
export const GITHUB = "https://github.com/mohannadnasreldin";
export const LINKEDIN = "https://www.linkedin.com/in/mohannad-nasreldin/";
export const WHATSAPP = "https://wa.me/201287941698";

export const SOCIALS = [
  { label: "GitHub", href: GITHUB, Icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN, Icon: FaLinkedin },
  { label: "WhatsApp", href: WHATSAPP, Icon: FaWhatsapp },
];

export const PROOF = ["EGYPTAIR", "IFIN Services", "Aydn Labs", "Flextock"];

/** Recruiter snapshot figures. Sourced from the experience and project data. */
export const SNAPSHOT = {
  years: 3,
  companies: 5,
  projects: 11,
};
