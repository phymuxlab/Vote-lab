import { notFound } from "next/navigation";
import { requireElectionOwner } from "@/lib/auth/authorization";
import CategoryForm from "@/components/categories/CategoryForm";

interface PageProps {
  params: Promise<{
    organizationId: string;
    electionId: string;
  }>;
}

export default async function CreateCategoryPage({
  params,
}: PageProps) {
  const {
    organizationId,
    electionId,
  } = await params;

  try {
    const { election } = await requireElectionOwner(electionId);
    if (election.organization_id !== organizationId) notFound();
  } catch {
    notFound();
  }

  return (
    <CategoryForm
      organizationId={organizationId}
      electionId={electionId}
    />
  );
}