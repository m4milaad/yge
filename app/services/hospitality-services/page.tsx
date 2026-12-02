import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('hospitality-services');

export default function HospitalityServicesPage() {
  return <ServicePageLayout slug="hospitality-services" />;
}
