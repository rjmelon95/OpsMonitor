
import "./Monitoring.css";

const monitoredSystems = [
  {
    name: "API de autenticação",
    type: "API",
    availability: "99,98%",
    responseTime: "124 ms",
    status: "Operacional",
    statusClass: "operacional",
  },
  {
    name: "Plataforma de pagamentos",
    type: "Plataforma",
    availability: "99,92%",
    responseTime: "286 ms",
    status: "Atenção",
    statusClass: "atencao",
  },
  {
    name: "Serviço de notificações",
    type: "Serviço",
    availability: "99,95%",
    responseTime: "198 ms",
    status: "Operacional",
    statusClass: "operacional",
  },
  {
    name: "Banco de dados operacional",
    type: "Banco de dados",
    availability: "99,99%",
    responseTime: "42 ms",
    status: "Operacional",
    statusClass: "operacional",
  },
  {
    name: "Plataforma de integração",
    type: "Plataforma",
    availability: "98,70%",
    responseTime: "850 ms",
    status: "Crítico",
    statusClass: "critico",
  },
];

function Monitoring({ userRole }) {
  const profileName =
    userRole === "admin" ? "Administrador" : "Analista";

  const totalSystems = monitoredSystems.length;

  const operational = monitoredSystems.filter(
    (system) => system.status === "Operacional"
  ).length;

  const attention = monitoredSystems.filter(
    (system) => system.status === "Atenção"
  ).length;

  const critical = monitoredSystems.filter(
    (system) => system.status === "Crítico"
  ).length;

  return (
    <>
      <header className="topbar">
        <div>
          <span className="page-label">
            IT OPERATIONS / MONITORAMENTO
          </span>
          <h1>Monitoramento</h1>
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
            AMBIENTE DEMONSTRATIVO
          </span>

          <h2>Saúde dos sistemas</h2>

          <p>
            Acompanhe indicadores simulados de disponibilidade
            e tempo de resposta dos sistemas.
          </p>
        </div>

        <div className="environment-status">
          <span className="status-indicator"></span>
          Monitoramento demonstrativo
        </div>
      </section>

      <section className="monitoring-metrics">
        <article className="monitoring-metric-card">
          <span className="monitoring-metric-icon info"></span>
          <p>Sistemas monitorados</p>
          <strong>{String(totalSystems).padStart(2, "0")}</strong>
        </article>

        <article className="monitoring-metric-card">
          <span className="monitoring-metric-icon success"></span>
          <p>Operacionais</p>
          <strong>{String(operational).padStart(2, "0")}</strong>
        </article>

        <article className="monitoring-metric-card">
          <span className="monitoring-metric-icon warning"></span>
          <p>Em atenção</p>
          <strong>{String(attention).padStart(2, "0")}</strong>
        </article>

        <article className="monitoring-metric-card">
          <span className="monitoring-metric-icon danger"></span>
          <p>Críticos</p>
          <strong>{String(critical).padStart(2, "0")}</strong>
        </article>
      </section>

      <section className="content-panel monitoring-panel">
        <div className="panel-header">
          <div>
            <h2>Sistemas monitorados</h2>
            <p>
              Indicadores fictícios para demonstração da aplicação
            </p>
          </div>

          <span className="monitoring-count">
            {totalSystems} sistemas
          </span>
        </div>

        <div className="monitoring-list">
          {monitoredSystems.map((system) => (
            <article className="monitoring-system" key={system.name}>
              <div className="monitoring-system-info">
                <div>
                  <h3>{system.name}</h3>
                  <span>{system.type}</span>
                </div>

                <span
                  className={`monitoring-status ${system.statusClass}`}
                >
                  <span></span>
                  {system.status}
                </span>
              </div>

              <div className="monitoring-system-metrics">
                <div>
                  <span>Disponibilidade</span>
                  <strong>{system.availability}</strong>
                </div>

                <div>
                  <span>Tempo de resposta</span>
                  <strong>{system.responseTime}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="dashboard-footer">
        OpsMonitor · Indicadores simulados de monitoramento
      </footer>
    </>
  );
}

export default Monitoring;
