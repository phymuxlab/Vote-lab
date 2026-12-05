import Link from "next/link";
import { ArrowRight, Building2, UserRound, Vote } from "lucide-react";

const actions = [
  { href: "/dashboard/organizations/create", title: "Create organisation", description: "Set up the community that owns your elections.", icon: Building2 },
  { href: "/dashboard/organizations", title: "Manage elections", description: "Open an organisation to create and manage ballots.", icon: Vote },
  { href: "/dashboard/profile", title: "Account settings", description: "Review your profile and account details.", icon: UserRound },
];

export default function QuickActions() {
  return (
    <section className="rounded-[1.75rem] border border-white/8 bg-white/[0.025] p-5 sm:p-7" aria-labelledby="quick-actions-title">
      <div><h2 id="quick-actions-title" className="text-xl font-bold text-white">Quick actions</h2><p className="mt-1 text-sm text-slate-500">Pick up where you need to work next.</p></div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {actions.map(({ href, title, description, icon: Icon }) => <Link key={href} href={href} className="group flex items-start gap-3 rounded-2xl border border-white/8 bg-slate-950/40 p-4 transition hover:border-cyan-400/25 hover:bg-white/[0.04]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block font-semibold text-white">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-600 transition group-hover:translate-x-1 group-hover:text-cyan-300" /></Link>)}
      </div>
    </section>
  );
}
