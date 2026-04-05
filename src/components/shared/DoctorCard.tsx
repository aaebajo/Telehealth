import { ShieldCheck, GraduationCap } from "lucide-react";
import type { Doctor } from "@/types/content";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-card border border-sage-100 flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #2e704c, #3e8c60)" }}
        >
          {doctor.initials}
        </div>
        <div>
          <p className="font-bold text-sage-900">{doctor.name}</p>
          <p className="text-sm text-sage-600">{doctor.title}</p>
        </div>
      </div>
      <p className="text-sm text-sage-700 leading-relaxed">{doctor.bio}</p>
      <div className="flex flex-col gap-2">
        {doctor.credentials.map((c) => (
          <div key={c} className="flex items-center gap-2 text-xs text-sage-600">
            <ShieldCheck className="w-3.5 h-3.5 text-sage-500 flex-shrink-0" />
            {c}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-sage-50">
        {doctor.specialties.map((s) => (
          <span key={s} className="px-2.5 py-1 rounded-full bg-sage-50 text-sage-700 text-xs font-medium border border-sage-100">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
