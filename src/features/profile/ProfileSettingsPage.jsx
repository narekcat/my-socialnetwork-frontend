import { useState } from 'react';
import { Avatar } from '../../components/Avatar.jsx';
import { useUpdateProfileMutation } from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';

export function ProfileSettingsPage({ user }) {
  const [form, setForm] = useState({
    displayName: user.displayName,
    bio: user.bio || '',
    avatarUrl: user.avatarUrl || '',
  });
  const [saved, setSaved] = useState(false);
  const [updateProfile, state] = useUpdateProfileMutation();

  function updateField(event) {
    const { name, value } = event.target;
    setSaved(false);
    setForm(current => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await updateProfile(form).unwrap();
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return (
    <section className="settings-layout">
      <div className="settings-intro">
        <span className="eyebrow">Profile settings</span>
        <h1>Make your presence feel like you.</h1>
        <p>Your username stays stable; everything else can evolve with you.</p>
        <Avatar user={{ ...user, ...form }} size="large" />
      </div>

      <form className="settings-card surface-card form-stack" onSubmit={handleSubmit}>
        <label>
          Display name
          <input name="displayName" value={form.displayName} onChange={updateField} minLength="2" maxLength="60" required />
        </label>
        <label>
          Bio
          <textarea name="bio" value={form.bio} onChange={updateField} rows="5" maxLength="280" placeholder="What should people know about you?" />
          <small>{form.bio.length}/280</small>
        </label>
        <label>
          Avatar URL
          <input name="avatarUrl" type="url" value={form.avatarUrl} onChange={updateField} maxLength="2048" placeholder="https://…" />
        </label>
        {state.error && <div className="inline-error" role="alert">{getErrorMessage(state.error)}</div>}
        {saved && <div className="inline-success" role="status">Profile saved.</div>}
        <button className="button button-primary button-large" type="submit" disabled={state.isLoading}>
          {state.isLoading ? 'Saving…' : 'Save profile'}
        </button>
      </form>
    </section>
  );
}
