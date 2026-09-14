import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SchemaOrg } from "@/components/schema-org";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BlogList } from "@/features/Blogs/blog-list";
import { CaseStudyList } from "@/features/CaseStudies/case-study-list";
import { PatternsShowcase } from "@/features/Patterns/patterns-showcase";
import { ComponentShowcase } from "@/features/Showcase/component-showcase";
import { getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/fetchers/blog";
import { getCaseStudyBySlug } from "@/lib/fetchers/case-studies";
import { blogPostingSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

const blogDescription = "Example articles powered by typed local JSON and reusable React fetchers.";
const caseStudyDescription = "Example project stories showing a typed, data-driven pattern for dynamic portfolio routes.";

function PageTitle({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`;
    const meta = document.querySelector('meta[name="description"]') ?? document.head.appendChild(Object.assign(document.createElement("meta"), { name: "description" }));
    meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}

export function HomePage() {
  return <><PageTitle title={siteConfig.name} description={siteConfig.description} /><SchemaOrg data={webPageSchema("/", siteConfig.name, siteConfig.description)} /><ComponentShowcase /></>;
}

export function BlogsPage() {
  return <><PageTitle title="Blog" description={blogDescription} /><SchemaOrg data={[webPageSchema("/blogs", "Blog", blogDescription), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }])]} /><section className="container py-12 sm:py-16"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} /><div className="mb-10 mt-8 max-w-2xl"><p className="text-xs font-semibold uppercase text-primary">Example content</p><h1 className="mt-2 text-4xl font-bold sm:text-5xl">Ideas for better frontend foundations</h1><p className="mt-4 text-lg leading-8 text-muted-foreground">{blogDescription}</p></div><BlogList /></section></>;
}

export function BlogDetailPage() {
  const { slug = "" } = useParams();
  const post = getBlogPostBySlug(slug);
  if (!post) return <NotFoundPage />;
  const path = `/blogs/view-details/${post.slug}`;
  const related = getRelatedBlogPosts(post.slug);
  return <><PageTitle title={post.title} description={post.excerpt} /><SchemaOrg data={[blogPostingSchema({ path, title: post.title, description: post.excerpt, publishedAt: post.publishedAt, author: post.author }), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }, { name: post.title, path }])]} /><article className="container py-12 sm:py-16"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blogs" }, { label: post.title }]} /><header className="mx-auto mt-10 max-w-3xl text-center"><Badge variant="secondary">{post.category}</Badge><h1 className="mt-5 text-balance text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1><p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">{post.excerpt}</p><div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground"><span>{post.author}</span><span aria-hidden="true">·</span><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.publishedAt))}</time><span aria-hidden="true">·</span><span className="inline-flex items-center gap-1"><Clock className="size-4" />{post.readingTime}</span></div></header><div className="mx-auto mt-12 max-w-2xl space-y-6 text-base leading-8 text-muted-foreground">{post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="mx-auto mt-12 max-w-2xl border-t pt-6"><Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft className="size-4" />All articles</Link></div></article><section className="border-t bg-muted/35 py-12"><div className="container"><h2 className="mb-6 text-2xl font-bold">Continue reading</h2><div className="grid gap-4 sm:grid-cols-2">{related.map((item) => <Card key={item.slug}><CardHeader><Badge variant="outline" className="mb-2">{item.category}</Badge><CardTitle><Link to={`/blogs/view-details/${item.slug}`} className="hover:text-primary">{item.title}</Link></CardTitle></CardHeader><CardContent><Link to={`/blogs/view-details/${item.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Read article<ArrowRight className="size-4" /></Link></CardContent></Card>)}</div></div></section></>;
}

export function CaseStudiesPage() {
  return <><PageTitle title="Case Studies" description={caseStudyDescription} /><SchemaOrg data={[webPageSchema("/case-studies", "Case Studies", caseStudyDescription), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }])]} /><section className="container py-12 sm:py-16"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} /><div className="mb-10 mt-8 max-w-2xl"><p className="text-xs font-semibold uppercase text-primary">Selected work</p><h1 className="mt-2 text-4xl font-bold sm:text-5xl">Reusable detail pages, demonstrated</h1><p className="mt-4 text-lg leading-8 text-muted-foreground">{caseStudyDescription}</p></div><CaseStudyList /></section></>;
}

export function CaseStudyDetailPage() {
  const { slug = "" } = useParams();
  const study = getCaseStudyBySlug(slug);
  if (!study) return <NotFoundPage />;
  const path = `/case-studies/view-details/${study.slug}`;
  return <><PageTitle title={study.title} description={study.summary} /><SchemaOrg data={[webPageSchema(path, study.title, study.summary), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }, { name: study.title, path }])]} /><article><header className="border-b py-12 sm:py-16"><div className="container"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies", href: "/case-studies" }, { label: study.title }]} /><div className="mt-10 max-w-3xl"><div className="flex flex-wrap gap-2"><Badge>{study.industry}</Badge><Badge variant="outline">{study.service}</Badge></div><h1 className="mt-5 text-balance text-4xl font-bold leading-tight sm:text-5xl">{study.title}</h1><p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">{study.summary}</p></div></div></header><section className="container grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-16"><div className="grid gap-10"><DetailSection eyebrow="Challenge" title="The situation" content={study.challenge} /><DetailSection eyebrow="Approach" title="What changed" content={study.solution} /><DetailSection eyebrow="Outcome" title="The result" content={study.outcome} /></div><aside aria-label="Project results" className="border-l-0 lg:border-l lg:pl-8"><h2 className="text-sm font-semibold">Project results</h2><dl className="mt-5 grid gap-6 sm:grid-cols-3 lg:grid-cols-1">{study.metrics.map((metric) => <div key={metric.label}><dt className="text-sm text-muted-foreground">{metric.label}</dt><dd className="mt-1 text-3xl font-bold">{metric.value}</dd></div>)}</dl></aside></section><div className="container border-t py-8"><Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft className="size-4" />All case studies</Link></div></article></>;
}

function DetailSection({ eyebrow, title, content }: { eyebrow: string; title: string; content: string }) { return <div><p className="text-xs font-semibold uppercase text-primary">{eyebrow}</p><h2 className="mt-2 text-2xl font-bold">{title}</h2><p className="mt-4 leading-8 text-muted-foreground">{content}</p></div>; }
export function PatternsPage() { return <><PageTitle title="Patterns" description="A working component and interaction pattern library for the Universal React Starter." /><PatternsShowcase /></>; }
export function NotFoundPage() { return <section className="container grid min-h-[70dvh] content-center py-16"><PageTitle title="Page not found" description="The requested page does not exist." /><p className="text-sm font-semibold text-primary">404</p><h1 className="mt-3 text-4xl font-bold">Page not found</h1><p className="mt-3 max-w-md text-muted-foreground">The page may have moved, or the address may be incorrect.</p><div className="mt-7"><Button asChild><Link to="/"><ArrowLeft />Back home</Link></Button></div></section>; }
