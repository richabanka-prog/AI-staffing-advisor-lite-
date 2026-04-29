import { format } from "date-fns";
import { LOCAL_STORAGE_KEYS } from "../../../constants/AppConstants";
import { unifiedServiceClient } from "../../../helpers/axiosClient";
import { getItemFromLocalStorage } from "../../../helpers/localStorageHelpers";

function effectiveDateToYmd(eff) {
  if (eff == null) return "";
  if (typeof eff === "string") return eff.slice(0, 10);
  if (eff instanceof Date && !Number.isNaN(eff.getTime())) return format(eff, "yyyy-MM-dd");
  return String(eff).slice(0, 10);
}

function normalizeMarginForApi(m) {
  const value = typeof m.value === "number" ? m.value : Number.parseFloat(String(m.value ?? ""));
  const startDate = String(m.startDate ?? "").slice(0, 10);
  const endRaw = m.endDate;
  const endDate =
    endRaw == null || String(endRaw).trim() === "" ? null : String(endRaw).slice(0, 10);
  const out = { value, startDate, endDate };
  if (m.updatedBy) out.updatedBy = m.updatedBy;
  if (m.updatedAt) out.updatedAt = String(m.updatedAt).slice(0, 10);
  return out;
}

export const fetchCampaigns = (clientId) => {
  return unifiedServiceClient.get(`social/clients/${clientId}/campaigns`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

/**
 * POST body: { campaigns: [ { campaign, margins: [ { value, startDate, endDate?, updatedBy?, updatedAt? } ] } ] }
 */
export const updateCampaignsMargin = (payload) => {
  const { campaigns, clientId } = payload;
  return unifiedServiceClient.post(
    `social/clients/${clientId}/campaigns`,
    { campaigns },
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

export const fetchDefaultMarginCampaigns = (requestBody) => {
  return unifiedServiceClient.post("social/default-margin-campaigns", requestBody, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

/**
 * Unmapped / no-traffic lists — POST body includes `filters.campaignListFilter`: `NO-TRAFFIC` | `UNMAPPED`.
 */
export const fetchMarginNoTrafficCampaigns = (requestBody) => {
  return unifiedServiceClient.post("social/unmapped-campaigns", requestBody, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const deleteCampaignByClient = ({ clientId, campaignName }) => {
  return unifiedServiceClient.delete(
    `social/clients/${clientId}/campaigns/${encodeURIComponent(campaignName)}`,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

/**
 * POST body: { campaigns: [ { campaign, margins: [ { value, startDate, endDate?, ... } ] } ] }
 * Legacy rows `{ campaign, margin, effectiveDate }` are converted to a single open-ended margin.
 */
export const addCampaign = (payload) => {
  const { clientId } = payload;
  let campaigns = payload.campaigns;
  if (!Array.isArray(campaigns) || campaigns.length === 0) {
    const { campaign, margin, effective_date, effectiveDate } = payload;
    const eff = effectiveDate ?? effective_date;
    campaigns = [
      {
        campaign,
        margins: [
          {
            value: typeof margin === "number" ? margin : Number.parseFloat(String(margin)),
            startDate: effectiveDateToYmd(eff),
            endDate: null,
          },
        ],
      },
    ];
  } else {
    campaigns = campaigns.map((c) => {
      if (Array.isArray(c.margins) && c.margins.length > 0) {
        return {
          campaign: c.campaign,
          margins: c.margins.map(normalizeMarginForApi),
        };
      }
      const eff = c.effectiveDate ?? c.effective_date;
      return {
        campaign: c.campaign,
        margins: [
          {
            value: typeof c.margin === "number" ? c.margin : Number.parseFloat(String(c.margin)),
            startDate: effectiveDateToYmd(eff),
            endDate: null,
          },
        ],
      };
    });
  }

  return unifiedServiceClient.post(
    `social/clients/${clientId}/campaigns`,
    { campaigns },
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};
