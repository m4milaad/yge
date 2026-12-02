import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('corporate-gifting');

export default function CorporateGiftingPage() {
  return <ServicePageLayout slug="corporate-gifting" />;
}
