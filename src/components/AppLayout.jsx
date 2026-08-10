import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useLogoutMutation } from '../services/socialApi.js';
import { Avatar } from './Avatar.jsx';

function NavItem({ to, children }) {
  return (
    <NavLink className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`} to={to} end={to === '/'}>
      {children}
    </NavLink>
  );
}

export function AppLayout({ user, sessionLoading }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout().unwrap();
      navigate('/', { replace: true });
    } finally {
      setMenuOpen(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="My Social Network home">
            <span className="brand-mark" aria-hidden="true">M</span>
            <span>
              <strong>My Social</strong>
              <small>Network</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <NavItem to="/">Discover</NavItem>
            {user && <NavItem to="/feed">Following</NavItem>}
          </nav>

          <div className="header-actions">
            {sessionLoading ? (
              <span className="session-pulse" aria-label="Loading session" />
            ) : user ? (
              <div className="account-menu">
                <button
                  className="account-trigger"
                  type="button"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(open => !open)}
                >
                  <Avatar user={user} size="small" />
                  <span>{user.displayName}</span>
                </button>
                {menuOpen && (
                  <div className="account-popover">
                    <Link to={`/u/${user.username}`} onClick={() => setMenuOpen(false)}>View profile</Link>
                    <Link to="/settings" onClick={() => setMenuOpen(false)}>Edit profile</Link>
                    <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
                      {isLoggingOut ? 'Logging out…' : 'Log out'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link className="button button-quiet header-login" to="/login">Log in</Link>
                <Link className="button button-primary" to="/register">Join the network</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Built from Narek Vardzelyan&apos;s original 2018 React prototype.</p>
        <span>Thoughtful connections, one post at a time.</span>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavItem to="/">Discover</NavItem>
        {user ? <NavItem to="/feed">Following</NavItem> : <NavItem to="/login">Log in</NavItem>}
        {user && <NavItem to={`/u/${user.username}`}>Profile</NavItem>}
      </nav>
    </div>
  );
}
