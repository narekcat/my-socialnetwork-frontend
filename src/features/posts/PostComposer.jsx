import { useState } from 'react';
import { Avatar } from '../../components/Avatar.jsx';
import { useCreatePostMutation } from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';

export function PostComposer({ user }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [createPost, state] = useCreatePostMutation();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createPost({ title, body }).unwrap();
      setTitle('');
      setBody('');
      setExpanded(false);
    } catch {
      // The mutation state renders the server message.
    }
  }

  return (
    <section className={`composer surface-card${expanded ? ' is-expanded' : ''}`}>
      <div className="composer-heading">
        <Avatar user={user} />
        <button className="composer-prompt" type="button" onClick={() => setExpanded(true)}>
          Share an idea, {user.displayName.split(' ')[0]}…
        </button>
      </div>

      {expanded && (
        <form onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="post-title">Post title</label>
          <input
            id="post-title"
            className="composer-title"
            placeholder="Give your thought a clear title"
            value={title}
            onChange={event => setTitle(event.target.value)}
            minLength="3"
            maxLength="120"
            required
            autoFocus
          />
          <label className="sr-only" htmlFor="post-body">Post body</label>
          <textarea
            id="post-body"
            placeholder="What are you thinking about?"
            value={body}
            onChange={event => setBody(event.target.value)}
            minLength="3"
            maxLength="5000"
            rows="5"
            required
          />
          {state.error && <div className="inline-error" role="alert">{getErrorMessage(state.error)}</div>}
          <div className="composer-footer">
            <span>{body.length}/5000</span>
            <div>
              <button className="button button-quiet" type="button" onClick={() => setExpanded(false)}>Cancel</button>
              <button className="button button-primary" type="submit" disabled={state.isLoading}>Publish</button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
