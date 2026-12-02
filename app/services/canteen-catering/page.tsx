import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('canteen-catering');

export default function CanteenCateringPage() {
  return <ServicePageLayout slug="canteen-catering" />;
}
