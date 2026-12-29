import AdminHeadScripts from "@/components/AdminHeadScripts";
import { getSeoData } from "@/lib/seo";

export const revalidate = 60;

// Use the same key that this page already passes to generateSeoMetadata("...").
const PAGE_KEY = "contact-us";

export default async function PageHead() {
  const seo = await getSeoData(PAGE_KEY);

  return <AdminHeadScripts html={seo?.headScript} />;
}