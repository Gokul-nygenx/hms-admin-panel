import { AdminPagePlaceholder } from '@/components/AdminPagePlaceholder';

export default function DashboardPage() {
  return (
    <AdminPagePlaceholder
      title="Admin Dashboard"
      description="Hospital-wide operational KPIs, revenue snapshot, and system status."
      routeSlug="dashboard"
    />
  );
}
