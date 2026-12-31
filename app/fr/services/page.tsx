import ServicesPage, { servicesMeta } from "@/components/ServicesPage";

export const metadata = servicesMeta(true);

export default function Page() {
  return <ServicesPage french />;
}
