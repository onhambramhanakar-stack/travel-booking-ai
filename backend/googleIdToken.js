const GOOGLE_JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const ISSUERS = new Set(["accounts.google.com", "https://accounts.google.com"]);
const textEncoder = new TextEncoder();

let cachedKeys = [];
let cacheExpiresAt = 0;

function parseJwtPart(segment) {
  return JSON.parse(Buffer.from(segment, "base64url").toString("utf8"));
}

function getMaxAge(cacheControlHeader) {
  const match = /max-age=(\d+)/i.exec(cacheControlHeader ?? "");
  return match ? Number(match[1]) : 3600;
}

async function getGoogleSigningKeys() {
  if (cachedKeys.length > 0 && Date.now() < cacheExpiresAt) {
    return cachedKeys;
  }

  const response = await fetch(GOOGLE_JWKS_URL);

  if (!response.ok) {
    throw new Error("Unable to reach Google's signing keys endpoint.");
  }

  const payload = await response.json();
  cachedKeys = payload.keys ?? [];
  cacheExpiresAt = Date.now() + getMaxAge(response.headers.get("cache-control")) * 1000;

  return cachedKeys;
}

async function verifyGoogleIdToken(idToken, audience) {
  const parts = idToken.split(".");

  if (parts.length !== 3) {
    throw new Error("Malformed Google ID token.");
  }

  const [headerSegment, payloadSegment, signatureSegment] = parts;
  const header = parseJwtPart(headerSegment);
  const payload = parseJwtPart(payloadSegment);

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Unsupported Google token format.");
  }

  if (!ISSUERS.has(payload.iss)) {
    throw new Error("Unexpected Google token issuer.");
  }

  if (Array.isArray(payload.aud) ? !payload.aud.includes(audience) : payload.aud !== audience) {
    throw new Error("Google token audience mismatch.");
  }

  if (!payload.exp || Number(payload.exp) * 1000 <= Date.now()) {
    throw new Error("Google token has expired.");
  }

  const signingKeys = await getGoogleSigningKeys();
  const jwk = signingKeys.find((item) => item.kid === header.kid);

  if (!jwk) {
    throw new Error("Matching Google signing key was not found.");
  }

  const cryptoKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: "SHA-256"
    },
    false,
    ["verify"]
  );

  const isValid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    Buffer.from(signatureSegment, "base64url"),
    textEncoder.encode(`${headerSegment}.${payloadSegment}`)
  );

  if (!isValid) {
    throw new Error("Google token signature validation failed.");
  }

  return payload;
}

module.exports = { verifyGoogleIdToken };
