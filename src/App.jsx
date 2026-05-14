import { UserProvider } from './context/UserContext';
import { useUser } from './hooks/useUser';
import { Navbar } from './components/Navbar';
import { LoginButton } from './components/LoginButton';
import { LogoutButton } from './components/LogoutButton';
import { UserProfile } from './components/UserProfile';
import { RoleContent } from './components/RoleContent';
import { ProtectedView } from './components/ProtectedView';
import './index.css';

function AppContent() {
  const { error, isLoading, isAuthenticated } = useUser();

  return (
    <div className="app">
      <Navbar />
      <main className="main">
        {isLoading && <div className="loading-bar" />}
        {error && <div className="error-box">{error}</div>}

        {!isAuthenticated ? (
          <div className="section">
            <p className="section-label">Iniciar sesión</p>
            <div className="card">
              <LoginButton />
            </div>
          </div>
        ) : (
          <>
            <div className="section">
              <p className="section-label">Mi perfil</p>
              <div className="card">
                <UserProfile />
              </div>
            </div>

            <div className="section">
              <p className="section-label">Mi panel</p>
              <div className="card">
                <RoleContent />
              </div>
            </div>

            <div className="section">
              <p className="section-label">Acceso privado</p>
              <div className="card">
                <ProtectedView>
                  <div className="private-content">
                    <p>Contenido privado visible solo para usuarios autenticados.</p>
                  </div>
                </ProtectedView>
              </div>
            </div>

            <LogoutButton />
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}
