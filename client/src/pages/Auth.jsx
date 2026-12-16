import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../api/auth.jsx';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'seeker' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const account = isRegister
        ? await register(form)
        : await login(form.email, form.password);
      const destination = account.role === 'employer'
        ? '/dashboard/employer'
        : account.role === 'admin' ? '/dashboard/admin' : '/dashboard';
      navigate(destination);
    } catch (err) {
      setError(err.message || 'Unable to complete your request.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-wrap">
      <div className="auth-card">
        <div className="eyebrow muted">
          {isRegister ? 'Start your next chapter' : 'Welcome back'}
        </div>
        <h1>{isRegister ? 'Make your next move.' : 'Good to see you.'}</h1>
        <p>
          {isRegister
            ? 'Create an account to discover opportunities and connect with employers.'
            : 'Sign in to pick up where you left off.'}
        </p>
        <form onSubmit={submit} className="form-stack">
          {isRegister && <>
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              autoComplete="name"
              minLength="2"
              required
              value={form.name}
              onChange={event => setForm({ ...form, name: event.target.value })}
            />
            <label htmlFor="role">I’m joining as</label>
            <select
              id="role"
              value={form.role}
              onChange={event => setForm({ ...form, role: event.target.value })}
            >
              <option value="seeker">Job seeker</option>
              <option value="employer">Employer</option>
            </select>
          </>}
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={event => setForm({ ...form, email: event.target.value })}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={isRegister ? 8 : undefined}
            placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
            required
            value={form.password}
            onChange={event => setForm({ ...form, password: event.target.value })}
          />
          {error && <div role="alert" className="form-error">{error}</div>}
          <button className="button button-primary button-wide" disabled={busy}>
            {busy ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <div className="auth-switch">
          {isRegister ? 'Already have an account?' : 'New to JobConnect?'}{' '}
          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Sign in' : 'Create an account'}
          </Link>
        </div>
      </div>
    </section>
  );
}
