import { notFound } from "next/navigation";
import { requireCategoryOwner } from "@/lib/auth/authorization";
import NomineeForm from "@/components/nominees/NomineeForm";

interface PageProps {
  params: Promise<{
    organizationId: string;
    electionId: string;
    categoryId: string;
  }>;
}

export default async function CreateNomineePage({
  params,
}: PageProps) {
  const {
    organizationId,
    electionId,
    categoryId,
  } = await params;

  try {
    const { category } = await requireCategoryOwner(categoryId);
    if (category.election_id !== electionId) notFound();
  } catch {
    notFound();
  }

  return (
    <NomineeForm
      organizationId={organizationId}
      electionId={electionId}
      categoryId={categoryId}
    />
  );
}