/**
 * Single source of truth for your personal Link-in-Bio website.
 *
 * Customize your profile, badges, contact actions, social links, custom links,
 * and footer below without editing HTML, CSS, or application logic.
 * (Optional: run `node scripts/sync-static.mjs` after editing to also update
 * static No-JS HTML fallbacks, JSON-LD, `llms.txt`, and `sitemap.xml`.)
 *
 * Rules for links:
 * - Only links with `enabled: true` and a valid `https://` URL are rendered.
 * - Reorder items in `links` to change their display order on the page.
 * - Drop any `<name>.svg` file into `assets/icons/` and reference `icon: "<name>"`
 *   (if omitted or not found, it automatically falls back to `globe.svg`).
 */
export const profile = {
  name: "Enes Turan",

  headline: "Software Engineer at JumpCloud",

  canonicalUrl: "https://devenes.github.io/turan-dock/",

  badges: [
    {
      label: "Google Developer Expert",
      icon: "sparkle",
      url: "https://me.developers.google.com/u/enesturan",
    },
  ],

  location: "Istanbul, Türkiye",

  description: "",

  avatar: {
    src: "./assets/images/profile.webp",
    alt: "Enes Turan speaking on stage",
  },

  contact: {
    // Split into `user` + `domain` so spam harvesters never find a raw email address in source files
    email: {
      user: "ahmedenesturan",
      domain: "gmail.com",
    },
    organization: "JumpCloud",
    jobTitle: "Software Engineer",
    vcardFilename: "enes-turan.vcf",
    enableQrModal: true,
    enableVcard: true,
    enableCopyEmail: true,
  },

  seo: {
    title: "Enes Turan — Software Engineer & Google Developer Expert",
    description:
      "Official personal profile and social links of Enes Turan — Software Engineer at JumpCloud and Google Developer Expert based in Istanbul, Türkiye.",
    knowsAbout: [
      "Software Engineering",
      "Cloud Architecture",
      "Distributed Systems",
      "Artificial Intelligence",
      "Platform Engineering",
    ],
  },

  analytics: {
    // Cookieless, GDPR-compliant pageview & card-click analytics via Umami Cloud
    enabled: true,
    umamiWebsiteId: "8eaa5053-0b42-46dd-b582-fd6fd47691db",
    umamiScriptUrl: "https://cloud.umami.is/script.js",
  },

  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/devenes/",
      icon: "linkedin",
      enabled: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/enes.ai/",
      icon: "instagram",
      enabled: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100087441315629",
      icon: "facebook",
      enabled: true,
    },
    {
      id: "x",
      label: "X (Twitter)",
      url: "https://x.com/thedevenes",
      icon: "x",
      enabled: true,
    },
    {
      id: "bluesky",
      label: "Bluesky",
      url: "https://bsky.app/profile/devenes.bsky.social",
      icon: "bluesky",
      enabled: true,
    },
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/devenes",
      icon: "github",
      enabled: true,
    },
    {
      id: "youtube",
      label: "YouTube",
      url: "YOUR_YOUTUBE_URL",
      icon: "youtube",
      enabled: false,
    },
  ],

  footer: {
    text: "",
    repoLabel: "Open Source on GitHub",
    repoUrl: "https://github.com/devenes/turan-dock",
  },
};
