
import { useEffect, useRef, useState } from "react";

function IncidentList({
  incidents,
  onNewIncident,
  onSelectIncident,
  onDeleteIncident,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [priorityFilter, setPriorityFilter] = useState("Todas");
  const [incidentToDelete, setIncidentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const cancelButtonRef = useRef(null);

  const filteredIncidents = incidents.filter((incident) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      incident.id.toLowerCase().includes(search) ||
      incident.title.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "Todos" || incident.status === statusFilter;

    const matchesPriority =
      priorityFilter === "Todas" ||
      incident.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  useEffect(() => {
    if (!incidentToDelete) return;

    cancelButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape" && !deleting) {
        setIncidentToDelete(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [incidentToDelete, deleting]);

  async function handleConfirmDelete() {
    if (!incidentToDelete || deleting) return;

    setDeleting(true);

    try {
      await onDeleteIncident(incidentToDelete);
      setIncidentToDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="incidents-page">
      <header className="incidents-page-header">
        <div>
          <span className="section-tag">GESTÃO DE INCIDENTES</span>
          <h2>Incidentes</h2>
          <p>Consulte e acompanhe as ocorrências registradas.</p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={onNewIncident}
        >
          + Novo incidente
        </button>
      </header>

      <div className="incident-search">
        <input
          type="text"
          placeholder="Pesquisar por ID ou título..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="incident-filters">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="Todos">Todos os status</option>
          <option value="Aberto">Aberto</option>
          <option value="Em análise">Em análise</option>
          <option value="Em atendimento">Em atendimento</option>
          <option value="Resolvido">Resolvido</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        >
          <option value="Todas">Todas as prioridades</option>
          <option value="Crítica">Crítica</option>
          <option value="Alta">Alta</option>
          <option value="Média">Média</option>
          <option value="Baixa">Baixa</option>
        </select>
      </div>

      <div className="content-panel">
        <div className="panel-header">
          <div>
            <h2>Todos os incidentes</h2>
            <p>Registros do ambiente demonstrativo</p>
          </div>

          <span className="incident-count">
            {filteredIncidents.length} registros
          </span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Incidente</th>
                <th>Sistema afetado</th>
                <th>Prioridade</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>

            <tbody>
              {filteredIncidents.length > 0 ? (
                filteredIncidents.map((incident) => (
                  <tr key={incident.id}>
                    <td className="incident-id">{incident.id}</td>
                    <td>{incident.title}</td>
                    <td>{incident.system}</td>

                    <td>
                      <span
                        className={`priority ${incident.priority
                          .normalize("NFD")
                          .replace(/[\u0300-\u036f]/g, "")
                          .toLowerCase()}`}
                      >
                        {incident.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status ${incident.status
                          .normalize("NFD")
                          .replace(/[\u0300-\u036f]/g, "")
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {incident.status}
                      </span>
                    </td>

                    <td>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <button
                          type="button"
                          className="details-button"
                          onClick={() => onSelectIncident(incident)}
                        >
                          Detalhes
                        </button>

                        <button
                          type="button"
                          onClick={() => setIncidentToDelete(incident)}
                          style={{
                            background: "#3a2020",
                            color: "#ff7777",
                            border: "1px solid #713737",
                            borderRadius: "6px",
                            padding: "8px 12px",
                            cursor: "pointer",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    Nenhum incidente encontrado para os filtros aplicados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {incidentToDelete && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleting) {
              setIncidentToDelete(null);
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            aria-describedby="delete-modal-description"
            style={{
              width: "100%",
              maxWidth: "440px",
              background: "#171a21",
              border: "1px solid #343945",
              borderRadius: "12px",
              padding: "28px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "rgba(239, 100, 100, 0.12)",
                color: "#ef6464",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                marginBottom: "18px",
              }}
            >
              !
            </div>

            <h2
              id="delete-modal-title"
              style={{
                color: "#f1f2f4",
                fontSize: "20px",
                margin: "0 0 10px",
              }}
            >
              Confirmar exclusão
            </h2>

            <p
              id="delete-modal-description"
              style={{
                color: "#a5aab5",
                fontSize: "14px",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              Você está prestes a excluir permanentemente este incidente.
              Essa ação não poderá ser desfeita.
            </p>

            <div
              style={{
                background: "#20242d",
                border: "1px solid #343945",
                borderRadius: "8px",
                padding: "14px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  display: "block",
                  color: "#9297a3",
                  fontSize: "11px",
                  fontWeight: "600",
                  marginBottom: "6px",
                }}
              >
                INCIDENTE SELECIONADO
              </span>

              <strong
                style={{
                  display: "block",
                  color: "#e9c94a",
                  fontSize: "13px",
                  marginBottom: "5px",
                }}
              >
                {incidentToDelete.id}
              </strong>

              <span
                style={{
                  color: "#f1f2f4",
                  fontSize: "14px",
                }}
              >
                {incidentToDelete.title}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <button
                ref={cancelButtonRef}
                type="button"
                disabled={deleting}
                onClick={() => setIncidentToDelete(null)}
                style={{
                  background: "#252a34",
                  color: "#f1f2f4",
                  border: "1px solid #3a404c",
                  borderRadius: "7px",
                  padding: "11px 18px",
                  cursor: deleting ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  opacity: deleting ? 0.6 : 1,
                }}
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                style={{
                  background: "#a83232",
                  color: "#ffffff",
                  border: "1px solid #c04444",
                  borderRadius: "7px",
                  padding: "11px 18px",
                  cursor: deleting ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  opacity: deleting ? 0.7 : 1,
                }}
              >
                {deleting ? "Excluindo..." : "Excluir incidente"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default IncidentList;
