
import initialIncidents from "./initialIncidents.js";

const STORAGE_KEY = "opsmonitor_incidents";

function getUserStorageKey(userId) {
  return `${STORAGE_KEY}_${userId}`;
}

export function loadIncidents(userId) {
  if (!userId) return [];

  try {
    const userKey = getUserStorageKey(userId);
    const savedData = localStorage.getItem(userKey);

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      if (Array.isArray(parsedData)) {
        return parsedData;
      }
    }

    // Migra os dados antigos para a primeira conta autenticada.
    const legacyData = localStorage.getItem(STORAGE_KEY);

    if (legacyData) {
      const parsedLegacyData = JSON.parse(legacyData);

      if (Array.isArray(parsedLegacyData)) {
        localStorage.setItem(userKey, JSON.stringify(parsedLegacyData));
        localStorage.removeItem(STORAGE_KEY);

        return parsedLegacyData;
      }
    }
  } catch (error) {
    console.error("Erro ao carregar incidentes:", error);
  }

  return initialIncidents;
}

export function saveIncidents(incidents, userId) {
  if (!userId) return false;

  try {
    localStorage.setItem(
      getUserStorageKey(userId),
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
