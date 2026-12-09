export const HEADER_NAV_LINKS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "All Solutions", href: "/solutions" },
      { label: "For Businesses", href: "/solutions/business" },
      { label: "For Individuals", href: "/solutions/individuals" },
    ],
  },
  {
    label: "Why Nuloso",
    href: "/why-nuloso",
    children: [
      { label: "Our Approach", href: "/why-nuloso#approach" },
      { label: "How It Works", href: "/why-nuloso#how-it-works" },
      { label: "Our Values", href: "/why-nuloso#values" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV_LINKS = [
  {
    title: "Solutions",
    links: [
      { label: "All Solutions", href: "/solutions" },
      { label: "For Businesses", href: "/solutions/business" },
      { label: "For Individuals", href: "/solutions/individuals" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Approach", href: "/why-nuloso#approach" },
      { label: "How It Works", href: "/why-nuloso#how-it-works" },
      { label: "FAQs", href: "/faq" },
      { label: "Help Center", href: "/help" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export const SITE_CONFIG = {
  name: "Nuloso",
  logo: "/favicon.svg",
  description:
    "Simple technology, practical solutions. We make technology work for you, without the complexity.",
};

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/your-username",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/your-username",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/your-company",
    icon: "linkedin",
  },
];
