const stats = [
  { value: "1,200+", label: "Australians assessed" },
  { value: "4.9★", label: "Average patient rating" },
  { value: "2–3 wks", label: "Average time to results" },
  { value: "100%", label: "Telehealth — anywhere in AU" },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-y border-sage-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-black text-sage-700">{s.value}</p>
              <p className="text-xs text-sage-500 mt-0.5 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
