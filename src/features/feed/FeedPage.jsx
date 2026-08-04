import { Link } from 'react-router';
import { PostComposer } from '../posts/PostComposer.jsx';
import { PostList } from '../posts/PostList.jsx';

export function FeedPage({ user, scope }) {
  const personal = scope === 'feed';

  return (
    <div className="feed-layout">
      <aside className="feed-sidebar">
        <div className="sidebar-copy">
          <span className="eyebrow">{personal ? 'Your circle' : 'Open network'}</span>
          <h1>{personal ? `What your people are sharing` : 'Ideas worth slowing down for.'}</h1>
          <p>
            {personal
              ? 'A focused stream from people you chose to follow.'
              : 'Discover recent posts from across the community, then shape a feed of your own.'}
          </p>
        </div>
        {!user && (
          <div className="join-card">
            <strong>Make this network yours.</strong>
            <p>Join to publish, react, comment, and follow.</p>
            <Link className="button button-primary" to="/register">Create an account</Link>
          </div>
        )}
        <div className="principles-card">
          <span>Community note</span>
          <p>Be curious. Credit people. Disagree with ideas without diminishing the person.</p>
        </div>
      </aside>

      <section className="feed-column" aria-label={personal ? 'Following feed' : 'Global feed'}>
        {user && <PostComposer user={user} />}
        <PostList scope={scope} user={user} />
      </section>
    </div>
  );
}
