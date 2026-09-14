import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SchemaOrg } from "@/components/schema-org";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToastProvider } from "@/components/ui/overlays";
import { ThemeProvider } from "@/context/theme-context";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { BlogDetailPage, BlogsPage, CaseStudiesPage, CaseStudyDetailPage, HomePage, NotFoundPage, PatternsPage } from "@/src/pages";

function DocumentTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles: Record<string, string> = {
      "/": siteConfig.name,
      "/blogs": `Blog | ${siteConfig.name}`,
      "/case-studies": `Case Studies | ${siteConfig.name}`,
      "/patterns": `Patterns | ${siteConfig.name}`,
    };
    document.title = titles[pathname] ?? siteConfig.name;
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <DocumentTitle />
        <SiteHeader />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/view-details/:slug" element={<BlogDetailPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/case-studies/view-details/:slug" element={<CaseStudyDetailPage />} />
            <Route path="/patterns" element={<PatternsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <SiteFooter />
        <SchemaOrg data={[organizationSchema(), websiteSchema()]} />
      </ToastProvider>
    </ThemeProvider>
  );
}
