import { BarChart3, ClipboardCheck, GraduationCap, ListChecks, ShieldCheck, Smartphone } from "lucide-react";

const features = [
  { title: "Flexible voter access", description: "Choose a public ballot or a registration-and-token process for controlled access.", icon: ShieldCheck },
  { title: "Structured ballots", description: "Organise an election into categories and add the nominees voters can choose from.", icon: ListChecks },
  { title: "A clear voter journey", description: "Give voters a focused, mobile-ready flow from the election page to ballot submission.", icon: Smartphone },
  { title: "Election insights", description: "Review vote activity, category performance and nominee standings in the organiser workspace.", icon: BarChart3 },
  { title: "Made for communities", description: "Manage elections for campuses, departments, clubs, associations and events.", icon: GraduationCap },
  { title: "A review before launch", description: "Configure election dates and access settings before publishing the ballot.", icon: ClipboardCheck },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 sm:py-24">
      <div className="mb-12 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">One workspace, clear steps</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Everything you need to organise the vote.</h2><p className="mt-4 leading-7 text-slate-400">From the first election details to the final results, Vote Lab brings the key parts of the process together.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ title, description, icon: Icon }, index) => <article key={title} className="group rounded-3xl border border-white/8 bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.045]"><div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[0.16em] text-slate-600">0{index + 1}</span><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.08] text-cyan-300"><Icon className="h-5 w-5" aria-hidden="true" /></span></div><h3 className="mt-6 text-lg font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{description}</p></article>)}
      </div>
    </section>
  );
}
