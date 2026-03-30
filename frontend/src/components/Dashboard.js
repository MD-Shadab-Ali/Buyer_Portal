import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import PageLoader from './PageLoader';
import LogoutConfirmModal from './LogoutConfirmModal';

function HeartIcon({ filled }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      className="flex-shrink-0"
      aria-hidden
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function PropertyCard({ property, busy, variant, onToggle }) {
  const { title, address, price, isFavourite } = property;
  const favourited = variant === 'favourite' ? true : isFavourite;

  return (
    <div className="col-md-6 col-lg-4">
      <div className="property-card d-flex flex-column">
        <div className="property-card-top" aria-hidden />
        <div className="property-card-body d-flex flex-column flex-grow-1">
          <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
            <h3 className="h6 mb-0 fw-semibold lh-sm">{title}</h3>
            <span
              className={`badge rounded-pill ${favourited ? 'text-bg-danger bg-opacity-75' : 'text-bg-light text-muted border'}`}
              title={favourited ? 'In your favourites' : 'Not saved'}
            >
              <span className="d-inline-flex align-items-center gap-1 px-1">
                <HeartIcon filled={favourited} />
              </span>
            </span>
          </div>
          <p className="small text-muted mb-2 flex-grow-0">{address}</p>
          <p className="property-price mb-3">{price}</p>
          <div className="mt-auto">
            {favourited ? (
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary w-100"
                disabled={busy}
                onClick={() => onToggle({ ...property, isFavourite: true })}
              >
                {busy ? 'Updating…' : 'Remove from favourites'}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-primary w-100"
                disabled={busy}
                onClick={() => onToggle(property)}
              >
                {busy ? 'Updating…' : 'Add to favourites'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false); // Add this state

  const load = useCallback(async () => {
    setError('');
    try {
      const { data: payload } = await client.get('/dashboard');
      setData(payload);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Could not load your dashboard. Try refreshing the page.'
      );
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleFavourite(property) {
    const { id, isFavourite } = property;
    setBusyId(id);
    setBanner(null);
    setError('');
    try {
      if (isFavourite) {
        await client.delete(`/favourites/${id}`);
        setBanner({ type: 'success', text: 'Removed from your favourites.' });
      } else {
        await client.post('/favourites', { propertyId: id });
        setBanner({ type: 'success', text: 'Saved to your favourites.' });
      }
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.error || 'Something went wrong. Please try again.';
      setBanner({ type: 'danger', text: msg });
    } finally {
      setBusyId(null);
    }
  }

  // Function to show modal instead of direct logout
  function handleUseDifferentAccount() {
    setShowLogoutModal(true);
  }

  // Function to confirm logout
  function confirmLogout() {
    logout();
    navigate('/login', { replace: true });
    setShowLogoutModal(false);
  }

  // Function to cancel logout
  function cancelLogout() {
    setShowLogoutModal(false);
  }

  if (error && !data) {
    return (
      <div className="alert alert-danger d-flex flex-wrap align-items-center gap-2" role="alert">
        <span>{error}</span>
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={load}>
          Retry
        </button>
      </div>
    );
  }

  if (!data) {
    return <PageLoader label="Loading your dashboard…" />;
  }

  return (
    <div>
      <div className="dashboard-hero mb-4">
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 className="h4 mb-2 fw-semibold">Buyer dashboard</h1>
            <p className="text-muted mb-2 small">
              Signed in as{' '}
              <strong className="text-body">{user?.name || data.user.name}</strong>
              <span className="mx-2 text-muted">·</span>
              <span className="badge text-bg-secondary text-uppercase small">
                {data.user.role}
              </span>
            </p>
            <p className="small text-muted mb-0">{data.user.email}</p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={load}>
              Refresh
            </button>
          </div>
        </div>
      </div>

      {banner && (
        <div
          className={`alert alert-${banner.type} py-2 small d-flex align-items-center justify-content-between gap-2 fade show`}
          role="alert"
        >
          <span>{banner.text}</span>
          <button
            type="button"
            className="btn-close btn-close-sm"
            aria-label="Dismiss"
            onClick={() => setBanner(null)}
          />
        </div>
      )}

      <section className="mb-5">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
          <div>
            <h2 className="section-title mb-0">My favourites</h2>
            <p className="section-sub mb-0">
              {data.favourites.length === 0
                ? 'No saved listings yet'
                : `${data.favourites.length} saved ${data.favourites.length === 1 ? 'property' : 'properties'}`}
            </p>
          </div>
        </div>

        {data.favourites.length === 0 ? (
          <div className="empty-favourites">
            <p className="text-muted small mb-0">
              Browse the listings below and choose <strong>Add to favourites</strong> to
              build your shortlist.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {data.favourites.map((p) => (
              <PropertyCard
                key={p.id}
                property={{ ...p, isFavourite: true }}
                busy={busyId === p.id}
                variant="favourite"
                onToggle={toggleFavourite}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-3">
          <h2 className="section-title mb-0">Browse properties</h2>
          <p className="section-sub mb-0">Sample listings · add or remove from your favourites</p>
        </div>
        <div className="row g-4">
          {data.properties.map((p) => (
            <PropertyCard
              key={p.id}
              property={p}
              busy={busyId === p.id}
              variant="browse"
              onToggle={toggleFavourite}
            />
          ))}
        </div>
      </section>

      <div className="mt-5 pt-3 border-top">
        <button
          type="button"
          className="btn btn-link btn-sm text-muted text-decoration-none p-0"
          onClick={handleUseDifferentAccount} // Changed from useDifferentAccount
        >
          Use a different account
        </button>
      </div>

      {/* modal component */}
      <LogoutConfirmModal 
        isOpen={showLogoutModal}
        onConfirm={confirmLogout}
        onCancel={cancelLogout}
      />
    </div>
  );
}