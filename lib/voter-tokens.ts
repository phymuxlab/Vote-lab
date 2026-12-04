import { createHash, randomBytes } from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Tokens are generated as 16 hexadecimal characters (64 bits of entropy).
 * Only the SHA-256 hash is persisted; the plaintext is returned once to the voter.
 */
function hashVotingToken(token: string): string {
  return createHash("sha256")
    .update(token.trim().toUpperCase(), "utf8")
    .digest("hex");
}

function normalizeVotingToken(token: string): string {
  return token.replace(/[^A-Fa-f0-9]/g, "").toUpperCase();
}

const TOKEN_FORMAT = /^(?:[A-F0-9]{8}|[A-F0-9]{16})$/;

export async function generateVotingToken(electionId: string, voterId?: string) {
  const supabase = createAdminClient();
  const token = randomBytes(8).toString("hex").toUpperCase();
  const tokenHash = hashVotingToken(token);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const { data, error } = await supabase
    .from("voter_tokens")
    .insert({
      election_id: electionId,
      voter_id: voterId ?? null,
      token: tokenHash,
      expires_at: expiresAt.toISOString(),
    })
    .select("id, election_id, voter_id, used, expires_at")
    .single();

  if (error) throw error;

  // Preserve the existing registration action contract: return the raw token
  // to the voter once, without ever reading it back from the database.
  return { ...data, token };
}

export async function verifyVotingToken(electionId: string, token: string) {
  const supabase = createAdminClient();
  const normalized = normalizeVotingToken(token);
  if (!TOKEN_FORMAT.test(normalized)) {
    return { valid: false, reason: "Invalid token." } as const;
  }

  const tokenHash = hashVotingToken(normalized);
  const { data, error } = await supabase
    .from("voter_tokens")
    .select("id, election_id, voter_id, used, expires_at")
    .eq("election_id", electionId)
    .eq("token", tokenHash)
    .single();

  if (error || !data) return { valid: false, reason: "Invalid token." } as const;
  if (data.used) return { valid: false, reason: "This token has already been used." } as const;
  if (data.expires_at && new Date(data.expires_at) <= new Date()) {
    return { valid: false, reason: "Token expired." } as const;
  }

  return { valid: true, token: data } as const;
}

export async function markTokenAsUsed(tokenId: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("voter_tokens")
    .update({ used: true, used_at: new Date().toISOString() })
    .eq("id", tokenId)
    .eq("used", false)
    .select("id")
    .maybeSingle();

  if (error || !data) throw new Error("Token is no longer available.");
  return data;
}
