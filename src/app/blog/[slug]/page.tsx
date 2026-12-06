import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  const url = buildCanonical(`/blog/${post.slug}`);

  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url,
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt,
      authors: [SITE_CONFIG.doctor.name],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const url = buildCanonical(`/blog/${post.slug}`);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Blog", url: buildCanonical("/blog") },
    { name: post.title, url },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: `${SITE_CONFIG.doctor.name} (${SITE_CONFIG.doctor.qualifications})`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    mainEntityOfPage: url,
  };

  return (
    <article className="bg-alabaster py-14 sm:py-20">
      <JsonLd data={[breadcrumb, articleSchema]} />
      <div className="container-page max-w-3xl space-y-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-pine hover:text-amber-clinical"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Clinical Nutrition Blog</span>
        </Link>

        <header className="space-y-4 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-md bg-mist px-2.5 py-1 font-medium text-pine">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-pine leading-tight">
            {post.title}
          </h1>

          <p className="text-sm text-muted">
            Reviewed by <strong className="text-pine">{SITE_CONFIG.doctor.name}</strong> ({SITE_CONFIG.doctor.qualifications}, Reg. {SITE_CONFIG.doctor.regNo})
          </p>
        </header>

        <div className="space-y-8">
          <p className="text-lg leading-relaxed text-ink font-medium">
            {post.excerpt}
          </p>
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-pine">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="rounded-xl border border-pine/20 bg-mist p-7 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-pine">
            Ready for a personalised diet plan?
          </h2>
          <p className="text-sm text-muted">
            Speak with our clinical nutritionist team on WhatsApp or explore the related condition pathway.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <WhatsAppButton
              message={`Hello Health & Harmony, I read "${post.title}" and would like to book a consult.`}
              label="Book consult on WhatsApp"
              variant="primary"
            />
            <Link
              href={`/${post.relatedConditionSlug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine hover:text-amber-clinical"
            >
              <span>Explore related diet program</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
