/**
 * Normalizes POST social/default-margin-campaigns response body.
 * Expected: { data: [ { campaign: "..." } | { Campaign: "..." } ], ... }
 */
function campaignIdFromRow(row) {
  const v = row?.campaign ?? row?.Campaign ?? row?.campaignName ?? row?.CampaignName;
  return typeof v === "string" ? v.trim() : "";
}

function clientIdFromRow(row) {
  const v = row?.clientId ?? row?.ClientId ?? row?.clientID ?? row?.ClientID ?? row?.["Client ID"];
  return typeof v === "string" ? v.trim() : "";
}

export function parseDefaultMarginCampaignsResponse(body) {
  if (!body) return [];
  const raw = body.data;
  if (!Array.isArray(raw)) return [];
  return raw.map((row) => campaignIdFromRow(row)).filter(Boolean);
}

/**
 * POST social/unmapped-campaigns — rows may include `Client ID` for delete.
 */
export function parseMarginNoTrafficCampaignsResponse(body) {
  if (!body) return [];
  const raw = body.data;
  if (!Array.isArray(raw)) return [];
  return raw
    .map((row) => ({
      campaign: campaignIdFromRow(row),
      clientId: clientIdFromRow(row),
    }))
    .filter((row) => row.campaign);
}

export function mergeDefaultMarginCampaign(campaignId, campaignsFromClientApi) {
  const full = campaignsFromClientApi?.find((c) => c.campaign === campaignId);
  if (full) return full;
  return {
    campaign: campaignId,
    currentMargin: null,
    margins: [],
    inClientMarginList: false,
  };
}
