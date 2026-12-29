import { getPublicData, getPublicList } from "@/lib/public-data";
import { cleanContentHtml } from "@/lib/content-html";
import type { FAQ, Certification, CompanyBlog, TeamMember } from "./CompanyClient";

import type { Metadata } from "next";

import CompanyClient from "./CompanyClient";

import SeoJsonLd from "@/components/SeoJsonLd";

import { generateSeoMetadata } from "@/lib/seo";

// SEO cache refresh
export const revalidate = 60;

// Dynamic About Us SEO
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata("company", "/company");
}

// About Us Page
export default async function CompanyPage() {
  const [rawFaqs, certifications, blogData, teamMembers] = await Promise.all([
    getPublicList<FAQ>("faqs"), getPublicList<Certification>("certifications"),
    getPublicData<{ items: CompanyBlog[] }>("blogs", { page: 1, limit: 3 }),
    getPublicList<TeamMember>("team"),
  ]);
  const faqs = rawFaqs.map(faq => ({ ...faq, answer: cleanContentHtml(faq.answer) }));
  const companyBlogs = (Array.isArray(blogData?.items) ? blogData.items : [])
    .filter(blog => blog.slug && blog.publishedAt)
    .sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0,3);
  return (
    <>
      {/* <SeoJsonLd pageKey="company" /> */}

      <CompanyClient faqs={faqs} certifications={certifications} companyBlogs={companyBlogs} teamMembers={teamMembers} />
    </>
  );
}
