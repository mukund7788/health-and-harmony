import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Clinical Nutrition Blog & Doctor Guides",
  description:
    "Doctor-reviewed articles on diabetes diet plans, PCOS insulin resistance, thyroid food timing, fatty liver reversal, and daily nutrition audits.",
  alternates: { canonical: buildCanonical("/blog") },
  openGraph: {
    title: "Clinical Nutrition Blog & Doctor Guides | Health & Harmony",
    description:
      "Doctor-reviewed articles on diabetes diet plans, PCOS insulin resistance, thyroid food timing, fatty liver reversal, and daily nutrition audits.",
    url: buildCanonical("/blog"),
    locale: "en_IN",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Clinical Nutrition Blog", url: buildCanonical("/blog") },
  ]);

  return (
    <div className="bg-alabaster py-14 sm:py-20">
      <JsonLd data={breadcrumb} />
      <div className="container-page">
        <div className="max-w-3xl mb-12 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Doctor-Reviewed Guides · {SITE_CONFIG.doctor.name}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Clinical Nutrition &amp; Metabolic Health Journal
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Evidence-based answers to patient questions on diabetes, PCOS, thyroid care, fatty liver, and sustainable meal habits.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-hairline bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-muted mb-3">
                  <span className="rounded-md bg-mist px-2.5 py-1 font-medium text-pine">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-semibold text-pine mb-2.5 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-amber-clinical transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  {post.excerpt}
                </p>
              </div>

              <div className="border-t border-hairline pt-4 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.publishedAt}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-pine hover:text-amber-clinical"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
