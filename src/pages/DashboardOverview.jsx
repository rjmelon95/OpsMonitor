
function DashboardOverview({ incidents, userRole }) {
  const total = incidents.length;

  const profileName =
    userRole === "admin" ? "Administrador" : "Analista";

  const open = incidents.filter(
    (item) => item.status !== "Resolvido"
  ).length;

  const critical = incidents.filter(
    (item) => item.priority === "Crítica" && item.status !== "Resolvido"
  ).length;

  const resolved = incidents.filter(
    (item) => item.status === "Resolvido"
  ).length;

  const statusOptions = [
    { name: "Aberto", color: "#5B9CF5" },
    { name: "Em análise", color: "#F0A34A" },
    { name: "Em atendimento", color: "#E9C94A" },
    { name: "Resolvido", color: "#36C98F" },
  ];

  const priorityOptions = [
    { name: "Crítica", color: "#EF6464" },
    { name: "Alta", color: "#F0A34A" },
    { name: "Média", color: "#E9C94A" },
    { name: "Baixa", color: "#36C98F" },
  ];

  const systems = [...new Set(incidents.map((item) => item.system))];

  function getCount(field, value) {
    return incidents.filter((item) => item[field] === value).length;
  }

  function renderBars(options, field) {
    return options.map((option) => {
      const count = getCount(field, option.name);
      const percentage = total > 0 ? (count / total) * 100 : 0;

      return (
        <div className="dashboard-chart-row" key={option.name}>
          <div className="dashboard-chart-label">
            <span>{option.name}</span>
            <strong>{count}</strong>
          </div>

          <div className="dashboard-chart-track">
            <div
              className="dashboard-chart-fill"
              style={{
                width: `${percentage}%`,
                backgroundColor: option.color,
              }}
            />
          </div>
        </div>
      );
    });
  }

  return (
    <>
      <header className="topbar">
        <div>
          <span className="page-label">IT OPERATIONS / VISÃO GERAL</span>
          <h1>Dashboard</h1>
        </div>

        <div className="user-profile">
          <div className="user-avatar">A</div>
          <div>
            <strong>{profileName}</strong>
            <span>Operações de TI</span>
          </div>
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <span className="section-tag">AMBIENTE DEMONSTRATIVO</span>
          <h2>Visão geral das operações</h2>
          <p>
            Acompanhe incidentes, prioridades e a situação dos sistemas.
          </p>
        </div>

        <div className="environment-status">
          <span className="status-indicator"></span>
          Dados demonstrativos
        </div>
      </section>

      <section className="metrics-grid">
        <article className="metric-card">
          <div className="metric-icon yellow"></div>
          <span>Total de incidentes</span>
          <strong>{String(total).padStart(2, "0")}</strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon red"></div>
          <span>Incidentes abertos</span>
          <strong>{String(open).padStart(2, "0")}</strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon orange"></div>
          <span>Prioridade crítica</span>
          <strong>{String(critical).padStart(2, "0")}</strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon green"></div>
          <span>Resolvidos</span>
          <strong>{String(resolved).padStart(2, "0")}</strong>
        </article>
      </section>

      <section className="dashboard-charts">
        <article className="content-panel dashboard-chart-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por status</h2>
              <p>Distribuição das ocorrências</p>
            </div>
          </div>

          <div className="dashboard-chart-content">
            {renderBars(statusOptions, "status")}
          </div>
        </article>

        <article className="content-panel dashboard-chart-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por prioridade</h2>
              <p>Classificação das ocorrências</p>
            </div>
          </div>

          <div className="dashboard-chart-content">
            {renderBars(priorityOptions, "priority")}
          </div>
        </article>

        <article className="content-panel dashboard-chart-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por sistema</h2>
              <p>Concentração por sistema afetado</p>
            </div>
          </div>

          <div className="dashboard-chart-content">
            {systems.length > 0 ? (
              systems.map((system) => {
                const count = getCount("system", system);
                const percentage = total > 0 ? (count / total) * 100 : 0;

                return (
                  <div className="dashboard-chart-row" key={system}>
                    <div className="dashboard-chart-label">
                      <span>{system}</span>
                      <strong>{count}</strong>
                    </div>

                    <div className="dashboard-chart-track">
                      <div
                        className="dashboard-chart-fill"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: "#5B9CF5",
                        }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p>Nenhum incidente registrado.</p>
            )}
          </div>
        </article>
      </section>

      <footer className="dashboard-footer">
        OpsMonitor · Projeto demonstrativo de operações de TI
      </footer>
    </>
  );
}

export default DashboardOverview;
