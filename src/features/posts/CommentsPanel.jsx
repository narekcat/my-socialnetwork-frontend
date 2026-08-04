import { useState } from 'react';
import { Link } from 'react-router';
import { Avatar } from '../../components/Avatar.jsx';
import { LoadingState } from '../../components/StatusStates.jsx';
import {
  useAddCommentMutation,
  useDeleteCommentMutation,
  useGetCommentsQuery,
} from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';
import { formatRelativeTime } from '../../utils/time.js';

export function CommentsPanel({ postId, user }) {
  const [body, setBody] = useState('');
  const { data: comments = [], isLoading, error } = useGetCommentsQuery(postId);
  const [addComment, addState] = useAddCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await addComment({ postId, body }).unwrap();
      setBody('');
    } catch {
      // Mutation error is rendered below.
    }
  }

  return (
    <section className="comments-panel" aria-label="Comments">
      {user ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <Avatar user={user} size="small" />
          <input value={body} onChange={event => setBody(event.target.value)} placeholder="Write a thoughtful reply…" maxLength="1000" required />
          <button type="submit" disabled={addState.isLoading}>Reply</button>
        </form>
      ) : (
        <p className="comment-login"><Link to="/login">Log in</Link> to join this conversation.</p>
      )}

      {addState.error && <div className="inline-error" role="alert">{getErrorMessage(addState.error)}</div>}
      {isLoading && <LoadingState label="Loading replies" />}
      {error && <div className="inline-error" role="alert">{getErrorMessage(error)}</div>}

      <div className="comment-list">
        {comments.map(comment => (
          <article className="comment" key={comment.id}>
            <Link to={`/u/${comment.author.username}`}><Avatar user={comment.author} size="small" /></Link>
            <div className="comment-bubble">
              <div>
                <Link to={`/u/${comment.author.username}`}>{comment.author.displayName}</Link>
                <time dateTime={comment.createdAt}>{formatRelativeTime(comment.createdAt)}</time>
              </div>
              <p>{comment.body}</p>
              {user?.username === comment.author.username && (
                <button className="comment-delete" type="button" onClick={() => deleteComment({ postId, commentId: comment.id })}>Delete</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
