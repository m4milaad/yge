import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('event-management');

export default function EventManagementPage() {
  return <ServicePageLayout slug="event-management" />;
}
