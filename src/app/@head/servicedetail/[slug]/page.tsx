import AdminHeadScripts from "@/components/AdminHeadScripts";
import { getServiceDetailSeo } from "@/lib/seo";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ServiceHead({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceDetailSeo(slug);

  return <AdminHeadScripts html={service?.headScript} />;
}