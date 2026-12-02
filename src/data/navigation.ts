export const HEADER_NAV_LINKS = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Productos",
    href: "/products",
    children: [
      { label: "Todos los productos", href: "/products" },
      { label: "Categorías", href: "/products/categories" },
      { label: "Novedades", href: "/products/new" },
    ],
  },
  {
    label: "Recursos",
    href: "/resources",
    children: [
      { label: "Documentación", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  { label: "Precios", href: "/pricing" },
  { label: "Contacto", href: "/contact" },
];

export const FOOTER_NAV_LINKS = [
  {
    title: "Productos",
    links: [
      { label: "Todos los productos", href: "/products" },
      { label: "Categorías", href: "/products/categories" },
      { label: "Novedades", href: "/products/new" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Documentación", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Precios", href: "/pricing" },
      { label: "Contacto", href: "/contact" },
    ],
  },
];

export const SITE_CONFIG = {
  name: "Nuloso",
  logo: "/favicon.svg",
  description: "Soluciones digitales para tu negocio.",
};

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/tu-usuario",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/tu-usuario",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/tu-empresa",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/tu-usuario",
    icon: "github",
  },
];
