import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Overview
            </p>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {["Bookings", "Revenue", "Active deals", "Support", "Pipeline", "Ops"].map(
            (label) => (
              <div
                key={label}
                className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
              >
                <p className="text-sm text-gray-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">
                  Coming soon
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
