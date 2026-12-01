
function ExportLocalData({ userId }) {
  function handleExport() {
    if (!userId) {
      alert("Não foi possível identificar a conta.");
      return;
    }

    try {
      const storageKey = `opsmonitor_incidents_${userId}`;
      const savedData = localStorage.getItem(storageKey);

      if (!savedData) {
        alert("Nenhum dado local foi encontrado.");
        return;
      }

      const incidents = JSON.parse(savedData);

      if (!Array.isArray(incidents) || incidents.length === 0) {
        alert("Não existem incidentes para exportar.");
        return;
      }

      const file = new Blob(
        [JSON.stringify(incidents, null, 2)],
        { type: "application/json;charset=utf-8" }
      );

      const url = URL.createObjectURL(file);
      const link = document.createElement("a");

      link.href = url;
      link.download = "opsmonitor-backup-incidentes.json";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      alert(`${incidents.length} incidentes exportados com sucesso.`);
    } catch (error) {
      console.error("Erro ao exportar incidentes:", error);
      alert("Não foi possível exportar os incidentes.");
    }
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: 9999,
        padding: "12px 18px",
        background: "#e9c94a",
        color: "#0c0e12",
        border: "none",
        borderRadius: "8px",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      Exportar backup local
    </button>
  );
}

export default ExportLocalData;
