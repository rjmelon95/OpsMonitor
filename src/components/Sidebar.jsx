
function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">O</div>
        <div>
          <h2>OpsMonitor</h2>
          <span>IT OPERATIONS</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-label">MENU PRINCIPAL</p>

        <button
          className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`nav-item ${activePage === "incidents" ? "active" : ""}`}
          onClick={() => onNavigate("incidents")}
        >
          <span>◉</span> Incidentes
        </button>

        <button
          className={`nav-item ${activePage === "monitoring" ? "active" : ""}`}
          onClick={() => onNavigate("monitoring")}
        >
          <span>⌁</span> Monitoramento
        </button>

        <button
          className={`nav-item ${activePage === "reports" ? "active" : ""}`}
          onClick={() => onNavigate("reports")}
        >
          <span>▤</span> Relatórios
        </button>
      </nav>

      <div className="sidebar-footer">
        <span className="status-indicator"></span>
        <span>Ambiente operacional</span>
      </div>
    </aside>
  );
}

export default Sidebar;
