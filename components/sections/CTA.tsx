import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";

export default function CTA() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,.17),transparent_38%),linear-gradient(120deg,#0b1b2b,#10172c_65%,#10152a)] px-6 py-14 text-center shadow-2xl shadow-cyan-950/20 sm:px-12 sm:py-20">
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">Your next election starts here</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">Make every election easier to run.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">Set up your organisation, prepare the ballot and give voters a clear way to participate.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className="inline-flex h-12 items-center justify-center rounded-xl bg-cyan-400 px-6 font-semibold text-slate-950 transition hover:bg-cyan-300">Create organiser account <ArrowRight className="ml-2 h-4 w-4" /></Link>
            <Link href="/vote" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 font-semibold text-white transition hover:bg-white/[0.09]">Explore elections</Link>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400"><CircleHelp className="h-4 w-4" /> Want to understand the process? <Link href="/#faq" className="text-cyan-300 underline-offset-4 hover:underline">Read the FAQs</Link></p>
        </div>
      </div>
    </section>
  );
}
