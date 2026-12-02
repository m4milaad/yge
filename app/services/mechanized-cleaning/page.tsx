import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('mechanized-cleaning');

export default function MechanizedCleaningPage() {
  return <ServicePageLayout slug="mechanized-cleaning" />;
}
