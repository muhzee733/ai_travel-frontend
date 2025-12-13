import DashboardLayout from "@/components/layout/DashboardLayout";

export default function MenuPage() {
  return (
    <DashboardLayout pageTitle="Menu">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-gray-900">Menu</h1>
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-gray-600">Menu management coming soon.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
