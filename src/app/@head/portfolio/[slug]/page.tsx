import AdminHeadScripts from "@/components/AdminHeadScripts";
import { getPortfolioCategorySeo } from "@/lib/seo";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PortfolioHead({ params }: PageProps) {
  const { slug } = await params;
  const data = await getPortfolioCategorySeo(slug);

  return <AdminHeadScripts html={data?.category.headScript} />;
}