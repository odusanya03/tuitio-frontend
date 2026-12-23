import { DashboardSkeleton } from "@/components/Skeleton";

// Streamed while the dashboard's server data loads (#50).
export default function Loading() {
  return <DashboardSkeleton />;
}
