import { useParams } from 'react-router';
import { Avatar } from '../../components/Avatar.jsx';
import { ErrorNotice, LoadingState } from '../../components/StatusStates.jsx';
import {
  useFollowProfileMutation,
  useGetProfileQuery,
  useUnfollowProfileMutation,
} from '../../services/socialApi.js';
import { getErrorMessage } from '../../utils/errors.js';
import { PostList } from '../posts/PostList.jsx';

export function ProfilePage({ viewer }) {
  const { username } = useParams();
  const { data: profile, isLoading, error, refetch } = useGetProfileQuery(username);
  const [follow, followState] = useFollowProfileMutation();
  const [unfollow, unfollowState] = useUnfollowProfileMutation();

  if (isLoading) {
    return <LoadingState label="Opening profile" />;
  }
  if (error) {
    return <ErrorNotice message={getErrorMessage(error, 'This profile could not be loaded.')} onRetry={refetch} />;
  }

  const followBusy = followState.isLoading || unfollowState.isLoading;

  return (
    <div className="profile-layout">
      <section className="profile-hero surface-card">
        <div className="profile-cover" aria-hidden="true"><span /></div>
        <div className="profile-main">
          <Avatar user={profile} size="large" />
          <div className="profile-copy">
            <span className="eyebrow">@{profile.username}</span>
            <h1>{profile.displayName}</h1>
            <p>{profile.bio || 'Still writing the introduction to this corner of the network.'}</p>
          </div>
          {viewer && !profile.isViewer && (
            <button
              className={`button ${profile.viewerFollows ? 'button-quiet' : 'button-primary'}`}
              type="button"
              disabled={followBusy}
              onClick={() => profile.viewerFollows ? unfollow(profile.username) : follow(profile.username)}
            >
              {profile.viewerFollows ? 'Following' : 'Follow'}
            </button>
          )}
        </div>
        <dl className="profile-stats">
          <div><dt>Posts</dt><dd>{profile.postCount}</dd></div>
          <div><dt>Followers</dt><dd>{profile.followerCount}</dd></div>
          <div><dt>Following</dt><dd>{profile.followingCount}</dd></div>
          <div><dt>Joined</dt><dd>{new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</dd></div>
        </dl>
      </section>

      {(followState.error || unfollowState.error) && (
        <ErrorNotice message={getErrorMessage(followState.error || unfollowState.error)} />
      )}

      <section className="profile-posts">
        <div className="section-heading">
          <span className="eyebrow">Published here</span>
          <h2>Recent posts</h2>
        </div>
        <PostList author={profile.username} user={viewer} />
      </section>
    </div>
  );
}
