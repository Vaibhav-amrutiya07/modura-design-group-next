import { getPublicData } from "@/lib/public-data";
import type { HomeData } from "./HomeClient";
import type { Metadata } from "next";

import HomeClient from "./HomeClient";
// import SeoJsonLd from "@/components/SeoJsonLd";
import { generateSeoMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata("home", "/");
}

export default async function HomePage() {
  const raw = await getPublicData<HomeData>("home");
  const homeData: HomeData = {
    services: Array.isArray(raw?.services) ? raw.services : [],
    counters: raw?.counters ?? null,
    clients: Array.isArray(raw?.clients) ? raw.clients : [],
    testimonials: Array.isArray(raw?.testimonials) ? raw.testimonials : [],
    blogs: Array.isArray(raw?.blogs) ? raw.blogs : [],
    portfolios: Array.isArray(raw?.portfolios) ? raw.portfolios : [],
  };
  return (
    <>
      {/* <SeoJsonLd pageKey="home" /> */}
      <HomeClient homeData={homeData} />
    </>
  );
}