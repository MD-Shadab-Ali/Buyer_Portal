import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import PageLoader from './components/PageLoader';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function HomeRedirect() {
  const { isAuthenticated, ready } = useAuth();
  if (!ready) {
    return <PageLoader />;
  }
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

function PublicOnly({ children }) {
  const { isAuthenticated, ready } = useAuth();
  if (!ready) {
    return <PageLoader />;
  }
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route
        path="/login"
        element={
          <PublicOnly>
            <Login />
          </PublicOnly>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnly>
            <Register />
          </PublicOnly>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function AppHeader() {
  const { isAuthenticated, ready, user, logout } = useAuth();
  const location = useLocation();
  
  // Check if on auth pages
  const isLoginPage = location.pathname === '/login';
  const isRegisterPage = location.pathname === '/register';

  return (
    <header className="app-header border-bottom bg-white">
      <div className="container py-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
        <Link to="/" className="app-brand d-flex align-items-center">
          <span className="app-brand-mark" aria-hidden>
            ◆
          </span>
          <span>Buyer Portal</span>
        </Link>
        <nav className="d-flex align-items-center gap-2 flex-wrap">
          {!ready ? (
            <span className="small text-muted">Loading…</span>
          ) : isAuthenticated ? (
            <>
              <span className="small text-muted d-none d-sm-inline">
                {user?.name}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={logout}
              >
                Sign out
              </button>
            </>
          ) : isLoginPage ? (
            // On login page, show only Register button
            <Link to="/register" className="btn btn-sm btn-primary">
              Register
            </Link>
          ) : isRegisterPage ? (
            // On register page, show only Sign in button
            <Link to="/login" className="btn btn-sm btn-outline-primary">
              Sign in
            </Link>
          ) : (
            // On other pages (not auth pages), show both buttons
            <>
              <Link to="/login" className="btn btn-sm btn-outline-primary">
                Sign in
              </Link>
              <Link to="/register" className="btn btn-sm btn-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function AppShell() {
  return (
    <div className="app-shell min-vh-100 d-flex flex-column">
      <AppHeader />
      <main className="app-main flex-grow-1 py-4">
        <div className="container">
          <AppRoutes />
        </div>
      </main>
      <footer className="app-footer border-top py-3 mt-auto">
        <div className="container small text-muted text-center">
          &copy; {new Date().getFullYear()} Buyer Portal. Real Estate Business.
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
