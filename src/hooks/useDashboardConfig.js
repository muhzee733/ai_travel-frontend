import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";

export const DASHBOARD_CONFIG_QUERY_KEY = ["dashboard-config"];

export function getAccessToken(session) {
  return (
    session?.accessToken ||
    session?.user?.accessToken ||
    session?.user?.token ||
    session?.token
  );
}

export function hasAnyPermission(userPerms = [], requiredPerm) {
  if (!requiredPerm) return true;
  if (Array.isArray(requiredPerm)) {
    return requiredPerm.some((perm) => userPerms?.includes(perm));
  }
  return userPerms?.includes(requiredPerm);
}

export function useDashboardConfig() {
  const { data: session } = useSession();
  const token = getAccessToken(session);

  return useQuery({
    queryKey: DASHBOARD_CONFIG_QUERY_KEY,
    queryFn: () => apiGet("/api/dashboard/config/", token),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
  });
}
