import ServicesPage, { servicesMeta } from "@/components/ServicesPage";

export const metadata = servicesMeta();

export default function Page() {
  return <ServicesPage />;
}
