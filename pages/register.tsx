import { AuthForm } from '@/components/auth/AuthForm';
import { withGuestOnly } from '@/Hoc/withGuestOnly';

function RegisterPage() {
  return <AuthForm mode="register" />;
}

export default withGuestOnly(RegisterPage);
