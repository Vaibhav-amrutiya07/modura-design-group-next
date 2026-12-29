import { getPublicData } from "@/lib/public-data";
import type { Blog } from "./BlogClient";

import type { Metadata } from "next";

import BlogClient from "./BlogClient";

import SeoJsonLd from "@/components/SeoJsonLd";

import { generateSeoMetadata } from "@/lib/seo";

// Refresh SEO metadata periodically
export const revalidate = 60;

// Dynamic Blog SEO
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata("blog", "/blog");
}

// Blog Page
export default async function BlogPage() {
  const data = await getPublicData<{ items: Blog[]; pagination?: { totalPages: number } }>("blogs", { page: 1, limit: 6 });
  const blogs = Array.isArray(data?.items) ? data.items : [];
  return (
    <>
      {/* <SeoJsonLd pageKey="blog" /> */}

      <BlogClient initialBlogs={blogs} initialTotalPages={data?.pagination?.totalPages ?? 1} />
    </>
  );
}
