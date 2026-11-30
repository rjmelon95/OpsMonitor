
import { useState } from "react";

function StatusUpdate({ currentStatus, onUpdate, onCancel }) {
  const [observation, setObservation] = useState("");
  const [error, setError] = useState("");

  const statusOptions = {
    Aberto: ["Em análise"],
    "Em análise": ["Em atendimento"],
    "Em atendimento": ["Resolvido"],
    Resolvido: ["Aberto"],
  };

  const [targetStatus, setTargetStatus] = useState(
    statusOptions[currentStatus]?.[0] || ""
  );

  const isResolution = targetStatus === "Resolvido";
  const isReopening = currentStatus === "Resolvido" && targetStatus === "Aberto";

  function handleSubmit(event) {
    event.preventDefault();

    if (!targetStatus) {
      setError("Selecione o próximo status.");
      return;
    }

    if ((isResolution || isReopening) && !observation.trim()) {
      setError(
        isResolution
          ? "Descreva a solução aplicada antes de resolver o incidente."
          : "Informe a justificativa para reabrir o incidente."
      );
      return;
    }

    onUpdate(targetStatus, observation.trim());
  }

  return (
    <form className="incident-form" onSubmit={handleSubmit}>
      <div className="form-section-title">
        <h3>Atualização de status</h3>
        <span>Status atual: {currentStatus}</span>
      </div>

      <div className="form-group">
        <label htmlFor="targetStatus">Novo status *</label>

        <select
          id="targetStatus"
          value={targetStatus}
          onChange={(event) => {
            setTargetStatus(event.target.value);
            setObservation("");
            setError("");
          }}
        >
          <option value="">Selecione o próximo status</option>

          {(statusOptions[currentStatus] || []).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="statusObservation">
          {isResolution
            ? "Solução aplicada *"
            : isReopening
              ? "Justificativa da reabertura *"
              : "Observação"}
        </label>

        <textarea
          id="statusObservation"
          value={observation}
          onChange={(event) => {
            setObservation(event.target.value);
            setError("");
          }}
          placeholder={
            isResolution
              ? "Descreva como o incidente foi resolvido..."
              : isReopening
                ? "Explique por que o incidente precisa ser reaberto..."
                : "Adicione uma observação sobre a mudança..."
          }
          rows="3"
          maxLength={1000}
        />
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
          Confirmar alteração
        </button>
      </div>
    </form>
  );
}

export default StatusUpdate;
