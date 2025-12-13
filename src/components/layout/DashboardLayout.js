import { useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useDashboardConfig } from "@/hooks/useDashboardConfig";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const { status, data: session } = useSession();
  const { data: config, isLoading, isError, error } = useDashboardConfig();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  const loading = status === "loading" || (status === "authenticated" && isLoading);
  const userName = config?.user?.username || session?.user?.email || "User";
  const menuTree = useMemo(() => config?.menu_tree || [], [config]);
  const menu = useMemo(() => config?.menu || [], [config]);
  const permissions = config?.permissions || [];

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Topbar userName={userName} />

      <div className="relative flex min-h-screen pt-16">
        <Sidebar
          menu_tree={menuTree}
          menu={menu}
          permissions={permissions}
        />

        <main className="flex-1 px-4 pb-10 pt-6 md:px-8">
          {loading && (
            <div className="mx-auto max-w-6xl space-y-4">
              <div className="h-10 w-56 rounded-lg bg-gray-200" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="h-28 rounded-xl bg-white shadow-sm ring-1 ring-gray-200"
                  />
                ))}
              </div>
            </div>
          )}

          {!loading && isError && (
            <div className="mx-auto max-w-6xl rounded-xl bg-white p-6 text-sm text-red-600 ring-1 ring-red-200">
              Failed to load dashboard configuration: {error?.message || "Unknown error"}
            </div>
          )}

          {!loading && !isError && (
            <div className="mx-auto max-w-6xl space-y-6">{children}</div>
          )}
        </main>
      </div>
    </div>
  );
}
