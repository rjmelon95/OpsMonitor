
import { useState } from "react";

function IncidentForm({ onSave, onCancel, initialData = null, isEditing = false }) {
  const [formData, setFormData] = useState(() => ({
    title: initialData?.title || "",
    description: initialData?.description || "",
    system: initialData?.system || "",
    systemType: initialData?.systemType || "",
    environment: initialData?.environment || "",
    category: initialData?.category || "",
    priority: initialData?.priority || "",
    responsible: initialData?.responsible || "",
  }));

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const requiredFields = [
      "title",
      "description",
      "system",
      "systemType",
      "environment",
      "category",
      "priority",
    ];

    const hasEmptyField = requiredFields.some(
      (field) => !formData[field].trim()
    );

    if (hasEmptyField) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }

    onSave(formData);
  }

  return (
    <section className="form-page">
      <div className="form-page-header">
        <div>
          <span className="section-tag">GESTÃO DE INCIDENTES</span>
          <h2>{isEditing ? "Editar incidente" : "Novo incidente"}</h2>
          <p>
            {isEditing
              ? "Atualize as informações da ocorrência."
              : "Registre uma nova ocorrência no ambiente monitorado."}
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
        >
          Voltar
        </button>
      </div>

      <form className="incident-form" onSubmit={handleSubmit}>
        <div className="form-section-title">
          <h3>Informações do incidente</h3>
          <span>Campos com * são obrigatórios</span>
        </div>

        <div className="form-group">
          <label htmlFor="title">Título *</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Ex.: Falha na autenticação"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Descrição *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descreva o problema identificado..."
            rows="4"
            maxLength={1000}
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="system">Sistema afetado *</label>
            <select
              id="system"
              name="system"
              value={formData.system}
              onChange={handleChange}
            >
              <option value="">Selecione um sistema</option>
              <option value="API de autenticação">API de autenticação</option>
              <option value="Plataforma de pagamentos">Plataforma de pagamentos</option>
              <option value="Serviço de notificações">Serviço de notificações</option>
              <option value="Banco de dados operacional">Banco de dados operacional</option>
              <option value="Plataforma de integração">Plataforma de integração</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="systemType">Tipo de sistema *</label>
            <select
              id="systemType"
              name="systemType"
              value={formData.systemType}
              onChange={handleChange}
            >
              <option value="">Selecione o tipo</option>
              <option value="API">API</option>
              <option value="Plataforma">Plataforma</option>
              <option value="Serviço">Serviço</option>
              <option value="Banco de dados">Banco de dados</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="environment">Ambiente *</label>
            <select
              id="environment"
              name="environment"
              value={formData.environment}
              onChange={handleChange}
            >
              <option value="">Selecione o ambiente</option>
              <option value="Produção">Produção</option>
              <option value="Homologação">Homologação</option>
              <option value="Desenvolvimento">Desenvolvimento</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Categoria *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Selecione a categoria</option>
              <option value="Indisponibilidade">Indisponibilidade</option>
              <option value="Degradação de desempenho">Degradação de desempenho</option>
              <option value="Erro funcional">Erro funcional</option>
              <option value="Falha de integração">Falha de integração</option>
              <option value="Erro de configuração">Erro de configuração</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Prioridade *</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="">Defina a prioridade</option>
              <option value="Crítica">Crítica</option>
              <option value="Alta">Alta</option>
              <option value="Média">Média</option>
              <option value="Baixa">Baixa</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="responsible">Responsável</label>
            <input
              id="responsible"
              name="responsible"
              value={formData.responsible}
              onChange={handleChange}
              placeholder="Nome ou equipe responsável"
              maxLength={100}
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button type="submit" className="primary-button">
            {isEditing ? "Salvar alterações" : "Registrar incidente"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default IncidentForm;
