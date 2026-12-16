export default function Navbar({ onAddClick }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            JT
          </div>
          <div>
            <h1 className="brand-title">JobTrack</h1>
            <p className="brand-subtitle">Application Pipeline &amp; Stage Tracker</p>
          </div>
        </div>

        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          + Add Application
        </button>
      </div>
    </header>
  );
}
