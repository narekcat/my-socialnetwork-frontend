import { useState } from 'react';
import { EmptyState, ErrorNotice, LoadingState } from '../../components/StatusStates.jsx';
import { useGetPostsQuery, useLazyGetPostsQuery } from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';
import { PostCard } from './PostCard.jsx';

export function PostList({ scope = 'global', author, user }) {
  const query = { scope, ...(author ? { author } : {}) };
  const { data, error, isLoading, isFetching, refetch } = useGetPostsQuery(query);
  const [loadPage, loadMoreState] = useLazyGetPostsQuery();
  const [additionalPosts, setAdditionalPosts] = useState([]);
  const [nextCursor, setNextCursor] = useState(undefined);
  const cursor = nextCursor === undefined ? data?.nextCursor : nextCursor;
  const posts = [...(data?.posts || []), ...additionalPosts]
    .filter((post, index, all) => all.findIndex(candidate => candidate.id === post.id) === index);

  async function handleLoadMore() {
    if (!cursor) {
      return;
    }
    try {
      const page = await loadPage({ ...query, before: cursor }, true).unwrap();
      setAdditionalPosts(current => [...current, ...page.posts]);
      setNextCursor(page.nextCursor);
    } catch {
      // Error state is displayed beside the pagination control.
    }
  }

  if (isLoading) {
    return <LoadingState label="Gathering recent posts" />;
  }

  if (error && !data) {
    return <ErrorNotice message={getErrorMessage(error, 'The feed could not be loaded.')} onRetry={refetch} />;
  }

  if (!posts.length) {
    return (
      <EmptyState
        title={scope === 'feed' ? 'Your following feed is quiet' : 'The first post is waiting'}
        message={scope === 'feed' ? 'Follow a few people from Discover, or publish something yourself.' : 'Start the conversation with an idea you care about.'}
      />
    );
  }

  return (
    <div className="post-list" aria-busy={isFetching}>
      {posts.map(post => <PostCard key={post.id} post={post} user={user} />)}
      {loadMoreState.error && <ErrorNotice message={getErrorMessage(loadMoreState.error, 'More posts could not be loaded.')} />}
      {cursor && (
        <button className="button button-quiet load-more" type="button" onClick={handleLoadMore} disabled={loadMoreState.isFetching}>
          {loadMoreState.isFetching ? 'Loading…' : 'Load older posts'}
        </button>
      )}
    </div>
  );
}
