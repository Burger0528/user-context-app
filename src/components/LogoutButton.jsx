import { useUser } from '../hooks/useUser';

export function LogoutButton() {
  const { logout, isAuthenticated } = useUser();

  if (!isAuthenticated) return null;

  return (
    <button className="btn-secondary" onClick={logout}>
      Cerrar sesión
    </button>
  );
}
