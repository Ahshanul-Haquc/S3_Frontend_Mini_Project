import { RegistrationsView } from '@/components/registrations/RegistrationsView';

// Public page (URL: /). Anyone can view, nobody can edit here.
export default function HomePage() {
  return <RegistrationsView canManage={false} />;
}
