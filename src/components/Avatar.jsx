function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase() || '?';
}

export function Avatar({ user, size = 'medium' }) {
  if (user?.avatarUrl) {
    return <img className={`avatar avatar-${size}`} src={user.avatarUrl} alt="" />;
  }

  return (
    <span className={`avatar avatar-${size} avatar-fallback`} aria-hidden="true">
      {initials(user?.displayName || user?.username)}
    </span>
  );
}
