export default function PageLoader({ label = 'Loading…' }) {
  return (
    <div className="page-loader d-flex flex-column align-items-center justify-content-center py-5 gap-3">
      <div className="spinner-border text-brand" role="status">
        <span className="visually-hidden">{label}</span>
      </div>
      <span className="small text-muted">{label}</span>
    </div>
  );
}
