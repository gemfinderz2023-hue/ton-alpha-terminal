export default function DashboardCards() {
  const cards = [
    { title: "TON Price", value: "$7.42" },
    { title: "Market Cap", value: "$18.6B" },
    { title: "24h Volume", value: "$520M" },
    { title: "Active Wallets", value: "1.2M" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 rounded-xl p-5 border border-slate-800"
        >
          <p className="text-slate-400 text-sm">{card.title}</p>

          <h2 className="text-white text-2xl font-bold mt-2">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}