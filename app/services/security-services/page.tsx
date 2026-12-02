import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('security-services');

export default function SecurityServicesPage() {
  return <ServicePageLayout slug="security-services" />;
}
