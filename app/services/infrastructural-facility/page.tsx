import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('infrastructural-facility');

export default function InfrastructuralFacilityPage() {
  return <ServicePageLayout slug="infrastructural-facility" />;
}
