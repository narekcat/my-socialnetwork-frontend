import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLoginMutation, useRegisterMutation } from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';

const initialForm = {
  username: '',
  displayName: '',
  email: '',
  identity: '',
  password: '',
};

export function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState(initialForm);
  const [login, loginState] = useLoginMutation();
  const [register, registerState] = useRegisterMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const state = isRegister ? registerState : loginState;

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      if (isRegister) {
        await register({
          username: form.username,
          displayName: form.displayName,
          email: form.email,
          password: form.password,
        }).unwrap();
      } else {
        await login({ identity: form.identity, password: form.password }).unwrap();
      }
      navigate(location.state?.from || '/feed', { replace: true });
    } catch {
      // RTK Query exposes the response through mutation state below.
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-story">
        <span className="eyebrow">The next chapter</span>
        <h1>{isRegister ? 'Find your people. Share what matters.' : 'Welcome back to the conversation.'}</h1>
        <p>
          A calmer place to publish ideas, follow interesting humans, and turn small exchanges into lasting connections.
        </p>
        <div className="story-stat">
          <strong>2018 → today</strong>
          <span>Original hand-written React and Redux, thoughtfully evolved.</span>
        </div>
      </div>

      <div className="auth-card surface-card">
        <span className="eyebrow">{isRegister ? 'Create an account' : 'Log in'}</span>
        <h2>{isRegister ? 'Join My Social Network' : 'Good to see you again'}</h2>
        <p className="muted">
          {isRegister ? 'Your profile is the beginning of your corner of the network.' : 'Use your username or email.'}
        </p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <label>
                Display name
                <input name="displayName" value={form.displayName} onChange={updateField} autoComplete="name" required minLength="2" maxLength="60" />
              </label>
              <label>
                Username
                <span className="input-prefix-wrap">
                  <span aria-hidden="true">@</span>
                  <input aria-label="Username" name="username" value={form.username} onChange={updateField} autoComplete="username" required minLength="3" maxLength="30" pattern="[A-Za-z0-9_]+" />
                </span>
              </label>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" required />
              </label>
            </>
          )}

          {!isRegister && (
            <label>
              Username or email
              <input name="identity" value={form.identity} onChange={updateField} autoComplete="username" required />
            </label>
          )}

          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} autoComplete={isRegister ? 'new-password' : 'current-password'} required minLength={isRegister ? 10 : 1} />
            {isRegister && <small>At least 10 characters with upper/lowercase letters and a number.</small>}
          </label>

          {state.error && <div className="inline-error" role="alert">{getErrorMessage(state.error)}</div>}

          <button className="button button-primary button-large" type="submit" disabled={state.isLoading}>
            {state.isLoading ? 'Please wait…' : isRegister ? 'Create my account' : 'Log in'}
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? 'Already part of the network?' : 'New around here?'}{' '}
          <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link>
        </p>
      </div>
    </section>
  );
}
