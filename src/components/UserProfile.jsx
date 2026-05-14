import { useUser } from '../hooks/useUser';

export function UserProfile() {
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return <p className="empty-state">No hay usuario autenticado.</p>;
  }

  return (
    <div className="profile-card">
      <div className="profile-avatar">{user.name.charAt(0)}</div>
      <div className="profile-info">
        <p><span>Nombre</span>{user.name}</p>
        <p><span>Email</span>{user.email}</p>
        <p><span>Rol</span><span className={`role-badge role-${user.role}`}>{user.role}</span></p>
      </div>
    </div>
  );
}
