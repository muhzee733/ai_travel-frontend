import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";

export function useCustomers({ page = 1, pageSize = 10, search = "" } = {}) {
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useQuery({
    queryKey: ["customers", page, pageSize, search],
    queryFn: () =>
      apiGet(
        `/api/customers/?page=${page}&page_size=${pageSize}${search ? `&search=${encodeURIComponent(search)}` : ""}`,
        token
      ),
    enabled: Boolean(token),
    keepPreviousData: true,
  });
}
