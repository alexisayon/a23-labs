import { getCurrentProfile } from "@/features/auth/actions/auth";
import { getDashboardStats } from "@/features/dashboard/actions/stats";
import {
  DashboardCharts,
  DashboardStatsCards,
} from "@/features/dashboard/components/dashboard-charts";

export default async function DashboardPage() {
  const [profile, stats] = await Promise.all([
    getCurrentProfile(),
    getDashboardStats(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido{profile?.full_name ? `, ${profile.full_name}` : ""}.
        </p>
      </div>

      <DashboardStatsCards stats={stats} />
      <DashboardCharts stats={stats} />
    </div>
  );
}
