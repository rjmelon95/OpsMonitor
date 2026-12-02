
import { useCallback, useEffect, useState } from "react";
import { loadUsers, updateUserRole } from "../data/userManagement.js";

function UserManagement({ userRole, userId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingUser, setUpdatingUser] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [pendingChange, setPendingChange] = useState(null);

  const profileName =
    userRole === "admin" ? "Administrador" : "Analista";

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await loadUsers();
      setUsers(data);
    } catch (err) {
      setError(
        "Não foi possível carregar os usuários. Verifique suas permissões e tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  function handleRoleChange(targetUser, newRole) {
    if (newRole === targetUser.role) return;

    setSuccessMessage("");
    setError(null);

    setPendingChange({
      user: targetUser,
      newRole,
    });
  }

  function cancelRoleChange() {
    setPendingChange(null);
  }

  async function confirmRoleChange() {
    if (!pendingChange) return;

    const { user, newRole } = pendingChange;

    setUpdatingUser(user.id);
    setError(null);
    setSuccessMessage("");

    try {
      await updateUserRole(user.id, newRole);

      setUsers((previous) =>
        previous.map((item) =>
          item.id === user.id
            ? { ...item, role: newRole }
            : item
        )
      );

      setSuccessMessage(
        `O perfil de ${user.email} foi atualizado com sucesso.`
      );

      setPendingChange(null);
    } catch (err) {
      console.error("Erro ao alterar perfil:", err);

      setError(
        err.message ||
          "Não foi possível alterar o perfil do usuário."
      );
    } finally {
      setUpdatingUser(null);
    }
  }

  function formatDate(value) {
    if (!value) return "Não informado";

    return new Date(value).toLocaleDateString("pt-BR");
  }

  function getRoleName(role) {
    return role === "admin" ? "Administrador" : "Analista";
  }

  return (
    <>
      <header className="topbar">
        <div>
          <span className="page-label">
            IT OPERATIONS / ADMINISTRAÇÃO
          </span>
          <h1>Gerenciamento de usuários</h1>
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
            CONTROLE DE ACESSO
          </span>

          <h2>Usuários cadastrados</h2>

          <p>
            Consulte as contas cadastradas no OpsMonitor e
            gerencie seus respectivos perfis de acesso.
          </p>
        </div>

        <div className="environment-status">
          <span className="status-indicator"></span>
          Administração de usuários
        </div>
      </section>

      <section className="reports-metrics">
        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Total de usuários
          </span>
          <strong>{users.length}</strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Administradores
          </span>
          <strong>
            {users.filter((user) => user.role === "admin").length}
          </strong>
        </article>

        <article className="reports-metric-card">
          <span className="reports-metric-label">
            Analistas
          </span>
          <strong>
            {users.filter((user) => user.role === "analyst").length}
          </strong>
        </article>
      </section>

      <section className="content-panel">
        <div className="panel-header">
          <div>
            <h2>Contas cadastradas</h2>
            <p>Controle de perfis e permissões</p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={fetchUsers}
            disabled={loading || updatingUser !== null}
          >
            {loading ? "Atualizando..." : "Atualizar lista"}
          </button>
        </div>

        {successMessage && (
          <p
            role="status"
            style={{
              margin: "0 20px 16px",
              color: "#36c98f",
              fontSize: "13px",
            }}
          >
            {successMessage}
          </p>
        )}

        {error && (
          <p
            role="alert"
            style={{
              margin: "0 20px 16px",
              color: "#ef6464",
              fontSize: "13px",
            }}
          >
            {error}
          </p>
        )}

        {loading ? (
          <p style={{ padding: "20px", color: "#9297a3" }}>
            Carregando usuários...
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Usuário</th>
                  <th>Data de cadastro</th>
                  <th>Perfil atual</th>
                  <th>Gerenciar acesso</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.email || "E-mail não informado"}</td>

                      <td>{formatDate(user.created_at)}</td>

                      <td>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "5px 9px",
                            borderRadius: "5px",
                            fontSize: "11px",
                            fontWeight: "700",
                            background:
                              user.role === "admin"
                                ? "rgba(233, 201, 74, 0.12)"
                                : "rgba(91, 156, 245, 0.12)",
                            color:
                              user.role === "admin"
                                ? "#e9c94a"
                                : "#5b9cf5",
                          }}
                        >
                          {getRoleName(user.role)}
                        </span>
                      </td>

                      <td>
                        {user.id === userId ? (
                          <span
                            style={{
                              color: "#9297a3",
                              fontSize: "12px",
                            }}
                          >
                            Conta atual
                          </span>
                        ) : (
                          <select
                            value={user.role}
                            disabled={
                              updatingUser !== null ||
                              pendingChange !== null
                            }
                            onChange={(event) =>
                              handleRoleChange(
                                user,
                                event.target.value
                              )
                            }
                            aria-label={`Alterar perfil de ${user.email}`}
                            style={{
                              padding: "8px 10px",
                              background: "#20242d",
                              color: "#f1f2f4",
                              border: "1px solid #343945",
                              borderRadius: "6px",
                              cursor: "pointer",
                            }}
                          >
                            <option value="analyst">Analista</option>
                            <option value="admin">Administrador</option>
                          </select>
                        )}

                        {updatingUser === user.id && (
                          <span
                            style={{
                              marginLeft: "8px",
                              color: "#9297a3",
                              fontSize: "11px",
                            }}
                          >
                            Salvando...
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ padding: "24px" }}>
                      Nenhum usuário encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="dashboard-footer">
        OpsMonitor · Gerenciamento de usuários e permissões
      </footer>

      {pendingChange && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              cancelRoleChange();
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(4px)",
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
            style={{
              width: "100%",
              maxWidth: "460px",
              background: "#171a21",
              border: "1px solid #343945",
              borderRadius: "12px",
              padding: "26px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
                background: "rgba(233, 201, 74, 0.12)",
                color: "#e9c94a",
                fontSize: "21px",
                marginBottom: "18px",
              }}
            >
              ♙
            </div>

            <span
              style={{
                color: "#e9c94a",
                fontSize: "10px",
                fontWeight: "700",
                letterSpacing: "1.2px",
              }}
            >
              CONTROLE DE ACESSO
            </span>

            <h2
              id="role-modal-title"
              style={{
                color: "#f1f2f4",
                fontSize: "20px",
                margin: "8px 0",
              }}
            >
              Confirmar alteração de perfil
            </h2>

            <p
              style={{
                color: "#9297a3",
                fontSize: "13px",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              Você está prestes a modificar as permissões
              de acesso desta conta.
            </p>

            <div
              style={{
                padding: "15px",
                background: "#20242d",
                border: "1px solid #292e38",
                borderRadius: "8px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  display: "block",
                  color: "#9297a3",
                  fontSize: "10px",
                  fontWeight: "700",
                  marginBottom: "6px",
                }}
              >
                USUÁRIO
              </span>

              <strong
                style={{
                  color: "#f1f2f4",
                  fontSize: "13px",
                  overflowWrap: "anywhere",
                }}
              >
                {pendingChange.user.email}
              </strong>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginTop: "18px",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "block",
                      color: "#9297a3",
                      fontSize: "10px",
                      marginBottom: "5px",
                    }}
                  >
                    PERFIL ATUAL
                  </span>

                  <strong
                    style={{
                      color: "#9297a3",
                      fontSize: "12px",
                    }}
                  >
                    {getRoleName(pendingChange.user.role)}
                  </strong>
                </div>

                <span style={{ color: "#e9c94a" }}>→</span>

                <div>
                  <span
                    style={{
                      display: "block",
                      color: "#9297a3",
                      fontSize: "10px",
                      marginBottom: "5px",
                    }}
                  >
                    NOVO PERFIL
                  </span>

                  <strong
                    style={{
                      color:
                        pendingChange.newRole === "admin"
                          ? "#e9c94a"
                          : "#5b9cf5",
                      fontSize: "12px",
                    }}
                  >
                    {getRoleName(pendingChange.newRole)}
                  </strong>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
                padding: "12px",
                background: "rgba(240, 163, 74, 0.08)",
                border: "1px solid rgba(240, 163, 74, 0.25)",
                borderRadius: "7px",
                marginBottom: "22px",
              }}
            >
              <span style={{ color: "#f0a34a", fontSize: "15px" }}>
                !
              </span>

              <p
                style={{
                  color: "#c5a77f",
                  fontSize: "11px",
                  lineHeight: "1.5",
                  margin: 0,
                }}
              >
                Essa alteração modifica as permissões da conta
                e pode liberar ou restringir funcionalidades
                administrativas do OpsMonitor.
              </p>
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
                type="button"
                className="secondary-button"
                onClick={cancelRoleChange}
                disabled={updatingUser !== null}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={confirmRoleChange}
                disabled={updatingUser !== null}
              >
                {updatingUser !== null
                  ? "Salvando..."
                  : "Confirmar alteração"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default UserManagement;
