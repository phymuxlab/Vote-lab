import Link from "next/link";
import { ArrowRight, Check, Circle, Compass } from "lucide-react";

type Props = { organizations: number; elections: number; categories: number; nominees: number; published: number };

export default function WorkspaceGuide({ organizations, elections, categories, nominees, published }: Props) {
  const steps = [
    { title: "Create an organisation", detail: "Set up the school, association, club or community behind the election.", done: organizations > 0, href: organizations > 0 ? "/dashboard/organizations" : "/dashboard/organizations/create", action: organizations > 0 ? "View organisations" : "Create organisation" },
    { title: "Build your ballot", detail: "Create an election, then add categories and nominees.", done: elections > 0 && categories > 0 && nominees > 0, href: "/dashboard/organizations", action: "Open election workspace" },
    { title: "Publish when ready", detail: "Review the schedule and voting settings before sharing the election.", done: published > 0, href: "/dashboard/organizations", action: "Review elections" },
  ];
  const completed = steps.filter((step) => step.done).length;
  return (
    <section className="rounded-[1.75rem] border border-white/8 bg-[#0a1423] p-5 sm:p-7" aria-labelledby="workspace-guide-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300"><Compass className="h-5 w-5" /></span><div><h2 id="workspace-guide-title" className="text-xl font-bold text-white">Your launch checklist</h2><p className="mt-1 text-sm text-slate-500">A simple path from a new workspace to a published election.</p></div></div>
        <div className="min-w-[150px]"><div className="flex items-center justify-between text-xs text-slate-400"><span>Workspace progress</span><span>{completed}/3</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan-300 transition-all" style={{ width: `${(completed / 3) * 100}%` }} /></div></div>
      </div>
      <div className="mt-6 grid gap-3 lg:grid-cols-3">
        {steps.map((step, index) => <div key={step.title} className={`rounded-2xl border p-4 ${step.done ? "border-emerald-400/15 bg-emerald-400/[0.035]" : "border-white/8 bg-white/[0.02]"}`}><div className="flex items-center justify-between"><span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Step 0{index + 1}</span>{step.done ? <Check className="h-4 w-4 text-emerald-300" /> : <Circle className="h-4 w-4 text-slate-600" />}</div><h3 className="mt-4 font-semibold text-white">{step.title}</h3><p className="mt-2 min-h-[48px] text-xs leading-5 text-slate-500">{step.detail}</p><Link href={step.href} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-cyan-200">{step.done ? "Continue" : step.action}<ArrowRight className="h-3.5 w-3.5" /></Link></div>)}
      </div>
    </section>
  );
}
