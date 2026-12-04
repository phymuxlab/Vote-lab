-- Hash existing voter tokens before the application begins storing hashes.
-- Deploy the updated application first: it verifies both legacy 8-character
-- and new 16-character tokens by hashing the normalised input.
--
-- Existing plaintext tokens are not changed from the voter's perspective.
-- Their stored database representation becomes SHA-256(UPPER(token)).

update public.voter_tokens
set token = encode(extensions.digest(upper(token), 'sha256'), 'hex')
where token ~* '^[A-F0-9]{8}$';

comment on column public.voter_tokens.token is
  'SHA-256 hash (lowercase hex) of the uppercased voting token; plaintext tokens are never stored.';
