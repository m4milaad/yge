import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('pest-control');

export default function PestControlPage() {
  return <ServicePageLayout slug="pest-control" />;
}
