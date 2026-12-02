import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('general-order-supplies');

export default function GeneralOrderSuppliesPage() {
  return <ServicePageLayout slug="general-order-supplies" />;
}
