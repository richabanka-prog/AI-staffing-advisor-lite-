/**
 * Campaign names use pipe-separated blocks; the 3rd block (index 2) must match the selected client name.
 */

export function getThirdPipeSegment(campaignName) {
  const parts = String(campaignName ?? "")
    .split("|")
    .map((p) => p.trim());
  return parts.length >= 3 ? parts[2] : "";
}

/**
 * @param {string} campaignName
 * @param {string} expectedClientName - from hierarchy for selected client; if empty, only pipe-count is checked when possible
 * @returns {string|null} error message or null if valid
 */
export function validateCampaignNameClientSegment(campaignName, expectedClientName) {
  const trimmed = String(campaignName ?? "").trim();
  if (!trimmed) return null;

  const parts = trimmed.split("|").map((p) => p.trim());
  if (parts.length < 3) {
    return 'Campaign name must have at least three segments separated by "|" (the 3rd is the client name).';
  }

  const expected = String(expectedClientName ?? "").trim();
  if (!expected) {
    return null;
  }

  if (parts[2] !== expected) {
    return `The 3rd segment must be exactly "${expected}" (selected client).`;
  }

  return null;
}
