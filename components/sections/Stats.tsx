import { Building2, Smartphone, ShieldCheck } from "lucide-react";

const capabilities = [
  { icon: Building2, title: "For real communities", detail: "Campus, department, club and association elections" },
  { icon: Smartphone, title: "Voter-friendly", detail: "A responsive experience on mobile, tablet and desktop" },
  { icon: ShieldCheck, title: "Controlled access", detail: "Choose public access or a registration-and-token flow" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12 sm:pb-20" aria-label="Vote Lab capabilities">
      <div className="grid gap-3 border-y border-white/10 py-7 sm:grid-cols-3 sm:gap-6 sm:py-8">
        {capabilities.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-start gap-4 rounded-2xl px-2 py-3 sm:px-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-white">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-400">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
