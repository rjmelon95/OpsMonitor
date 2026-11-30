
import { useState } from "react";

function IncidentList({ incidents, onNewIncident, onSelectIncident }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [priorityFilter, setPriorityFilter] = useState("Todas");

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
                      <button
                        type="button"
                        className="details-button"
                        onClick={() => onSelectIncident(incident)}
                      >
                        Detalhes
                      </button>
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
    </section>
  );
}

export default IncidentList;
