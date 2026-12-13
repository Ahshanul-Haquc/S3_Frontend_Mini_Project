import { RegistrationsView } from '@/components/registrations/RegistrationsView';
import { withAccessPermission } from '@/Hoc/withAccessPermission';

function AdminRegistrationsPage() {
  return <RegistrationsView canManage />;
}

// URL: /admin/registrations. The HOC blocks everyone who is not an admin.
export default withAccessPermission(AdminRegistrationsPage, ['admin']);
