const fallbackUrl = "http://localhost:5173";

export const siteConfig = {
  name: import.meta.env.VITE_SITE_NAME ?? "Universal React Starter",
  description:
    "A frontend-first React starter with accessible components, design tokens, animation, dark mode, and practical defaults.",
  url: import.meta.env.VITE_SITE_URL ?? fallbackUrl,
  locale: "en_US",
  creator: "Your team",
  keywords: [
    "React starter",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  links: {
    github: "https://github.com/your-org/your-project",
  },
} as const;

export const navigation = [
  { label: "Components", href: "/#components" },
  { label: "States", href: "/#states" },
  { label: "Motion", href: "/#motion" },
  { label: "Blog", href: "/blogs" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Patterns", href: "/patterns" },
] as const;
