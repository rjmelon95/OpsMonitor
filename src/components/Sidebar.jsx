
function Sidebar({
  activePage,
  onNavigate,
  userEmail,
  userRole,
  onSignOut,
}) {
  const isAdmin = userRole === "admin";

  const profileName = isAdmin ? "Administrador" : "Analista";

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
          type="button"
          className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "incidents" ? "active" : ""}`}
          onClick={() => onNavigate("incidents")}
        >
          <span>◉</span> Incidentes
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "monitoring" ? "active" : ""}`}
          onClick={() => onNavigate("monitoring")}
        >
          <span>⌁</span> Monitoramento
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "reports" ? "active" : ""}`}
          onClick={() => onNavigate("reports")}
        >
          <span>▤</span> Relatórios
        </button>

        {isAdmin && (
          <>
            <button
              type="button"
              className={`nav-item ${activePage === "audit" ? "active" : ""}`}
              onClick={() => onNavigate("audit")}
            >
              <span>◷</span> Auditoria
            </button>

            <button
              type="button"
              className={`nav-item ${activePage === "users" ? "active" : ""}`}
              onClick={() => onNavigate("users")}
            >
              <span>♙</span> Usuários
            </button>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <span className="status-indicator"></span>
        <span>Ambiente operacional</span>

        <div
          style={{
            marginTop: "18px",
            paddingTop: "14px",
            borderTop: "1px solid #292e38",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              color: "#9297a3",
              marginBottom: "8px",
              overflowWrap: "anywhere",
            }}
          >
            CONTA CONECTADA
          </p>

          <p
            style={{
              fontSize: "12px",
              color: "#f1f2f4",
              marginBottom: "8px",
              overflowWrap: "anywhere",
            }}
          >
            {userEmail}
          </p>

          <p
            style={{
              fontSize: "11px",
              color: isAdmin ? "#e9c94a" : "#9297a3",
              marginBottom: "5px",
              fontWeight: "600",
            }}
          >
            {profileName}
          </p>

          <p
            style={{
              fontSize: "10px",
              color: "#9297a3",
              marginBottom: "12px",
            }}
          >
            Operações de TI
          </p>

          <button
            type="button"
            className="nav-item"
            onClick={onSignOut}
          >
            <span>↪</span> Sair da conta
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
