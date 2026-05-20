export default function InfoCard({ label, value, icon: Icon, color = "blue", trend }) {
  const colorMap = {
    blue: {
      bg: "bg-sapphire-light",
      icon: "text-sapphire",
      badge: "bg-sapphire-light text-sapphire",
    },
    purple: {
      bg: "bg-purple-50",
      icon: "text-purple-600",
      badge: "bg-purple-100 text-purple-700",
    },
    green: {
      bg: "bg-success-light",
      icon: "text-success",
      badge: "bg-light-green text-dark-green",
    },
    amber: {
      bg: "bg-warning-light",
      icon: "text-warning",
      badge: "bg-amber-100 text-warning",
    },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold text-text-muted uppercase tracking-widest">
          {label}
        </p>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.bg}`}>
          {Icon && <Icon size={17} className={c.icon} />}
        </div>
      </div>
      <p className="text-3xl font-bold text-text-primary leading-none">{value}</p>
      {trend && (
        <span className={`text-[11px] font-semibold px-2 py-1 rounded-lg w-fit ${c.badge}`}>
          {trend}
        </span>
      )}
    </div>
  );
}
