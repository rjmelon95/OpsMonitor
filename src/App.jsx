
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import StatusUpdate from "./components/StatusUpdate.jsx";
import Auth from "./pages/Auth.jsx";
import IncidentForm from "./pages/IncidentForm.jsx";
import IncidentList from "./pages/IncidentList.jsx";
import DashboardOverview from "./pages/DashboardOverview.jsx";
import Monitoring from "./pages/Monitoring.jsx";
import Reports from "./pages/Reports.jsx";
import Audit from "./pages/Audit.jsx";
import UserManagement from "./pages/UserManagement.jsx";
import { supabase } from "./lib/supabase.js";
import {
  loadIncidentsFromDatabase,
  saveIncidentsToDatabase,
  deleteIncidentFromDatabase,
  loadAuditLogsFromDatabase,
  registerIncidentAudit,
  generateIncidentId,
} from "./data/incidentDatabase.js";
import "./App.css";

function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [userRole, setUserRole] = useState(null);
  const [roleLoading, setRoleLoading] = useState(true);
  const [roleError, setRoleError] = useState(null);

  const [incidents, setIncidents] = useState([]);
  const [incidentsLoadedFor, setIncidentsLoadedFor] = useState(null);
  const [incidentsLoading, setIncidentsLoading] = useState(true);
  const [incidentsError, setIncidentsError] = useState(null);
  const [saveError, setSaveError] = useState(null);

  const [auditLogs, setAuditLogs] = useState([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditError, setAuditError] = useState(null);

  const [activePage, setActivePage] = useState("dashboard");
  const [selectedIncident, setSelectedIncident] = useState(null);

  const userId = session?.user?.id;
  const userEmail = session?.user?.email;

  // Recupera a sessão do Supabase.
  useEffect(() => {
    let mounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Erro ao recuperar sessão:", error);
      }

      setSession(data?.session || null);
      setAuthLoading(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Consulta o perfil de acesso do usuário autenticado.
  useEffect(() => {
    if (!userId) {
      setUserRole(null);
      setRoleError(null);
      setRoleLoading(false);
      return;
    }

    let cancelled = false;

    async function loadUserRole() {
      setRoleLoading(true);
      setRoleError(null);
      setUserRole(null);

      try {
        const { data, error } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userId)
          .single();

        if (error) {
          throw error;
        }

        if (!cancelled) {
          setUserRole(data.role);
        }
      } catch (error) {
        console.error("Erro ao carregar perfil do usuário:", error);

        if (!cancelled) {
          setRoleError(
            "Não foi possível identificar seu perfil de acesso. Entre em contato com o administrador."
          );
        }
      } finally {
        if (!cancelled) {
          setRoleLoading(false);
        }
      }
    }

    loadUserRole();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Carrega os incidentes do usuário diretamente do Supabase.
  useEffect(() => {
    if (!userId) {
      setIncidentsLoadedFor(null);
      setIncidents([]);
      setSelectedIncident(null);
      setActivePage("dashboard");
      setIncidentsLoading(false);
      return;
    }

    let cancelled = false;

    async function loadData() {
      setIncidentsLoading(true);
      setIncidentsError(null);
      setSaveError(null);
      setIncidentsLoadedFor(null);
      setIncidents([]);
      setSelectedIncident(null);
      setActivePage("dashboard");

      try {
        const loadedIncidents = await loadIncidentsFromDatabase(userId);

        if (cancelled) return;

        setIncidents(loadedIncidents);
        setIncidentsLoadedFor(userId);
      } catch (error) {
        console.error("Erro ao carregar incidentes:", error);

        if (!cancelled) {
          setIncidentsError(
            "Não foi possível carregar os incidentes do banco de dados. Verifique sua conexão e tente novamente."
          );
        }
      } finally {
        if (!cancelled) {
          setIncidentsLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Salva as alterações no Supabase somente depois que a leitura terminar.
  useEffect(() => {
    if (!userId || incidentsLoadedFor !== userId) return;

    async function saveData() {
      try {
        await saveIncidentsToDatabase(incidents, userId);
        setSaveError(null);
      } catch (error) {
        console.error("Erro ao salvar incidentes:", error);
        setSaveError(
          "Não foi possível salvar as alterações no banco de dados. Verifique sua conexão."
        );
      }
    }

    saveData();
  }, [incidents, userId, incidentsLoadedFor]);

  // Carrega a auditoria somente para administradores.
  useEffect(() => {
    if (!userId || userRole !== "admin" || activePage !== "audit") {
      return;
    }

    let cancelled = false;

    async function loadAuditData() {
      setAuditLoading(true);
      setAuditError(null);

      try {
        const logs = await loadAuditLogsFromDatabase(userId, userRole);

        if (!cancelled) {
          setAuditLogs(logs);
        }
      } catch (error) {
        console.error("Erro ao carregar auditoria:", error);

        if (!cancelled) {
          setAuditError(
            "Não foi possível carregar os registros de auditoria. Verifique sua conexão e tente novamente."
          );
        }
      } finally {
        if (!cancelled) {
          setAuditLoading(false);
        }
      }
    }

    loadAuditData();

    return () => {
      cancelled = true;
    };
  }, [activePage, userId, userRole]);

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Erro ao sair da conta:", error);
      alert("Não foi possível sair da conta. Tente novamente.");
    }
  }

  function handleNavigate(page) {
    if (
      (page === "audit" || page === "users") &&
      userRole !== "admin"
    ) {
      setActivePage("dashboard");
      setSelectedIncident(null);
      return;
    }

    setSelectedIncident(null);
    setActivePage(page);
  }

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

  async function handleDeleteIncident(incident) {
    if (!userId || !incident?.id) {
      alert("Não foi possível identificar o incidente ou usuário.");
      return;
    }

    try {
      await deleteIncidentFromDatabase(incident.id, userId);

      setIncidents((previous) =>
        previous.filter((item) => item.id !== incident.id)
      );

      if (selectedIncident?.id === incident.id) {
        setSelectedIncident(null);
      }

      setActivePage("incidents");
      alert(`Incidente ${incident.id} excluído com sucesso.`);
    } catch (error) {
      console.error("Erro ao excluir incidente:", error);
      alert(
        "Não foi possível excluir o incidente. Verifique sua conexão e tente novamente."
      );
    }
  }

  async function handleUpdateIncident(formData) {
    if (!selectedIncident || !userId) return;

    const now = new Date().toISOString();

    const fieldsToAudit = [
      "title",
      "description",
      "system",
      "systemType",
      "environment",
      "category",
      "priority",
      "responsible",
    ];

    const fieldLabels = {
      title: "Título",
      description: "Descrição",
      system: "Sistema",
      systemType: "Tipo de sistema",
      environment: "Ambiente",
      category: "Categoria",
      priority: "Prioridade",
      responsible: "Responsável",
    };

    const changes = fieldsToAudit
      .filter((field) => {
        const oldValue = selectedIncident[field] ?? "";
        const newValue = formData[field] ?? "";

        return oldValue !== newValue;
      })
      .map((field) => ({
        field,
        label: fieldLabels[field],
        previousValue: selectedIncident[field] ?? "",
        newValue: formData[field] ?? "",
      }));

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

    try {
      if (changes.length > 0) {
        await registerIncidentAudit({
          incidentCode: selectedIncident.id,
          incidentTitle: updatedIncident.title,
          action: "UPDATE",
          details: {
            changes,
          },
        });
      }

      setIncidents((previous) =>
        previous.map((incident) =>
          incident.id === selectedIncident.id
            ? updatedIncident
            : incident
        )
      );

      setSelectedIncident(updatedIncident);
      setActivePage("incident-details");
    } catch (error) {
      console.error("Erro ao registrar alteração na auditoria:", error);
      alert(
        "Não foi possível registrar a alteração na auditoria. Nenhuma atualização foi aplicada. Tente novamente."
      );
    }
  }

  async function handleUpdateStatus(nextStatus, observation) {
    if (!selectedIncident || !userId) return;

    const currentIncident = incidents.find(
      (incident) => incident.id === selectedIncident.id
    );

    if (!currentIncident) return;

    if (currentIncident.status === nextStatus) return;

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

    try {
      await registerIncidentAudit({
        incidentCode: currentIncident.id,
        incidentTitle: currentIncident.title,
        action: "STATUS_CHANGE",
        details: {
          previousStatus: currentIncident.status,
          newStatus: nextStatus,
          observation:
            observation ||
            "Status atualizado no ambiente demonstrativo.",
        },
      });

      setIncidents((previous) =>
        previous.map((incident) =>
          incident.id === currentIncident.id
            ? updatedIncident
            : incident
        )
      );

      setSelectedIncident(updatedIncident);
    } catch (error) {
      console.error("Erro ao registrar mudança de status na auditoria:", error);
      alert(
        "Não foi possível registrar a mudança de status na auditoria. O status não foi alterado. Tente novamente."
      );
    }
  }

  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0e12",
          color: "#e9c94a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Carregando OpsMonitor...
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  if (roleLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0e12",
          color: "#e9c94a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Identificando perfil de acesso...
      </div>
    );
  }

  if (roleError || !userRole) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          padding: "24px",
          background: "#0c0e12",
          color: "#f1f2f4",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <h2>Não foi possível validar seu acesso</h2>
        <p>{roleError || "Perfil de usuário não encontrado."}</p>
        <button
          type="button"
          onClick={handleSignOut}
          className="primary-button"
        >
          Sair da conta
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        userEmail={userEmail}
        userRole={userRole}
        onSignOut={handleSignOut}
      />

      {incidentsLoading ? (
        <main className="main-content">
          <section className="content-panel">
            <h2>Carregando incidentes...</h2>
            <p>Consultando os dados no banco de dados.</p>
          </section>
        </main>
      ) : incidentsError ? (
        <main className="main-content">
          <section className="content-panel">
            <h2>Erro ao carregar incidentes</h2>
            <p>{incidentsError}</p>
            <button
              type="button"
              className="primary-button"
              onClick={() => window.location.reload()}
            >
              Tentar novamente
            </button>
          </section>
        </main>
      ) : (
        <>
          {saveError && (
            <div
              role="alert"
              style={{
                position: "fixed",
                top: "16px",
                right: "16px",
                zIndex: 9999,
                maxWidth: "380px",
                padding: "14px 18px",
                background: "#3a2020",
                color: "#ffffff",
                border: "1px solid #ef6464",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            >
              {saveError}
            </div>
          )}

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
                onDeleteIncident={handleDeleteIncident}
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
              <Monitoring userRole={userRole} />
            </main>
          ) : activePage === "reports" ? (
            <main className="main-content">
              <Reports
                incidents={incidents}
                userRole={userRole}
              />
            </main>
          ) : activePage === "audit" && userRole === "admin" ? (
            <main className="main-content">
              <Audit
                auditLogs={auditLogs}
                loading={auditLoading}
                error={auditError}
                userRole={userRole}
              />
            </main>
          ) : activePage === "users" && userRole === "admin" ? (
            <main className="main-content">
              <UserManagement
                userRole={userRole}
                userId={userId}
              />
            </main>
          ) : (
            <main className="main-content">
              <DashboardOverview
                incidents={incidents}
                userRole={userRole}
              />
            </main>
          )}
        </>
      )}
    </div>
  );
}

export default App;
