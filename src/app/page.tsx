import WeatherWidget from "@/components/WeatherWidget";
import QuoteWidget from "@/components/QuoteWidget";
import TaskList from "@/components/TaskList";

function getFormattedDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">My Dashboard</h1>
            <p className="text-sm text-slate-500">{getFormattedDate()}</p>
          </div>
        </header>

        {/* Top row: Weather + Quote */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <WeatherWidget />
          <QuoteWidget />
        </div>

        {/* Tasks */}
        <TaskList />
      </div>
    </main>
  );
}
