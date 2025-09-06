import { DailySummary } from "@/components/dashboard/daily-summary";
import { SensorData } from "@/components/dashboard/sensor-data";
import { LiveFeed } from "@/components/dashboard/live-feed";
import { BotStatus } from "@/components/dashboard/bot-status";
import { InfectionMap } from "@/components/dashboard/infection-map";
import { Recommendations } from "@/components/dashboard/recommendations";

export default function DashboardPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DailySummary />
        <SensorData />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <LiveFeed />
        <BotStatus />
        <InfectionMap />
      </div>
       <div className="grid gap-6">
        <Recommendations />
      </div>
    </main>
  );
}
