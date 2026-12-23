import AdminHeadScripts from "@/components/AdminHeadScripts";
import { getSoftwareExpertiseSeo } from "@/lib/seo";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ExpertiseHead({ params }: PageProps) {
  const { slug } = await params;
  const data = await getSoftwareExpertiseSeo(slug);

  return <AdminHeadScripts html={data?.headScript} />;
}