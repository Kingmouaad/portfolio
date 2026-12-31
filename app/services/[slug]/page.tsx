import { notFound } from "next/navigation";
import ServicePage, { serviceMeta } from "@/components/ServicePage";
import { services } from "@/services";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return services.find((s) => s.en.slug === slug) ?? notFound();
};

export const generateStaticParams = () => services.map((s) => ({ slug: s.en.slug }));
export const generateMetadata = async (props: Props) => serviceMeta(await find(props));

export default async function Page(props: Props) {
  return <ServicePage service={await find(props)} />;
}
