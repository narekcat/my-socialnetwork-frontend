import { Navigate, Route, Routes, useLocation } from 'react-router';
import { AppLayout } from '../components/AppLayout.jsx';
import { LoadingState } from '../components/StatusStates.jsx';
import { AuthPage } from '../features/auth/AuthPage.jsx';
import { FeedPage } from '../features/feed/FeedPage.jsx';
import { ProfilePage } from '../features/profile/ProfilePage.jsx';
import { ProfileSettingsPage } from '../features/profile/ProfileSettingsPage.jsx';
import { useGetMeQuery } from '../services/socialApi.js';

function ProtectedRoute({ user, loading, children }) {
  const location = useLocation();
  if (loading) {
    return <LoadingState label="Checking your session" />;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

function NotFoundPage() {
  return (
    <section className="empty-page surface-card">
      <span className="eyebrow">404</span>
      <h1>This path wandered off.</h1>
      <p>The conversation may have moved, or this page never existed.</p>
      <a className="button button-primary" href="/">Return home</a>
    </section>
  );
}

export function App() {
  const { data: user, isLoading, isFetching } = useGetMeQuery();

  return (
    <Routes>
      <Route element={<AppLayout user={user} sessionLoading={isLoading || isFetching} />}>
        <Route index element={<FeedPage user={user} scope="global" />} />
        <Route
          path="feed"
          element={(
            <ProtectedRoute user={user} loading={isLoading}>
              <FeedPage user={user} scope="feed" />
            </ProtectedRoute>
          )}
        />
        <Route path="login" element={user ? <Navigate to="/feed" replace /> : <AuthPage mode="login" />} />
        <Route path="register" element={user ? <Navigate to="/feed" replace /> : <AuthPage mode="register" />} />
        <Route path="u/:username" element={<ProfilePage viewer={user} />} />
        <Route
          path="settings"
          element={(
            <ProtectedRoute user={user} loading={isLoading}>
              <ProfileSettingsPage user={user} />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
