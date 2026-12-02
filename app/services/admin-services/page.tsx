import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('admin-services');

export default function AdminServicesPage() {
  return <ServicePageLayout slug="admin-services" />;
}
