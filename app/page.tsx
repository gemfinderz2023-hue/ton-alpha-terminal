import DashboardCards from "@/components/DashboardCards";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <section className="flex-1">
        <Topbar />

        <div className="p-8 text-white">
          <h2 className="text-4xl font-bold">
            Dashboard
          </h2>

          <p className="text-slate-400 mt-3">
            Welcome to TON Alpha Terminal
          </p>

          <DashboardCards />
        </div>
      </section>
    </main>
  );
}