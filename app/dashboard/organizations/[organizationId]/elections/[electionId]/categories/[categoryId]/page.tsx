import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { BarChart3, Plus, UserRound } from "lucide-react";

import { getCategory } from "@/lib/categories";
import { getNomineesWithVotes } from "@/lib/nominees";

interface PageProps {
  params: Promise<{
    organizationId: string;
    electionId: string;
    categoryId: string;
  }>;
}

export default async function CategoryPage({
  params,
}: PageProps) {
  const {
    organizationId,
    electionId,
    categoryId,
  } = await params;

  const category = await getCategory(categoryId);

  if (category.election_id !== electionId) notFound();

  const nominees =
    await getNomineesWithVotes(categoryId);

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">
            {category.name}
          </h1>

          <p className="mt-2 text-slate-400">
            {category.description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/${categoryId}/results`}
          >
            <Button
              variant="outline"
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black"
            >
              <><BarChart3 className="mr-2 h-4 w-4" /> View Results</>
            </Button>
          </Link>

          <Link
            href={`/dashboard/organizations/${organizationId}/elections/${electionId}/categories/${categoryId}/create`}
          >
            <Button className="bg-cyan-500 text-black hover:bg-cyan-400">
              <><Plus className="mr-2 h-4 w-4" /> Add Nominee</>
            </Button>
          </Link>
        </div>
      </div>

      {nominees.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
          <h2 className="text-2xl font-bold text-white">
            No Nominees Yet
          </h2>

          <p className="mt-3 text-slate-400">
            Add the first nominee for this category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {nominees.map((nominee) => (
            <div
              key={nominee.id}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500 hover:bg-slate-800"
            >
              {nominee.image_url ? (
                <div className="mb-4 flex justify-center">
                  <Image
                    src={nominee.image_url}
                    alt={nominee.full_name}
                    width={112}
                    height={112}
                    className="rounded-full border-2 border-cyan-500 object-cover"
                  />
                </div>
              ) : (
                <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-slate-800 text-4xl text-cyan-400 mx-auto">
                  <UserRound className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                </div>
              )}

              <h2 className="text-center text-2xl font-bold text-white">
                {nominee.full_name}
              </h2>

              <p className="mt-2 text-center text-slate-400">
                {nominee.biography}
              </p>

              <div className="mt-6 rounded-xl bg-cyan-500/10 p-3 text-center">
                <p className="text-sm text-slate-400">
                  Total Votes
                </p>

                <p className="text-2xl font-bold text-cyan-400">
                  {nominee.votes.length}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}