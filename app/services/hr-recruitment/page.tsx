import ServicePageLayout, { serviceMetadata } from '@/components/ServicePageLayout';

export const metadata = serviceMetadata('hr-recruitment');

export default function HrRecruitmentPage() {
  return <ServicePageLayout slug="hr-recruitment" />;
}
