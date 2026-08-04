import { useState } from 'react';
import { Link } from 'react-router';
import { Avatar } from '../../components/Avatar.jsx';
import {
  useDeletePostMutation,
  useRemoveReactionMutation,
  useSetReactionMutation,
  useUpdatePostMutation,
} from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';
import { formatRelativeTime } from '../../utils/time.js';
import { CommentsPanel } from './CommentsPanel.jsx';

export function PostCard({ post, user }) {
  const [editing, setEditing] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);
  const [updatePost, updateState] = useUpdatePostMutation();
  const [deletePost, deleteState] = useDeletePostMutation();
  const [setReaction, reactionState] = useSetReactionMutation();
  const [removeReaction] = useRemoveReactionMutation();
  const mutationError = updateState.error || deleteState.error || reactionState.error;

  async function saveEdit(event) {
    event.preventDefault();
    try {
      await updatePost({ id: post.id, title, body }).unwrap();
      setEditing(false);
    } catch {
      // Mutation error is displayed below.
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this post and its comments? This cannot be undone.')) {
      return;
    }
    await deletePost(post.id);
  }

  function toggleReaction() {
    if (!user) {
      return;
    }
    if (post.viewerReaction) {
      removeReaction(post.id);
    } else {
      setReaction({ postId: post.id, type: 'like' });
    }
  }

  return (
    <article className="post-card surface-card">
      <header className="post-header">
        <Link to={`/u/${post.author.username}`}><Avatar user={post.author} /></Link>
        <div>
          <Link className="author-name" to={`/u/${post.author.username}`}>{post.author.displayName}</Link>
          <div className="post-meta">
            <span>@{post.author.username}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.createdAt} title={new Date(post.createdAt).toLocaleString()}>{formatRelativeTime(post.createdAt)}</time>
          </div>
        </div>
        {post.canEdit && !editing && (
          <div className="post-owner-actions">
            <button type="button" onClick={() => setEditing(true)}>Edit</button>
            <button className="danger-link" type="button" onClick={handleDelete} disabled={deleteState.isLoading}>Delete</button>
          </div>
        )}
      </header>

      {editing ? (
        <form className="edit-post-form" onSubmit={saveEdit}>
          <input value={title} onChange={event => setTitle(event.target.value)} minLength="3" maxLength="120" required />
          <textarea value={body} onChange={event => setBody(event.target.value)} minLength="3" maxLength="5000" rows="5" required />
          <div className="inline-actions">
            <button className="button button-quiet" type="button" onClick={() => setEditing(false)}>Cancel</button>
            <button className="button button-primary" type="submit" disabled={updateState.isLoading}>Save changes</button>
          </div>
        </form>
      ) : (
        <div className="post-content">
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      )}

      {mutationError && <div className="inline-error" role="alert">{getErrorMessage(mutationError)}</div>}

      <footer className="post-actions">
        <button className={post.viewerReaction ? 'is-selected' : ''} type="button" onClick={toggleReaction} disabled={!user || reactionState.isLoading} title={user ? 'React to this post' : 'Log in to react'}>
          <span aria-hidden="true">♥</span> {post.reactionCount || 0}
        </button>
        <button type="button" onClick={() => setCommentsOpen(open => !open)} aria-expanded={commentsOpen}>
          <span aria-hidden="true">◌</span> {post.commentCount || 0} {post.commentCount === 1 ? 'reply' : 'replies'}
        </button>
      </footer>

      {commentsOpen && <CommentsPanel postId={post.id} user={user} />}
    </article>
  );
}
