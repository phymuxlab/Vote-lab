"use server";

import { revalidatePath } from "next/cache";
import { requireElectionOwner } from "@/lib/auth/authorization";

export async function publishElection(id: string): Promise<{ success?: boolean; error?: string }> {
  const { supabase, election } = await requireElectionOwner(id);

  const { data: electionDetails, error: electionError } = await supabase
    .from("elections")
    .select("id, start_date, end_date, is_published")
    .eq("id", election.id)
    .single();

  if (electionError || !electionDetails) return { error: "We could not load this election. Refresh and try again." };

  const start = new Date(electionDetails.start_date).getTime();
  const end = new Date(electionDetails.end_date).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    return { error: "Set a valid election schedule before publishing." };
  }

  const { data: categories, error: categoryError } = await supabase
    .from("election_categories")
    .select("id")
    .eq("election_id", id);

  if (categoryError) return { error: "We could not verify your election categories. Please try again." };
  if (!categories?.length) return { error: "Add at least one category before publishing this election." };

  const categoryIds = categories.map((category) => category.id);
  const { data: nominees, error: nomineeError } = await supabase
    .from("nominees")
    .select("category_id")
    .in("category_id", categoryIds);

  if (nomineeError) return { error: "We could not verify the nominees. Please try again." };
  const categoriesWithNominees = new Set((nominees ?? []).map((nominee) => nominee.category_id));
  const incompleteCount = categoryIds.filter((categoryId) => !categoriesWithNominees.has(categoryId)).length;
  if (incompleteCount) {
    return { error: `Add at least one nominee to each category. ${incompleteCount} ${incompleteCount === 1 ? "category is" : "categories are"} still empty.` };
  }

  const { error } = await supabase
    .from("elections")
    .update({ is_published: true, status: "published" })
    .eq("id", id);

  if (error) return { error: "Unable to publish election. Please try again." };
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/organizations/${election.organization_id}/elections/${id}`);
  revalidatePath(`/elections/${id}`);
  return { success: true };
}
