import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('facility-management');

export default function FacilityManagementPage() {
  return <ServicePageLayout slug="facility-management" />;
}
