import DashboardLayout from "@/components/layout/DashboardLayout";

export default function AirTicketsPage() {
  return (
    <DashboardLayout pageTitle="AirTickets">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-gray-900">AirTickets</h1>
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-gray-600">Coming soon.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
