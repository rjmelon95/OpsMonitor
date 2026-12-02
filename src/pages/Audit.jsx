
import { useMemo, useState } from "react";

function Audit({
  auditLogs = [],
  loading = false,
  error = null,
  userRole,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [actionFilter, setActionFilter] = useState("TODAS");

  const profileName =
    userRole === "admin" ? "Administrador" : "Analista";

  function getLocalDate(value) {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function formatDate(value) {
    if (!value) return "Não informado";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Data inválida";

    return date.toLocaleString("pt-BR");
  }

  function formatValue(value) {
    if (value === null || value === undefined || value === "") {
      return "Vazio";
    }

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  }

  function getActionLabel(action) {
    const labels = {
      DELETE: "Exclusão",
      UPDATE: "Alteração cadastral",
      STATUS_CHANGE: "Mudança de status",
    };

    return labels[action] || action || "Não informado";
  }

  function getActionStyle(action) {
    const styles = {
      DELETE: {
        background: "rgba(239, 100, 100, 0.12)",
        color: "#ef6464",
      },
      UPDATE: {
        background: "rgba(91, 156, 245, 0.12)",
        color: "#5b9cf5",
      },
      STATUS_CHANGE: {
        background: "rgba(233, 201, 74, 0.12)",
        color: "#e9c94a",
      },
    };

    return styles[action] || {
      background: "rgba(146, 151, 163, 0.12)",
      color: "#9297a3",
    };
  }

  function getDetailsText(log) {
    const details = log.details || {};

    if (log.action === "UPDATE") {
      const changes = Array.isArray(details.changes)
        ? details.changes
        : [];

      if (changes.length === 0) {
        return "Alteração cadastral registrada.";
      }

      return changes
        .map((change) => {
          const label = change.label || change.field || "Campo";

          return `${label}: ${formatValue(
            change.previousValue
          )} → ${formatValue(change.newValue)}`;
        })
        .join(" | ");
    }

    if (log.action === "STATUS_CHANGE") {
      const previousStatus = formatValue(details.previousStatus);
      const newStatus = formatValue(details.newStatus);
      const observation = details.observation
        ? ` | Observação: ${details.observation}`
        : "";

      return `Status: ${previousStatus} → ${newStatus}${observation}`;
    }

    if (log.action === "DELETE") {
      return "Incidente excluído do sistema.";
    }

    return "Sem detalhes disponíveis.";
  }

  const filteredLogs = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return auditLogs.filter((log) => {
      const detailsText = JSON.stringify(log.details || {});

      const matchesSearch =
        !search ||
        [
          log.incident_code,
          log.incident_title,
          log.actor_email,
          log.action,
          getActionLabel(log.action),
          detailsText,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(search)
          );

      const logDate = getLocalDate(log.deleted_at);

      const matchesStartDate =
        !startDate || (logDate && logDate >= startDate);

      const matchesEndDate =
        !endDate || (logDate && logDate <= endDate);

      const matchesAction =
        actionFilter === "TODAS" || log.action === actionFilter;

      return (
        matchesSearch &&
        matchesStartDate &&
        matchesEndDate &&
        matchesAction
      );
    });
  }, [auditLogs, searchTerm, startDate, endDate, actionFilter]);

  function clearFilters() {
    setSearchTerm("");
    setStartDate("");
    setEndDate("");
    setActionFilter("TODAS");
  }

  function exportToCSV() {
    if (filteredLogs.length === 0) return;

    const headers = [
      "Data e horário",
      "ID do incidente",
      "Título",
      "Usuário responsável",
      "Ação",
      "Detalhes",
    ];

    function escapeCSV(value) {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    }

    const rows = filteredLogs.map((log) => [
      formatDate(log.deleted_at),
      log.incident_code,
      log.incident_title || "Não informado",
      log.actor_email || "Não informado",
      getActionLabel(log.action),
      getDetailsText(log),
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(";"),
      ...rows.map((row) => row.map(escapeCSV).join(";")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `opsmonitor-auditoria-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  const inputStyle = {
    padding: "11px 12px",
    background: "#20242d",
    color: "#f1f2f4",
    border: "1px solid #343945",
    borderRadius: "7px",
    outline: "none",
    minWidth: "150px",
  };

  const deleteCount = auditLogs.filter(
    (log) => log.action === "DELETE"
  ).length;

  const updateCount = auditLogs.filter(
    (log) => log.action === "UPDATE"
  ).length;

  const statusChangeCount = auditLogs.filter(
    (log) => log.action === "STATUS_CHANGE"
  ).length;

  return (
    <>
      <header className="topbar">
        <div>
          <span className="page-label">
            IT OPERATIONS / AUDITORIA
          </span>
          <h1>Auditoria</h1>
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
            RASTREABILIDADE OPERACIONAL
          </span>

          <h2>Registro de atividades</h2>

          <p>
            Consulte as operações realizadas no OpsMonitor,
            incluindo exclusões, alterações cadastrais e mudanças
            de status dos incidentes.
          </p>
        </div>

        <div className="environment-status">
          <span className="status-indicator"></span>
          Auditoria persistida no banco de dados
        </div>
      </section>

      <section className="reports-metrics">
        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Total de registros
          </span>
          <strong>{auditLogs.length}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Exclusões registradas
          </span>
          <strong>{deleteCount}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Alterações cadastrais
          </span>
          <strong>{updateCount}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Mudanças de status
          </span>
          <strong>{statusChangeCount}</strong>
        </article>
      </section>

      <section className="content-panel">
        <div className="panel-header">
          <div>
            <h2>Histórico de auditoria</h2>
            <p>Registro das operações realizadas na aplicação</p>
          </div>

          <span className="incident-count">
            {filteredLogs.length} de {auditLogs.length} registros
          </span>
        </div>

        <div
          style={{
            padding: "0 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Pesquisar por ID, título, usuário ou detalhe..."
            aria-label="Pesquisar registros de auditoria"
            style={{
              ...inputStyle,
              width: "100%",
              maxWidth: "460px",
            }}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "end",
              gap: "12px",
            }}
          >
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "7px",
                color: "#9297a3",
                fontSize: "12px",
              }}
            >
              Data inicial
              <input
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(event) => setStartDate(event.target.value)}
                style={inputStyle}
              />
            </label>

            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "7px",
                color: "#9297a3",
                fontSize: "12px",
              }}
            >
              Data final
              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(event) => setEndDate(event.target.value)}
                style={inputStyle}
              />
            </label>

            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "7px",
                color: "#9297a3",
                fontSize: "12px",
              }}
            >
              Tipo de ação
              <select
                value={actionFilter}
                onChange={(event) => setActionFilter(event.target.value)}
                style={inputStyle}
              >
                <option value="TODAS">Todas as ações</option>
                <option value="DELETE">Exclusão</option>
                <option value="UPDATE">Alteração cadastral</option>
                <option value="STATUS_CHANGE">Mudança de status</option>
              </select>
            </label>

            <button
              type="button"
              onClick={clearFilters}
              style={{
                ...inputStyle,
                cursor: "pointer",
                color: "#e9c94a",
                fontWeight: "600",
              }}
            >
              Limpar filtros
            </button>

            <button
              type="button"
              onClick={exportToCSV}
              disabled={loading || !!error || filteredLogs.length === 0}
              style={{
                padding: "12px 18px",
                background:
                  loading || error || filteredLogs.length === 0
                    ? "#343945"
                    : "#e9c94a",
                color:
                  loading || error || filteredLogs.length === 0
                    ? "#9297a3"
                    : "#111318",
                border: "none",
                borderRadius: "7px",
                fontWeight: "700",
                cursor:
                  loading || error || filteredLogs.length === 0
                    ? "not-allowed"
                    : "pointer",
                whiteSpace: "nowrap",
              }}
            >
              ↓ Exportar CSV
            </button>
          </div>
        </div>

        {loading ? (
          <p style={{ padding: "20px", color: "#9297a3" }}>
            Carregando registros de auditoria...
          </p>
        ) : error ? (
          <p role="alert" style={{ padding: "20px", color: "#ef6464" }}>
            {error}
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Data e horário</th>
                  <th>ID do incidente</th>
                  <th>Título</th>
                  <th>Usuário responsável</th>
                  <th>Ação</th>
                  <th>Detalhes</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr key={log.id}>
                      <td>{formatDate(log.deleted_at)}</td>

                      <td className="incident-id">
                        {log.incident_code}
                      </td>

                      <td>{log.incident_title || "Não informado"}</td>

                      <td>{log.actor_email || "Não informado"}</td>

                      <td>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "5px 9px",
                            borderRadius: "5px",
                            fontSize: "11px",
                            fontWeight: "700",
                            whiteSpace: "nowrap",
                            ...getActionStyle(log.action),
                          }}
                        >
                          {getActionLabel(log.action)}
                        </span>
                      </td>

                      <td
                        style={{
                          minWidth: "260px",
                          maxWidth: "460px",
                          whiteSpace: "normal",
                          lineHeight: "1.6",
                          color: "#c5c9d2",
                          fontSize: "12px",
                        }}
                      >
                        {getDetailsText(log)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ padding: "24px" }}>
                      {auditLogs.length === 0
                        ? "Nenhum registro de auditoria encontrado."
                        : "Nenhum registro corresponde aos filtros aplicados."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="dashboard-footer">
        OpsMonitor · Auditoria e rastreabilidade de operações
      </footer>
    </>
  );
}

export default Audit;
