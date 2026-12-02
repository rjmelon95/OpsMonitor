
import { supabase } from "../lib/supabase.js";
import initialIncidents from "./initialIncidents.js";

export async function loadIncidentsFromDatabase(userId) {
  if (!userId) {
    throw new Error("Usuário não identificado.");
  }

  const { data, error } = await supabase
    .from("incidents")
    .select("data")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Erro ao carregar incidentes do Supabase:", error);
    throw error;
  }

  if (!data || data.length === 0) {
    return initialIncidents;
  }

  return data.map((record) => record.data);
}

export async function saveIncidentsToDatabase(incidents, userId) {
  if (!userId) {
    throw new Error("Usuário não identificado.");
  }

  if (!Array.isArray(incidents)) {
    throw new Error("Lista de incidentes inválida.");
  }

  if (incidents.length === 0) {
    return true;
  }

  const records = incidents.map((incident) => ({
    user_id: userId,
    incident_code: incident.id,
    data: incident,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from("incidents")
    .upsert(records, {
      onConflict: "user_id,incident_code",
    });

  if (error) {
    console.error("Erro ao salvar incidentes no Supabase:", error);
    throw error;
  }

  return true;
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
