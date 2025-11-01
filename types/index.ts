export interface DashboardStats {
  totalPentests: number;
  pentestsInProgress: number;
  totalTargets: number;
  activeTargets: number;
  totalVulnerabilities: number;
  openVulnerabilities: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}
