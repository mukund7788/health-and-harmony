import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { getConditionBySlug } from "@/data/conditions";
import { ConditionPageTemplate } from "@/components/ConditionPageTemplate";
import { buildCanonical } from "@/data/seo-config";

const data = getConditionBySlug("diabetes-diet-program")!;

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: buildCanonical(`/${data.slug}`) },
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    url: buildCanonical(`/${data.slug}`),
    locale: "en_IN",
    type: "website",
  },
};

export default function DiabetesDietPage() {
  if (!data) notFound();
  return <ConditionPageTemplate condition={data} />;
}
