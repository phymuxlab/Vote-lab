import Link from "next/link";
import { notFound } from "next/navigation";
import { Settings2, BarChart3 } from "lucide-react";

import { Button } from "@/components/ui/button";

import PublishElectionButton from "@/components/elections/PublishElectionButton";

import VoteTimeline from "@/components/elections/VoteTimeline";
import { getVoteTimeline } from "@/lib/vote-analytics";
import TopNominees from "@/components/elections/TopNominees";
import { getTopNominees } from "@/lib/election-analytics";
import ElectionStats from "@/components/elections/ElectionStats";
import { getElectionStats } from "@/lib/election-dashboard";
import { getElection } from "@/lib/elections";
import { getCategories } from "@/lib/categories";
import { getNominees } from "@/lib/nominees";
import { requireElectionOwner } from "@/lib/auth/authorization";
import { CheckCircle2, Circle, ListChecks, Users } from "lucide-react";

interface PageProps {
  params: Promise<{
    organizationId: string;
    electionId: string;
  }>;
}

export default async function ElectionDetailsPage({
  params,
}: PageProps) {
  const { organizationId, electionId } =
    await params;

 const { election: ownedElection } = await requireElectionOwner(electionId).catch(() => notFound());
 const election = await getElection(electionId);

  if (ownedElection.organization_id !== organizationId || election.organization_id !== organizationId) {
    notFound();
  }

const categories = await getCategories(electionId);
const categorySetup = await Promise.all(categories.map(async (category) => ({
  ...category,
  nomineeCount: (await getNominees(category.id)).length,
})));
const readyToPublish = categorySetup.length > 0 && categorySetup.every((category) => category.nomineeCount > 0);

const stats = await getElectionStats(electionId);

const nominees = await getTopNominees(electionId);

const voteTimeline = await getVoteTimeline(electionId);


  return (
    <div className="space-y-10">

      {/* Hero */}

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-4 flex items-center gap-3">

              <span
                className={`rounded-full px-4 py-1 text-sm font-semibold ${
                  election.is_published
                    ? "bg-green-500/20 text-green-400"
                    : "bg-yellow-500/20 text-yellow-400"
                }`}
              >
                {election.is_published
                  ? "Published"
                  : "Draft"}
              </span>

            </div>

            <h1 className="text-4xl font-bold text-white">
              {election.title}
            </h1>

            <p className="mt-4 max-w-3xl text-slate-400">
              {election.description}
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <PublishElectionButton
              electionId={election.id}
              ready={readyToPublish}
              published={election.is_published}
            />

            <Link
              href={`/dashboard/organizations/${organizationId}/elections/${electionId}/results`}
            >
              <Button className="bg-emerald-500 text-black hover:bg-emerald-400">
                <BarChart3 className="mr-2 h-4 w-4" />
                Results
              </Button>
            </Link>

            <Link
              href={`/dashboard/organizations/${organizationId}/elections/${electionId}/settings`}
            >
              <Button
                variant="outline"
                className="border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black"
              >
                <Settings2 className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>

            <Link
              href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/create`}
            >
              <Button className="bg-cyan-500 text-black hover:bg-cyan-400">
                + Create Category
              </Button>
            </Link>

          </div>

        </div>

      </div>

      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300"><ListChecks className="h-4 w-4" /> Launch checklist</div>
            <h2 className="mt-2 text-xl font-bold text-white">Get your election ready</h2>
            <p className="mt-1 text-sm text-slate-400">Complete these essentials before making the ballot available to voters.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
            <span className="font-semibold text-white">{(election.is_published ? 3 : (categorySetup.length > 0 ? 1 : 0) + (readyToPublish ? 1 : 0) + 1)} / 3</span> setup checks
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Election details</div>
            <p className="mt-2 text-xs leading-5 text-slate-500">Title, description and voting schedule have been saved.</p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">{categorySetup.length ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Circle className="h-4 w-4 text-amber-300" />} Categories</div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{categorySetup.length ? `${categorySetup.length} ${categorySetup.length === 1 ? "category" : "categories"} created.` : "Create at least one category or position."}</p>
            {!categorySetup.length && <Link className="mt-3 inline-block text-xs font-semibold text-cyan-300 hover:text-cyan-200" href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/create`}>Create a category →</Link>}
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">{readyToPublish ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Circle className="h-4 w-4 text-amber-300" />} Nominees</div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{readyToPublish ? "Every category has at least one nominee." : "Add at least one nominee to every category."}</p>
          </div>
        </div>
      </section>

      <ElectionStats
        stats={stats}
        published={election.is_published}
      />

      <TopNominees nominees={nominees} />

      <VoteTimeline data={voteTimeline} />

      {categories.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">

          <h2 className="text-2xl font-bold text-white">
            No Categories Yet
          </h2>

          <p className="mt-3 text-slate-400">
            Create the first category for this election.
          </p>

          <Link
            href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/create`}
            className="mt-8 inline-block"
          >
            <Button className="bg-cyan-500 text-black hover:bg-cyan-400">
              Create First Category
            </Button>
          </Link>

        </div>
      ) : (
        <div>

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-white">
              Categories
            </h2>

            <p className="mt-2 text-slate-400">
              Manage all election categories.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/${category.id}`}
                className="group block rounded-3xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:border-cyan-500 hover:bg-slate-800 hover:shadow-xl"
              >

                <h2 className="text-2xl font-bold text-white">
                  {category.name}
                </h2>

                <p className="mt-2 text-slate-400">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
                    Max Votes: {category.max_votes}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500"><Users className="h-3.5 w-3.5" /> {categorySetup.find((item) => item.id === category.id)?.nomineeCount ?? 0} nominees</span>

                  <span className="font-medium text-cyan-400 transition group-hover:translate-x-1">
                    View →
                  </span>

                </div>

              </Link>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}