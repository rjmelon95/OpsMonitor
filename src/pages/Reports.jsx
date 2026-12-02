
function Reports({ incidents = [], userRole }) {
  const profileName =
    userRole === "admin" ? "Administrador" : "Analista";

  const total = incidents.length;

  const resolved = incidents.filter(
    (incident) => incident.status === "Resolvido"
  ).length;

  const open = total - resolved;

  const resolutionRate =
    total > 0 ? Math.round((resolved / total) * 100) : 0;

  const priorities = [
    { name: "Crítica", className: "critica" },
    { name: "Alta", className: "alta" },
    { name: "Média", className: "media" },
    { name: "Baixa", className: "baixa" },
  ].map((priority) => ({
    ...priority,
    count: incidents.filter(
      (incident) =>
        incident.priority?.toLowerCase() === priority.name.toLowerCase()
    ).length,
  }));

  const statuses = [
    { name: "Aberto", className: "status-aberto" },
    { name: "Em análise", className: "status-em-analise" },
    { name: "Em atendimento", className: "status-em-atendimento" },
    { name: "Resolvido", className: "status-resolvido" },
  ].map((status) => ({
    ...status,
    count: incidents.filter(
      (incident) => incident.status === status.name
    ).length,
  }));

  const systems = Object.entries(
    incidents.reduce((result, incident) => {
      const name = incident.system || "Não informado";
      result[name] = (result[name] || 0) + 1;
      return result;
    }, {})
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const maxSystemCount = systems[0]?.count || 0;

  function getPercentage(value) {
    return total > 0 ? (value / total) * 100 : 0;
  }

  function exportCSV() {
    if (incidents.length === 0) return;

    const headers = [
      "ID",
      "Título",
      "Descrição",
      "Sistema",
      "Tipo",
      "Ambiente",
      "Categoria",
      "Prioridade",
      "Status",
      "Responsável",
      "Data de abertura",
      "Data de resolução",
    ];

    function formatDate(value) {
      if (!value) return "";
      return new Date(value).toLocaleString("pt-BR");
    }

    function escapeCSV(value) {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    }

    const rows = incidents.map((incident) => [
      incident.id,
      incident.title,
      incident.description,
      incident.system,
      incident.systemType,
      incident.environment,
      incident.category,
      incident.priority,
      incident.status,
      incident.responsible,
      formatDate(incident.createdAt),
      formatDate(incident.resolvedAt),
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(";"),
      ...rows.map((row) => row.map(escapeCSV).join(";")),
    ].join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `opsmonitor-relatorios-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <>
      <header className="topbar">
        <div>
          <span className="page-label">
            IT OPERATIONS / RELATÓRIOS
          </span>
          <h1>Relatórios</h1>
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
          <span className="section-tag">
            ANÁLISE OPERACIONAL
          </span>

          <h2>Indicadores de incidentes</h2>

          <p>
            Acompanhe a distribuição e a evolução dos incidentes
            registrados no OpsMonitor.
          </p>
        </div>

        <div className="reports-header-actions">
          <div className="environment-status">
            <span className="status-indicator"></span>
            Dados atualizados automaticamente
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={exportCSV}
            disabled={incidents.length === 0}
          >
            Exportar CSV
          </button>
        </div>
      </section>

      <section className="reports-metrics">
        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Total de incidentes
          </span>
          <strong>{total}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Em aberto
          </span>
          <strong>{open}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Resolvidos
          </span>
          <strong>{resolved}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Taxa de resolução
          </span>
          <strong>{resolutionRate}%</strong>
        </article>
      </section>

      <section className="reports-grid">
        <article className="content-panel reports-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por prioridade</h2>
              <p>Distribuição conforme criticidade</p>
            </div>
          </div>

          <div className="reports-chart">
            {priorities.map((priority) => (
              <div className="reports-chart-row" key={priority.name}>
                <div className="reports-chart-label">
                  <span>{priority.name}</span>
                  <strong>{priority.count}</strong>
                </div>

                <div className="reports-chart-track">
                  <div
                    className={`reports-chart-fill ${priority.className}`}
                    style={{
                      width: `${getPercentage(priority.count)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="content-panel reports-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por status</h2>
              <p>Situação atual das ocorrências</p>
            </div>
          </div>

          <div className="reports-chart">
            {statuses.map((status) => (
              <div className="reports-chart-row" key={status.name}>
                <div className="reports-chart-label">
                  <span>{status.name}</span>
                  <strong>{status.count}</strong>
                </div>

                <div className="reports-chart-track">
                  <div
                    className={`reports-chart-fill ${status.className}`}
                    style={{
                      width: `${getPercentage(status.count)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="content-panel reports-panel reports-systems-panel">
          <div className="panel-header">
            <div>
              <h2>Incidentes por sistema</h2>
              <p>Ranking de sistemas por volume de ocorrências</p>
            </div>
          </div>

          {systems.length > 0 ? (
            <div className="reports-system-list">
              {systems.map((system, index) => {
                const isTop = system.count === maxSystemCount;

                return (
                  <div
                    className={`reports-system-row ${isTop ? "top-system" : ""}`}
                    key={system.name}
                  >
                    <div className="reports-system-info">
                      <div className="reports-system-name">
                        <span className="reports-system-position">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="reports-system-title">
                          {system.name}
                        </span>
                      </div>

                      <div className="reports-system-count">
                        <strong>{system.count}</strong>
                        <span>
                          {system.count === 1 ? "incidente" : "incidentes"}
                        </span>
                      </div>
                    </div>

                    {isTop && (
                      <span className="reports-top-label">
                        Maior volume
                      </span>
                    )}

                    <div className="reports-system-track">
                      <div
                        className={`reports-system-fill ${isTop ? "highlight" : ""}`}
                        style={{
                          width: `${getPercentage(system.count)}%`,
                        }}
                      />
                    </div>

                    <span className="reports-system-percentage">
                      {Math.round(getPercentage(system.count))}% do total
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="reports-empty">
              Nenhum incidente registrado até o momento.
            </p>
          )}
        </article>
      </section>

      <footer className="dashboard-footer">
        OpsMonitor · Relatórios baseados nos incidentes registrados
      </footer>
    </>
  );
}

export default Reports;
