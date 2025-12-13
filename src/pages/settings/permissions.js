import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  useCreatePermission,
  useDeletePermission,
  usePermissions,
  useUpdatePermission,
} from "@/hooks/useRbac";

function LoadingIcon({ size = 16 }) {
  return (
    <svg
      className={`animate-spin text-white`}
      style={{ width: size, height: size }}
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

export default function PermissionsPage() {
  const { data, isLoading, isError, error } = usePermissions();
  const createPermission = useCreatePermission();
  const updatePermission = useUpdatePermission();
  const deletePermission = useDeletePermission();

  const [form, setForm] = useState({
    code: "",
    module: "",
    action: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      if (editingId) {
        await updatePermission.mutateAsync({ id: editingId, data: form });
        setEditingId(null);
      } else {
        await createPermission.mutateAsync(form);
      }
      setForm({ code: "", module: "", action: "", description: "" });
    } catch (err) {
      setMessage(err?.message || "Failed to save permission");
    }
  };

  const startEdit = (perm) => {
    setEditingId(perm.id);
    setForm({
      code: perm.code || "",
      module: perm.module || "",
      action: perm.action || "",
      description: perm.description || "",
    });
  };

  const handleDelete = async (id) => {
    const confirmed =
      typeof window === "undefined"
        ? true
        : window.confirm("Are you sure you want to delete this permission?");
    if (!confirmed) return;
    setMessage("");
    try {
      await deletePermission.mutateAsync(id);
      if (editingId === id) {
        setEditingId(null);
        setForm({ code: "", module: "", action: "", description: "" });
      }
    } catch (err) {
      setMessage(err?.message || "Failed to delete permission");
    }
  };

  const isBusy =
    createPermission.isLoading ||
    updatePermission.isLoading ||
    deletePermission.isLoading;

  const samples = [
    { code: "reports.view", module: "reports", action: "view", description: "Allows viewing reports." },
    { code: "reports.manage", module: "reports", action: "manage", description: "Allows managing reports." },
    { code: "hotels.view", module: "hotels", action: "view", description: "View hotel inventory." },
    { code: "hotels.manage", module: "hotels", action: "manage", description: "Create/update hotels." },
    { code: "users.manage_roles", module: "users", action: "manage_roles", description: "Assign roles to users." },
  ];

  return (
    <DashboardLayout pageTitle="Permissions">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            Settings
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">Permissions</h1>
          <p className="text-sm text-gray-600">
            Catalog of available permission codes.
          </p>
        </div>

        {message && (
          <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-900 ring-1 ring-yellow-200">
            {message}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {editingId ? "Edit permission" : "Create permission"}
            </h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Code</label>
                <input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                  placeholder="reports.view"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Module
                  </label>
                  <input
                    value={form.module}
                    onChange={(e) =>
                      setForm({ ...form, module: e.target.value })
                    }
                    required
                    className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                    placeholder="reports"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Action
                  </label>
                  <input
                    value={form.action}
                    onChange={(e) =>
                      setForm({ ...form, action: e.target.value })
                    }
                    required
                    className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
                    placeholder="view"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <span className="text-xs text-gray-500">
                    Tap a sample to prefill
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {samples.map((sample) => (
                    <button
                      key={sample.code}
                      type="button"
                      onClick={() => setForm(sample)}
                      className="cursor-pointer rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                      {sample.code}
                    </button>
                  ))}
                </div>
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
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isBusy}
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isBusy && <LoadingIcon />}
                  {editingId ? "Save changes" : "Create permission"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm({
                        code: "",
                        module: "",
                        action: "",
                        description: "",
                      });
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
                Permissions ({data?.length || 0})
              </h2>
            </div>
            {isLoading && (
              <p className="mt-4 text-sm text-gray-600">Loading permissions...</p>
            )}
            {isError && (
              <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
                Failed to load permissions: {error?.message || "Unknown error"}
              </p>
            )}
            {!isLoading && !isError && (
              <div className="mt-4 max-h-[70vh] overflow-auto pr-2">
                <div className="space-y-2">
                  {(data || []).map((perm) => (
                    <div
                      key={perm.id || perm.code}
                      className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-3 text-sm text-gray-800 last:border-b-0"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">{perm.code}</p>
                        <p className="text-xs text-gray-600">
                          {perm.module} · {perm.action}
                        </p>
                        {perm.description && (
                          <p className="text-xs text-gray-600">
                            {perm.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(perm)}
                          className="cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(perm.id)}
                          className="cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 transition hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  {(data || []).length === 0 && (
                    <p className="py-4 text-sm text-gray-500">No permissions found.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
