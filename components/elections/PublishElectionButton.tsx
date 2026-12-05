"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Rocket } from "lucide-react";
import { publishElection } from "@/app/actions/election/publish";
import { Button } from "@/components/ui/button";

interface Props { electionId: string; ready?: boolean; published?: boolean; }

export default function PublishElectionButton({ electionId, ready = true, published = false }: Props) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [isPublished, setIsPublished] = useState(published);

  function handlePublish() {
    setMessage("");
    startTransition(async () => {
      const result = await publishElection(electionId);
      if (result.error) {
        setMessage(result.error);
        return;
      }
      setIsPublished(true);
      setMessage("Your election is now published.");
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={handlePublish} disabled={pending || isPublished || !ready} className="bg-emerald-400 text-slate-950 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50">
        {isPublished ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <Rocket className="mr-2 h-4 w-4" />}
        {pending ? "Publishing…" : isPublished ? "Published" : "Publish election"}
      </Button>
      {message ? <p role="status" className="max-w-xs text-xs text-emerald-300">{message}</p> : null}
      {!ready && !isPublished ? <p className="max-w-xs text-xs text-slate-500">Complete the setup checklist to publish.</p> : null}
    </div>
  );
}
