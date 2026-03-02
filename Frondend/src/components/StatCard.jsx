const StatCard = ({ icon: Icon, label, value, colorClass }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/20 p-5 text-white shadow-xl shadow-slate-400/15 transition-transform duration-200 hover:-translate-y-1 ${colorClass}`}
    >
      <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/15 blur-xl" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/85">{label}</p>
          <p className="mt-4 text-3xl font-black leading-none tracking-tight">{value}</p>
        </div>

        <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/20 text-lg backdrop-blur">
          <Icon />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
