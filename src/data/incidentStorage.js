import initialIncidents from "./initialIncidents.js";

const STORAGE_KEY = "opsmonitor_incidents";

export function loadIncidents() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      if (Array.isArray(parsedData)) {
        return parsedData;
      }
    }
  } catch (error) {
    console.error("Erro ao carregar incidentes:", error);
  }

  return initialIncidents;
}

export function saveIncidents(incidents) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(incidents)
    );

    return true;
  } catch (error) {
    console.error("Erro ao salvar incidentes:", error);
    return false;
  }
}

export function generateIncidentId(incidents) {
  const highestId = incidents.reduce((highest, incident) => {
    const number = Number(incident.id.replace("INC-", ""));

    return Number.isFinite(number)
      ? Math.max(highest, number)
      : highest;
  }, 0);

  return `INC-${String(highestId + 1).padStart(4, "0")}`;
}
