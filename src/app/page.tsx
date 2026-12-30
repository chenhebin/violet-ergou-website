import { PortfolioApp } from "@/components/PortfolioApp";
import { getRuntimeProfile } from "@/lib/runtime-profile";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const runtimeProfile = getRuntimeProfile();
  return <PortfolioApp initialProfile={runtimeProfile} />;
}
