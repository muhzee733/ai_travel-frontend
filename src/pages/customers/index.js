import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useCustomers } from "@/hooks/useCustomers";
import { useDashboardConfig } from "@/hooks/useDashboardConfig";

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const { data: config } = useDashboardConfig();
  const perms = config?.permissions || [];
  const isAllowed = true; // permissions currently disabled globally
  const customers = useCustomers({ page, pageSize, search });

  const total = customers.data?.count || 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);

  return (
    <DashboardLayout pageTitle="Customers">
      <div className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Directory</p>
            <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
          </div>
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or email"
            className="w-full max-w-xs rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
          />
        </div>

        {!isAllowed && (
          <div className="rounded-xl bg-white p-6 text-sm text-rose-600 ring-1 ring-rose-200">
            You do not have access to view customers.
          </div>
        )}

        {isAllowed && (
        <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600">
                  Email
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.isLoading && (
                <tr>
                  <td colSpan={2} className="px-4 py-6 text-center text-sm text-gray-500">
                    Loading...
                  </td>
                </tr>
              )}
              {!customers.isLoading &&
                (customers.data?.results || []).map((customer) => (
                  <tr key={customer.id}>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {customer.first_name} {customer.last_name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{customer.email}</td>
                  </tr>
                ))}
              {!customers.isLoading && (customers.data?.results || []).length === 0 && (
                <tr>
                  <td colSpan={2} className="px-4 py-6 text-center text-sm text-gray-500">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 text-sm text-gray-700">
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                className="rounded-md border border-gray-200 px-2 py-1 text-sm disabled:opacity-50"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>
              <button
                className="rounded-md border border-gray-200 px-2 py-1 text-sm disabled:opacity-50"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
    </DashboardLayout>
  );
}
