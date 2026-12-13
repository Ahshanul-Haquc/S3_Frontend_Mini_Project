import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getErrorMessage } from '@/lib/errors';
import { useLoginMutation, useRegisterMutation } from '@/store/api/eventApi';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/store/slices/authSlice';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export function AuthForm({ mode }: AuthFormProps) {
  const dispatch = useAppDispatch();
  const [login, { isLoading: loggingIn }] = useLoginMutation();
  const [register, { isLoading: registering }] = useRegisterMutation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isRegister = mode === 'register';
  const isLoading = loggingIn || registering;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    try {
      const result = isRegister
        ? await register({ name: name.trim(), email: email.trim(), password }).unwrap()
        : await login({ email: email.trim(), password }).unwrap();
      // Saving credentials is enough: the withGuestOnly HOC sees the user and redirects.
      dispatch(setCredentials(result));
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-sm rounded-lg border bg-background p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">{isRegister ? 'Create account' : 'Welcome back'}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {isRegister ? 'Register as a normal user.' : 'Log in to your account.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isRegister && (
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Please wait…' : isRegister ? 'Register' : 'Log in'}
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        {isRegister ? 'Already have an account? ' : "Don't have an account? "}
        <Link href={isRegister ? '/login' : '/register'} className="font-medium text-foreground underline">
          {isRegister ? 'Log in' : 'Register'}
        </Link>
      </p>
    </div>
  );
}
