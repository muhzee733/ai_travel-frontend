import { useSession, signOut } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";

export const ME_QUERY_KEY = ["me"];

export function useMe() {
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: () => apiGet("/api/me/", token),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
  });
}
