export const HEADER_NAV_LINKS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/products/categories" },
      { label: "What's New", href: "/products/new" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Documentation", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV_LINKS = [
  {
    title: "Products",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/products/categories" },
      { label: "What's New", href: "/products/new" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const SITE_CONFIG = {
  name: "Nuloso",
  logo: "/favicon.svg",
  description: "Digital solutions for your business.",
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
  {
    label: "GitHub",
    href: "https://github.com/your-username",
    icon: "github",
  },
];
