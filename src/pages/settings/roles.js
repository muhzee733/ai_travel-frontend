import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  useCreateRole,
  useDeleteRole,
  usePermissions,
  useRoles,
  useUpdateRole,
  useUpdateRolePermissions,
} from "@/hooks/useRbac";

function LoadingIcon() {
  return (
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
  );
}

export default function RolesPage() {
  const { data: roles, isLoading, isError, error } = useRoles();
  const { data: perms } = usePermissions();

  const createRole = useCreateRole();
  const updateRole = useUpdateRole();
  const deleteRole = useDeleteRole();
  const updateRolePermissions = useUpdateRolePermissions();

  const [form, setForm] = useState({ name: "", slug: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [selectedPerms, setSelectedPerms] = useState([]);
  const [message, setMessage] = useState("");

  const availablePerms = useMemo(
    () => perms || [],
    [perms]
  );

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    const slugValue = (form.slug || "").trim();
    const nameValue = (form.name || "").trim();
    if (!slugValue || !nameValue) {
      setMessage("Name and slug are required.");
      return;
    }
    try {
      const created = await createRole.mutateAsync({
        ...form,
        name: nameValue,
        slug: slugValue,
      });
      const newId = created?.id || created?.data?.id;

      if (selectedPerms.length > 0) {
        if (newId) {
          await updateRolePermissions.mutateAsync({
            id: newId,
            permissions: selectedPerms,
          });
        } else {
          setMessage(
            "Role created but no ID returned to save permissions. Please edit the role to add permissions."
          );
        }
      }
      setForm({ name: "", slug: "", description: "" });
      setSelectedPerms([]);
    } catch (err) {
      setMessage(err?.message || "Failed to create role");
    }
  };

  const startEdit = (role) => {
    setEditingId(role.id || role.slug);
    setForm({
      name: role.name || "",
      slug: role.slug || "",
      description: role.description || "",
    });
    setSelectedPerms(role.permissions || []);
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    setMessage("");
    await updateRole
      .mutateAsync({ id: editingId, data: form })
      .catch((err) => setMessage(err.message || "Failed to update role"));
    await updateRolePermissions
      .mutateAsync({ id: editingId, permissions: selectedPerms })
      .catch((err) =>
        setMessage(err.message || "Failed to update role permissions")
      );
    setEditingId(null);
    setForm({ name: "", slug: "", description: "" });
    setSelectedPerms([]);
  };

  const handleDelete = async (id) => {
    const confirmed = typeof window !== "undefined" ? window.confirm("Are you sure you want to delete this role?") : true;
    if (!confirmed) return;
    setMessage("");
    await deleteRole.mutateAsync(id).catch((err) => {
      setMessage(err.message || "Failed to delete role");
    });
    if (editingId === id) {
      setEditingId(null);
      setForm({ name: "", slug: "", description: "" });
      setSelectedPerms([]);
    }
  };

  const togglePerm = (code) => {
    setSelectedPerms((prev) =>
      prev.includes(code) ? prev.filter((p) => p !== code) : [...prev, code]
    );
  };

  return (
    <DashboardLayout pageTitle="Roles">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            Settings
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">Roles</h1>
          <p className="text-sm text-gray-600">
            Manage role definitions and permissions.
          </p>
        </div>

        {message && (
          <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-900 ring-1 ring-yellow-200">
            {message}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingId ? "Edit role" : "Create role"}
              </h2>
            </div>
            <form onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdate(); } : handleCreate} className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                  placeholder="Admin"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Slug</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                  placeholder="Optional description"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Permissions
                  </label>
                  {editingId && (
                    <span className="text-xs text-gray-500">
                      {selectedPerms.length} selected
                    </span>
                  )}
                </div>
                <div className="mt-2 grid max-h-64 gap-2 overflow-auto rounded-lg border border-gray-200 p-3 text-sm">
                  {availablePerms.map((perm) => {
                    const code = perm.code || perm;
                    return (
                      <label
                        key={code}
                        className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-gray-50"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPerms.includes(code)}
                          onChange={() => togglePerm(code)}
                        />
                        <div>
                          <p className="font-medium text-gray-900">{code}</p>
                          {perm.description && (
                            <p className="text-xs text-gray-600">
                              {perm.description}
                            </p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                  {availablePerms.length === 0 && (
                    <p className="text-xs text-gray-500">
                      No permissions available.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={
                    createRole.isLoading ||
                    updateRole.isLoading ||
                    updateRolePermissions.isLoading
                  }
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {(createRole.isLoading ||
                    updateRole.isLoading ||
                    updateRolePermissions.isLoading) && <LoadingIcon />}
                  {editingId ? "Save changes" : "Create role"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm({ name: "", slug: "", description: "" });
                      setSelectedPerms([]);
                    }}
                    className="cursor-pointer text-sm font-semibold text-gray-600"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Roles ({roles?.length || 0})
              </h2>
            </div>
            <div className="mt-4 divide-y divide-gray-100">
              {(roles || []).map((role) => {
                const id = role.id || role.slug;
                return (
                  <div key={id} className="py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-base font-semibold text-gray-900">
                          {role.name || role.slug}
                        </p>
                        <p className="text-sm text-gray-500">
                          {role.description || role.slug}
                        </p>
                        <p className="mt-1 text-xs text-gray-600">
                          {(role.permissions || []).length} permissions
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(role)}
                          className="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-50"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(id)}
                          className="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 transition hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {(roles || []).length === 0 && (
                <p className="py-4 text-sm text-gray-500">No roles yet.</p>
              )}
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <p className="text-sm text-gray-600">Loading roles...</p>
          </div>
        )}

        {isError && (
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-red-200 text-sm text-red-700">
            Failed to load roles: {error?.message || "Unknown error"}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
