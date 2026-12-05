"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What can I use Vote Lab for?",
    answer: "Vote Lab supports election and award workflows for campuses, departments, clubs, associations and other organised communities. Organisers can create elections, add categories and nominees, choose voter access settings and review results.",
  },
  {
    question: "What is the difference between Public Voting and Secure Voting?",
    answer: "Public Voting lets eligible visitors open a published ballot directly. Secure Voting uses voter registration and a one-time voting token. The organiser chooses the method when configuring the election.",
  },
  {
    question: "Does Vote Lab guarantee one person can only vote once?",
    answer: "Secure Voting uses registered voter records and one-time tokens, with server-side checks when a ballot is submitted. Public Voting uses browser-session controls to reduce repeat submissions; it is not identity verification. Organisers should choose the access method that matches their election requirements.",
  },
  {
    question: "Can voters use their phones?",
    answer: "Yes. The public election pages and ballot interface are designed to work across mobile phones, tablets and desktop screens.",
  },
  {
    question: "Are results visible while an election is running?",
    answer: "Result visibility depends on the election configuration and the pages made available by the organiser. Check the election page or contact its organiser for the applicable result-release rules.",
  },
  {
    question: "Can one organisation run more than one election?",
    answer: "Yes. An organiser can create multiple organisations and manage multiple elections within each organisation workspace.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20 sm:py-24" aria-labelledby="faq-title">
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">Helpful answers</p>
        <h2 id="faq-title" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Frequently asked questions</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">A few things to know before setting up or joining an election.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const expanded = open === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div key={faq.question} className={`overflow-hidden rounded-2xl border transition ${expanded ? "border-cyan-400/25 bg-slate-900/90" : "border-white/10 bg-white/[0.025]"}`}>
              <h3>
                <button type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(expanded ? null : index)} className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6">
                  <span className="font-semibold text-white">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </h3>
              {expanded && <div id={panelId} className="px-5 pb-5 text-sm leading-7 text-slate-400 sm:px-6">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
