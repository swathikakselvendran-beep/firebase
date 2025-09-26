import { Header } from "@/components/header";
import { MoodChart } from "@/components/mood-chart";
import { MoodLogger } from "@/components/mood-logger";
import { UserStats } from "@/components/user-stats";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-6 p-4 sm:p-6 md:gap-8 md:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4 md:gap-8">
          <div className="lg:col-span-3 md:col-span-2">
            <MoodLogger />
          </div>
          <div className="flex flex-col gap-6 md:gap-8">
            <UserStats />
            <MoodChart />
          </div>
        </div>
      </main>
    </div>
  );
}
