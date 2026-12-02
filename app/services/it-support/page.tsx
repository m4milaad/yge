import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('it-support');

export default function ItSupportPage() {
  return <ServicePageLayout slug="it-support" />;
}
