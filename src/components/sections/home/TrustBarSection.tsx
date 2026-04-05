import { ShieldCheck, UserCheck, Globe, Lock } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "AHPRA Registered", sub: "All clinicians" },
  { icon: UserCheck, label: "Psychiatrist-led", sub: "Not GP assessments" },
  { icon: Globe, label: "Australia-wide", sub: "100% telehealth" },
  { icon: Lock, label: "Secure & private", sub: "End-to-end encrypted" },
];

export default function TrustBarSection() {
  return (
    <section className="bg-sage-50 border-y border-sage-100 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center flex-shrink-0">
                <b.icon className="w-5 h-5 text-sage-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-sage-900">{b.label}</p>
                <p className="text-xs text-sage-500">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
