import { AuthForm } from '@/components/auth/AuthForm';
import { withGuestOnly } from '@/Hoc/withGuestOnly';

function LoginPage() {
  return <AuthForm mode="login" />;
}

export default withGuestOnly(LoginPage);
