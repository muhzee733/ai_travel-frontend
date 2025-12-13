import { useSession } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@/lib/api";

export function useChangePassword() {
  const { data: session } = useSession();
  const token = session?.accessToken;

  return useMutation({
    mutationFn: (payload) =>
      apiPost("/api/me/change-password/", token, payload),
  });
}
