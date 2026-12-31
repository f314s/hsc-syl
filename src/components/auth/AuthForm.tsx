'use client';

// Shared sign-up / log-in form.
//
// login:  posts the credentials straight to Auth.js' Credentials provider.
// signup: first creates the account via /api/signup (validation + argon2id
//         hashing happen server-side), then signs the new user in.
//
// Both flows end at `/`; failures show one plain error line. Login failures
// are intentionally generic ("Invalid username or password") so the form
// cannot be used to probe which usernames exist.
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FormEvent } from 'react';

export interface AuthFormProps {
  mode: 'login' | 'signup';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === 'signup';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);

    try {
      if (isSignup) {
        const res = await fetch('/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          setError(data.error ?? 'Could not create the account. Please try again.');
          return;
        }
      }

      const res = await signIn('credentials', { username, password, redirect: false });
      if (res?.error) {
        setError(
          isSignup
            ? 'Account created, but signing in failed — please log in.'
            : 'Invalid username or password.',
        );
        return;
      }
      router.push('/');
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1 className="auth-title">⚔️ HSC Syllabus Quest</h1>
        <p className="auth-sub">{isSignup ? 'Create your account' : 'Log in to continue'}</p>

        <label className="auth-field">
          <span>Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            minLength={isSignup ? 3 : undefined}
            maxLength={20}
          />
        </label>

        <label className="auth-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            required
            minLength={isSignup ? 8 : undefined}
          />
        </label>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button className="auth-btn" type="submit" disabled={busy}>
          {busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
        </button>

        <p className="auth-alt">
          {isSignup ? (
            <>
              Already have an account? <Link href="/login">Log in</Link>
            </>
          ) : (
            <>
              New here? <Link href="/signup">Sign up</Link>
            </>
          )}
        </p>

        {isSignup && (
          <p className="auth-hint">
            Username: 3–20 letters, numbers or underscore. Password: at least 8 characters.
          </p>
        )}
      </form>
    </div>
  );
}