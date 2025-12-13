import { useSession } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiSend } from "@/lib/api";
import { getAccessToken } from "./useDashboardConfig";

export const RBAC_PERMISSIONS_KEY = ["rbac-permissions"];
export const RBAC_ROLES_KEY = ["rbac-roles"];
export const RBAC_USERS_KEY = "rbac-users";

export function usePermissions() {
  const { data: session } = useSession();
  const token = getAccessToken(session);

  return useQuery({
    queryKey: RBAC_PERMISSIONS_KEY,
    queryFn: () => apiGet("/api/rbac/permissions/", token),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
  });
}

export function useRoles() {
  const { data: session } = useSession();
  const token = getAccessToken(session);

  return useQuery({
    queryKey: RBAC_ROLES_KEY,
    queryFn: () => apiGet("/api/rbac/roles/", token),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateRole() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      apiSend("POST", "/api/rbac/roles/", payload, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_ROLES_KEY }),
  });
}

export function useUpdateRole() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      apiSend("PUT", `/api/rbac/roles/${id}/`, data, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_ROLES_KEY }),
  });
}

export function useDeleteRole() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id) => apiSend("DELETE", `/api/rbac/roles/${id}/`, null, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_ROLES_KEY }),
  });
}

export function useUpdateRolePermissions() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, permissions }) =>
      apiSend(
        "PUT",
        `/api/rbac/roles/${id}/permissions/`,
        { permissions },
        token
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_ROLES_KEY }),
  });
}

export function useCreatePermission() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      apiSend("POST", "/api/rbac/permissions/", payload, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_PERMISSIONS_KEY }),
  });
}

export function useUpdatePermission() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      apiSend("PUT", `/api/rbac/permissions/${id}/`, data, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_PERMISSIONS_KEY }),
  });
}

export function useDeletePermission() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id) =>
      apiSend("DELETE", `/api/rbac/permissions/${id}/`, null, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: RBAC_PERMISSIONS_KEY }),
  });
}

export function useUsers(search = "") {
  const { data: session } = useSession();
  const token = getAccessToken(session);

  return useQuery({
    queryKey: [RBAC_USERS_KEY, search],
    queryFn: () => {
      const query = search ? `?search=${encodeURIComponent(search)}` : "";
      return apiGet(`/api/rbac/users/${query}`, token);
    },
    enabled: Boolean(token),
    staleTime: 2 * 60 * 1000,
  });
}

export function useUpdateUserRoles() {
  const { data: session } = useSession();
  const token = getAccessToken(session);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, roles }) =>
      apiSend("PUT", `/api/rbac/users/${id}/roles/`, { roles }, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: RBAC_USERS_KEY });
    },
  });
}
