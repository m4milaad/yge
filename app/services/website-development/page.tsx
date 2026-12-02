import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('website-development');

export default function WebsiteDevelopmentPage() {
  return <ServicePageLayout slug="website-development" />;
}
