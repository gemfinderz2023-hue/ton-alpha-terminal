
export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">
      <h2 className="text-xl font-bold text-white mb-8">
        🚀 TON Alpha
      </h2>

      <nav className="space-y-4 text-slate-300">
        <div>📊 Dashboard</div>
        <div>🔥 Alpha Feed</div>
        <div>👛 Wallet Tracker</div>
        <div>🪙 Token Explorer</div>
        <div>⭐ Watchlist</div>
        <div>⚙️ Settings</div>
      </nav>
    </aside>
  );
}