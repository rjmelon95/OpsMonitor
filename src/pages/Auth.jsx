
import { useState } from "react";
import { supabase } from "../lib/supabase.js";
import "./Auth.css";

function Auth() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Cadastro realizado com sucesso!");
        } else {
          setMessage(
            "Cadastro realizado! Verifique seu e-mail para confirmar sua conta antes de entrar."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
      }
    } catch (err) {
      setError(err.message || "Não foi possível realizar a operação.");
    } finally {
      setLoading(false);
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setMessage("");
    setError("");
  }

  return (
    <main className="auth-container">
      <section className="auth-layout">
        <div className="auth-presentation">
          <div className="auth-brand">
            <div className="auth-brand-icon">O</div>
            <div>
              <h1>OpsMonitor</h1>
              <span>IT OPERATIONS</span>
            </div>
          </div>

          <div className="auth-presentation-content">
            <span className="auth-eyebrow">
              CENTRAL DE OPERAÇÕES
            </span>

            <h2>
              Controle operacional.
              <br />
              <span>Visão completa.</span>
            </h2>

            <p>
              Centralize incidentes, acompanhe indicadores e tenha
              uma visão organizada da operação em um só ambiente.
            </p>

            <div className="auth-preview">
              <div className="auth-preview-header">
                <div>
                  <span className="auth-preview-label">
                    OPSMONITOR / OVERVIEW
                  </span>
                  <h3>Painel operacional</h3>
                </div>

                <span className="auth-preview-status">
                  <span></span>
                  DEMONSTRAÇÃO
                </span>
              </div>

              <div className="auth-preview-metrics">
                <div>
                  <span>INCIDENTES</span>
                  <strong>04</strong>
                  <small>Registrados</small>
                </div>

                <div>
                  <span>EM ABERTO</span>
                  <strong>03</strong>
                  <small>Acompanhamento</small>
                </div>

                <div>
                  <span>RESOLVIDOS</span>
                  <strong>01</strong>
                  <small>Concluídos</small>
                </div>
              </div>

              <div className="auth-preview-activity">
                <div className="auth-activity-line">
                  <span className="activity-dot critical"></span>
                  <div>
                    <strong>API de autenticação</strong>
                    <small>Incidente crítico</small>
                  </div>
                  <span className="activity-tag">CRÍTICO</span>
                </div>

                <div className="auth-activity-line">
                  <span className="activity-dot warning"></span>
                  <div>
                    <strong>Plataforma de pagamentos</strong>
                    <small>Em acompanhamento</small>
                  </div>
                  <span className="activity-tag warning-tag">ALTA</span>
                </div>

                <div className="auth-activity-line">
                  <span className="activity-dot success"></span>
                  <div>
                    <strong>Serviço de notificações</strong>
                    <small>Operação normalizada</small>
                  </div>
                  <span className="activity-tag success-tag">OK</span>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-presentation-footer">
            <span>PLATAFORMA DEMONSTRATIVA</span>
            <span>OPS / MONITORING / INCIDENTS</span>
          </div>
        </div>

        <div className="auth-access-area">
          <section className="auth-card">
            <div className="auth-mobile-brand">
              <div className="auth-brand-icon">O</div>
              <div>
                <h1>OpsMonitor</h1>
                <span>IT OPERATIONS</span>
              </div>
            </div>

            <div className="auth-heading">
              <span className="auth-eyebrow">
                IT OPERATIONS / ACESSO AO PORTAL
              </span>

              <h2>
                {mode === "login" ? "Bem-vindo de volta." : "Crie sua conta."}
              </h2>

              <p>
                {mode === "login"
                  ? "Entre com suas credenciais para acessar o ambiente operacional."
                  : "Preencha seus dados para começar a utilizar o OpsMonitor."}
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "register" && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Nome completo</label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Como podemos chamar você?"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">E-mail</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Senha</label>
                <input
                  id="auth-password"
                  type="password"
                  placeholder="Mínimo de 6 caracteres"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={6}
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                />
              </div>

              {error && (
                <div className="auth-message auth-error">
                  {error}
                </div>
              )}

              {message && (
                <div className="auth-message auth-success">
                  {message}
                </div>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Aguarde..."
                  : mode === "login"
                    ? "Entrar no portal"
                    : "Criar minha conta"}
                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="auth-switch">
              {mode === "login" ? (
                <>
                  Ainda não possui acesso?
                  <button
                    type="button"
                    onClick={() => changeMode("register")}
                  >
                    Criar cadastro
                  </button>
                </>
              ) : (
                <>
                  Já possui uma conta?
                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                  >
                    Fazer login
                  </button>
                </>
              )}
            </div>

            <footer className="auth-footer">
              <span>OPSMONITOR</span>
              <span>Plataforma demonstrativa de operações de TI</span>
            </footer>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Auth;
