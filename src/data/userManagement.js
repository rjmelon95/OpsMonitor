
import { supabase } from "../lib/supabase.js";

export async function loadUsers() {
  const { data, error } = await supabase.rpc("admin_list_users");

  if (error) {
    console.error("Erro ao carregar usuários:", error);
    throw error;
  }

  return data || [];
}

export async function updateUserRole(userId, role) {
  const { error } = await supabase.rpc("admin_update_user_role", {
    p_user_id: userId,
    p_role: role,
  });

  if (error) {
    console.error("Erro ao atualizar perfil:", error);
    throw error;
  }
}
