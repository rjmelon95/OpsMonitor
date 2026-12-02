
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
    console.error("Erro ao salvar incidentes:", error);
    throw error;
  }

  return true;
}

export async function deleteIncidentFromDatabase(incidentCode, userId) {
  if (!userId) {
    throw new Error("Usuário não identificado.");
  }

  if (!incidentCode) {
    throw new Error("Código do incidente não informado.");
  }

  const { error } = await supabase.rpc("delete_incident_with_audit", {
    p_incident_code: incidentCode,
  });

  if (error) {
    console.error("Erro ao excluir e auditar incidente:", error);
    throw error;
  }

  return true;
}

export async function registerIncidentAudit({
  incidentCode,
  incidentTitle,
  action,
  details,
}) {
  if (!incidentCode) {
    throw new Error("Código do incidente não informado.");
  }

  const { error } = await supabase.rpc("register_incident_audit", {
    p_incident_code: incidentCode,
    p_incident_title: incidentTitle || "Não informado",
    p_action: action,
    p_details: details || {},
  });

  if (error) {
    console.error("Erro ao registrar auditoria:", error);
    throw error;
  }

  return true;
}

export async function loadAuditLogsFromDatabase(userId, userRole) {
  if (!userId) {
    throw new Error("Usuário não identificado.");
  }

  let query = supabase
    .from("incident_audit_logs")
    .select(
      "id, user_id, incident_code, incident_title, actor_email, action, details, deleted_at"
    )
    .order("deleted_at", { ascending: false });

  if (userRole !== "admin") {
    query = query.eq("user_id", userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Erro ao carregar registros de auditoria:", error);
    throw error;
  }

  return data || [];
}

export function generateIncidentId(incidents) {
  const highestId = incidents.reduce((highest, incident) => {
    const number = Number(incident.id.replace("INC-", ""));

    return Number.isFinite(number)
      ? Math.max(number, highest)
      : highest;
  }, 0);

  return `INC-${String(highestId + 1).padStart(4, "0")}`;
}
