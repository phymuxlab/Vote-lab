"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LockKeyhole, Vote, Users } from "lucide-react";

export default function Hero() {
  return (
    <motion.section initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:pb-28">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-xs font-semibold tracking-wide text-cyan-200 sm:text-sm"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.8)]" /> Digital elections, made clearer</span>
        <h1 className="mt-7 text-5xl font-extrabold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.5rem]">A better way to <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">run elections.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">From campus leadership elections to community awards, create the ballot, organise nominees and give voters a simple place to make their choice.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/register" className="inline-flex h-12 items-center justify-center rounded-xl bg-cyan-400 px-6 font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300">Start organising <ArrowRight className="ml-2 h-4 w-4" /></Link>
          <Link href="/vote" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.035] px-6 font-semibold text-white transition hover:bg-white/[0.08]">Browse elections</Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400 sm:text-sm"><span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Guided election setup</span><span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Mobile-ready ballots</span></div>
      </div>

      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="absolute -inset-8 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0a1728] p-4 shadow-[0_30px_100px_rgba(0,0,0,.5)] sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><Vote className="h-5 w-5" /></div><div><p className="text-[11px] text-slate-500">VOTER PREVIEW</p><p className="font-semibold text-white">Student Union Election</p></div></div><span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">Example ballot</span></div>
          <div className="py-5"><p className="text-xs font-medium text-cyan-300">CATEGORY 01 · LEADERSHIP</p><h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">President</h2><p className="mt-1 text-sm text-slate-400">Choose one nominee to continue.</p></div>
          <div className="space-y-3">
            {[
              { name: "Alex Morgan", role: "Faculty of Science", initials: "AM", selected: true },
              { name: "Jordan Lee", role: "Faculty of Arts", initials: "JL", selected: false },
              { name: "Sam Taylor", role: "Faculty of Education", initials: "ST", selected: false },
            ].map((candidate) => <div key={candidate.name} className={`flex items-center gap-3 rounded-2xl border p-3 ${candidate.selected ? "border-cyan-300/50 bg-cyan-300/[0.07]" : "border-white/8 bg-white/[0.025]"}`}><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 text-sm font-bold text-slate-200">{candidate.initials}</div><div className="min-w-0 flex-1"><p className="font-semibold text-white">{candidate.name}</p><p className="text-xs text-slate-500">{candidate.role}</p></div><span className={`flex h-5 w-5 items-center justify-center rounded-full border ${candidate.selected ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-slate-600"}`}>{candidate.selected && <CheckCircle2 className="h-4 w-4" />}</span></div>)}
          </div>
          <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/8 bg-slate-950/60 p-4"><div className="flex items-center gap-2 text-xs text-slate-400"><LockKeyhole className="h-4 w-4 text-emerald-300" /> Your selection is ready</div><span className="text-xs font-semibold text-cyan-300">1 of 4 categories</span></div>
          <div className="mt-4 flex items-center justify-between px-1 text-[11px] text-slate-500"><span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Clear voter journey</span><span>Illustrative preview</span></div>
        </div>
      </div>
    </motion.section>
  );
}
