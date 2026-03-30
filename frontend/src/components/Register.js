import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        'Could not create your account. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page row justify-content-center">
      <div className="col-lg-5 col-md-7">
        <div className="auth-card">
          <div className="auth-card-header">
            <h1>Create your account</h1>
            <p>Register as a buyer to save and manage favourite listings.</p>
          </div>
          <div className="auth-card-body">
            {error && (
              <div className="alert alert-danger py-2 small mb-3" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-medium">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  className="form-control form-control-lg"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Jane Doe"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="reg-email" className="form-label fw-medium">
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className="form-control form-control-lg"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="reg-password" className="form-label fw-medium">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  className="form-control form-control-lg"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                />
                <div className="form-text">
                  Use 8+ characters. Passwords are stored securely (hashed).
                </div>
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={submitting}
              >
                {submitting ? 'Creating account…' : 'Create account'}
              </button>
            </form>
            <p className="small text-center mt-4 mb-0 text-muted">
              Already registered?{' '}
              <Link to="/login" className="fw-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
