
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import StatusUpdate from "./components/StatusUpdate.jsx";
import IncidentForm from "./pages/IncidentForm.jsx";
import IncidentList from "./pages/IncidentList.jsx";
import DashboardOverview from "./pages/DashboardOverview.jsx";
import Monitoring from "./pages/Monitoring.jsx";
import Reports from "./pages/Reports.jsx";
import "./App.css";

import {
  loadIncidents,
  saveIncidents,
  generateIncidentId,
} from "./data/incidentStorage.js";

function App() {
  const [incidents, setIncidents] = useState(() => loadIncidents());
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedIncident, setSelectedIncident] = useState(null);

  function handleSaveIncident(formData) {
    const now = new Date().toISOString();

    const newIncident = {
      id: generateIncidentId(incidents),
      ...formData,
      status: "Aberto",
      createdAt: now,
      resolvedAt: null,
      history: [
        {
          date: now,
          previousStatus: null,
          newStatus: "Aberto",
          observation: "Incidente registrado no ambiente demonstrativo.",
        },
      ],
    };

    setIncidents((previous) => [...previous, newIncident]);
    setActivePage("incidents");
  }

  function handleUpdateIncident(formData) {
    if (!selectedIncident) return;

    const now = new Date().toISOString();

    const updatedIncident = {
      ...selectedIncident,
      ...formData,
      history: [
        ...(selectedIncident.history || []),
        {
          type: "edit",
          date: now,
          previousStatus: selectedIncident.status,
          newStatus: selectedIncident.status,
          observation: "Informações cadastrais do incidente atualizadas.",
        },
      ],
    };

    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === selectedIncident.id
          ? updatedIncident
          : incident
      )
    );

    setSelectedIncident(updatedIncident);
    setActivePage("incident-details");
  }

  function handleUpdateStatus(nextStatus, observation) {
    if (!selectedIncident) return;

    const currentIncident = incidents.find(
      (incident) => incident.id === selectedIncident.id
    );

    if (!currentIncident) return;

    const now = new Date().toISOString();

    const updatedIncident = {
      ...currentIncident,
      status: nextStatus,
      resolvedAt:
        nextStatus === "Resolvido"
          ? now
          : currentIncident.status === "Resolvido" && nextStatus === "Aberto"
            ? null
            : currentIncident.resolvedAt || null,
      history: [
        ...(currentIncident.history || []),
        {
          type: "status",
          date: now,
          previousStatus: currentIncident.status,
          newStatus: nextStatus,
          observation:
            observation ||
            "Status atualizado no ambiente demonstrativo.",
        },
      ],
    };

    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === currentIncident.id
          ? updatedIncident
          : incident
      )
    );

    setSelectedIncident(updatedIncident);
  }

  useEffect(() => {
    saveIncidents(incidents);
  }, [incidents]);

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => {
          setSelectedIncident(null);
          setActivePage(page);
        }}
      />

      {activePage === "new-incident" ? (
        <main className="main-content">
          <IncidentForm
            onSave={handleSaveIncident}
            onCancel={() => setActivePage("incidents")}
          />
        </main>
      ) : activePage === "edit-incident" ? (
        <main className="main-content">
          <IncidentForm
            initialData={selectedIncident}
            isEditing={true}
            onSave={handleUpdateIncident}
            onCancel={() => setActivePage("incident-details")}
          />
        </main>
      ) : activePage === "incidents" ? (
        <main className="main-content">
          <IncidentList
            incidents={incidents}
            onNewIncident={() => setActivePage("new-incident")}
            onSelectIncident={(incident) => {
              setSelectedIncident(incident);
              setActivePage("incident-details");
            }}
          />
        </main>
      ) : activePage === "incident-details" ? (
        <main className="main-content">
          <section className="content-panel">
            <div className="panel-header">
              <div>
                <h2>Detalhes do incidente</h2>
                <p>Consulta da ocorrência selecionada</p>
              </div>

              <div>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setActivePage("edit-incident")}
                >
                  Editar incidente
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setActivePage("incidents")}
                >
                  Voltar
                </button>
              </div>
            </div>

            {selectedIncident && (
              <div className="incident-details">
                <p><strong>ID:</strong> {selectedIncident.id}</p>
                <p><strong>Título:</strong> {selectedIncident.title}</p>
                <p><strong>Descrição:</strong> {selectedIncident.description}</p>
                <p><strong>Sistema:</strong> {selectedIncident.system}</p>
                <p><strong>Tipo:</strong> {selectedIncident.systemType}</p>
                <p><strong>Ambiente:</strong> {selectedIncident.environment}</p>
                <p><strong>Categoria:</strong> {selectedIncident.category}</p>
                <p><strong>Prioridade:</strong> {selectedIncident.priority}</p>
                <p><strong>Status:</strong> {selectedIncident.status}</p>
                <p>
                  <strong>Responsável:</strong>{" "}
                  {selectedIncident.responsible || "Não definido"}
                </p>

                {selectedIncident.resolvedAt && (
                  <p>
                    <strong>Data da resolução:</strong>{" "}
                    {new Date(selectedIncident.resolvedAt).toLocaleString("pt-BR")}
                  </p>
                )}

                <StatusUpdate
                  currentStatus={selectedIncident.status}
                  onUpdate={handleUpdateStatus}
                  onCancel={() => setActivePage("incidents")}
                />

                <h3>Histórico</h3>

                {(selectedIncident.history || []).map((event, index) => (
                  <div className="history-item" key={index}>
                    <p>
                      <strong>Data:</strong>{" "}
                      {new Date(event.date).toLocaleString("pt-BR")}
                    </p>

                    <p>
                      <strong>
                        {event.type === "edit" ? "Alteração:" : "Status:"}
                      </strong>{" "}
                      {event.type === "edit"
                        ? "Dados cadastrais atualizados"
                        : event.previousStatus
                          ? `${event.previousStatus} → ${event.newStatus}`
                          : event.newStatus}
                    </p>

                    <p>
                      <strong>Observação:</strong> {event.observation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      ) : activePage === "monitoring" ? (
        <main className="main-content">
          <Monitoring />
        </main>
      ) : activePage === "reports" ? (
        <main className="main-content">
          <Reports incidents={incidents} />
        </main>
      ) : (
        <main className="main-content">
          <DashboardOverview incidents={incidents} />
        </main>
      )}
    </div>
  );
}

export default App;
