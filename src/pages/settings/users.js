import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useRoles, useUpdateUserRoles, useUsers } from "@/hooks/useRbac";

export default function UsersRolesPage() {
  const [search, setSearch] = useState("");
  const { data: users, isLoading, isError, error } = useUsers(search);
  const { data: roles } = useRoles();
  const updateUserRoles = useUpdateUserRoles();
  const [selected, setSelected] = useState({});
  const [message, setMessage] = useState("");

  const roleOptions = useMemo(() => roles || [], [roles]);

  const toggleRole = (userId, slug) => {
    setSelected((prev) => {
      const current = prev[userId] || [];
      return {
        ...prev,
        [userId]: current.includes(slug)
          ? current.filter((r) => r !== slug)
          : [...current, slug],
      };
    });
  };

  const handleSave = async (userId) => {
    setMessage("");
    const rolesForUser = selected[userId];
    if (!rolesForUser) return;
    await updateUserRoles
      .mutateAsync({ id: userId, roles: rolesForUser })
      .catch((err) => setMessage(err.message || "Failed to update user roles"));
  };

  const resolvedSelection = useMemo(() => {
    const map = {};
    (users || []).forEach((user) => {
      map[user.id] = selected[user.id] ?? user.roles ?? [];
    });
    return map;
  }, [users, selected]);

  return (
    <DashboardLayout pageTitle="Users & Roles">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            Settings
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">
            User Role Assignment
          </h1>
          <p className="text-sm text-gray-600">
            Search users and manage their roles.
          </p>
        </div>

        {message && (
          <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-900 ring-1 ring-yellow-200">
            {message}
          </div>
        )}

        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name or email"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none sm:max-w-sm"
            />
            <p className="text-xs text-gray-500">
              {users?.length || 0} users found
            </p>
          </div>

          {isLoading && (
            <p className="mt-4 text-sm text-gray-600">Loading users...</p>
          )}

          {isError && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
              Failed to load users: {error?.message || "Unknown error"}
            </p>
          )}

          {!isLoading && !isError && (
            <div className="mt-4 divide-y divide-gray-100">
              {(users || []).map((user) => {
                const userRoles = resolvedSelection[user.id] || [];
                return (
                  <div key={user.id} className="py-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-gray-900">
                          {user.username || user.email}
                        </p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          const confirmed =
                            typeof window === "undefined"
                              ? true
                              : window.confirm(
                                  "Are you sure you want to save these roles for this user?"
                                );
                          if (confirmed) handleSave(user.id);
                        }}
                        disabled={
                          updateUserRoles.isLoading ||
                          !resolvedSelection[user.id] ||
                          resolvedSelection[user.id].length === 0
                        }
                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {updateUserRoles.isLoading && (
                          <svg
                            className="h-4 w-4 animate-spin text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                          </svg>
                        )}
                        Save roles
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {roleOptions.map((role) => (
                        <button
                          key={role.slug || role.id}
                          onClick={() => toggleRole(user.id, role.slug)}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                            userRoles.includes(role.slug)
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 text-gray-700"
                          }`}
                        >
                          {role.name || role.slug}
                        </button>
                      ))}
                      {roleOptions.length === 0 && (
                        <span className="text-xs text-gray-500">
                          No roles available.
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
              {(users || []).length === 0 && (
                <p className="py-4 text-sm text-gray-500">No users found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
