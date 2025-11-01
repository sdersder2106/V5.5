import KPICards from "@/components/dashboard/KPICards";
import VulnerabilitiesBySeverityChart from "@/components/charts/VulnerabilitiesBySeverityChart";
import FailedCompliancesCard from "@/components/charts/FailedCompliancesCard";
import VulnerabilityBreakdownChart from "@/components/charts/VulnerabilityBreakdownChart";

// Mock data
const mockStats = {
  totalPentests: 3,
  pentestsInProgress: 3,
  totalTargets: 12,
  activeTargets: 3,
  totalVulnerabilities: 18,
  openVulnerabilities: 3,
  critical: 6,
  high: 8,
  medium: 3,
  low: 1,
};

// Données pour le Pie chart (5 niveaux avec couleurs)
const mockRadarData = [
  { severity: "Critical", value: 18, color: "#ef4444" },
  { severity: "High", value: 25, color: "#f59e0b" },
  { severity: "Medium", value: 22, color: "#eab308" },
  { severity: "Low", value: 28, color: "#3b82f6" },
  { severity: "Info", value: 15, color: "#6b7280" },
];

const mockBreakdownData = [
  { date: "Week 1", critical: 12, high: 19, medium: 8, low: 5 },
  { date: "Week 2", critical: 15, high: 22, medium: 12, low: 8 },
  { date: "Week 3", critical: 10, high: 18, medium: 15, low: 10 },
  { date: "Week 4", critical: 8, high: 15, medium: 18, low: 12 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, Current User&apos;s Company</p>
      </div>

      {/* KPI Cards */}
      <KPICards stats={mockStats} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FailedCompliancesCard />
        <VulnerabilitiesBySeverityChart data={mockRadarData} />
        <VulnerabilityBreakdownChart data={mockBreakdownData} />
      </div>

      {/* Recent Pentests Table */}
      <div className="bg-white p-6 rounded-xl border">
        <h3 className="text-lg font-semibold mb-4">Recent Pentests</h3>
        <div className="text-gray-500 text-center py-8">
          Recent pentests will appear here
        </div>
      </div>
    </div>
  );
}
