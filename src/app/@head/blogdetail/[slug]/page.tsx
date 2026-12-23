import AdminHeadScripts from "@/components/AdminHeadScripts";
import { getBlogDetailSeo } from "@/lib/seo";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogHead({ params }: PageProps) {
  const { slug } = await params;
  const data = await getBlogDetailSeo(slug);

  return <AdminHeadScripts html={data?.headScript} />;
}