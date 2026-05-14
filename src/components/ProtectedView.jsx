import { useUser } from '../hooks/useUser';

export function ProtectedView({ children }) {
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return <p className="protected-msg">Debes iniciar sesión para ver este contenido.</p>;
  }

  return <>{children}</>;
}
