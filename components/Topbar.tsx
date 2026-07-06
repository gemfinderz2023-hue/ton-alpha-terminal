export default function Topbar() {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">
      <h1 className="text-white text-xl font-bold">
        🚀 TON Alpha Terminal
      </h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search token..."
          className="bg-slate-800 text-white px-4 py-2 rounded-lg outline-none"
        />

        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white">
          Connect Wallet
        </button>
      </div>
    </header>
  );
}