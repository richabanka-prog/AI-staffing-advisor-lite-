import { formatUAData } from "../../utils/helpers";

export const parseColumns = (data) => {
  const columns = [];
  for (const key of Object.keys(data[0])) {
    const keySplit = key.split(".");
    let displayKey =
      keySplit.length > 1 ? keySplit[keySplit.length - 1] : keySplit[0];
    if (displayKey.includes("_")) {
      displayKey = displayKey.replaceAll("_", " ");
    }
    columns.push(displayKey);
  }
  return columns;
};

const parseColumnData = (value, currency, column) => {
  return formatUAData({ value, currency, column, placeholder: "-", type: "standard" })
}

const METRICS_KEYS = {
  NAME: "name",
  BUDGET: "budget",
  SPEND: "view_combined_event.Spend_converted",
  CLICKS: "view_combined_event.Clicks",
  CPC: "view_combined_event.CPC_converted",
  APPLIES: "view_combined_event.Applies",
  CPA: "view_combined_event.CPA_converted",
  CTA: "view_combined_event.CTA",
  CPH: "view_combined_event.CPH_converted",
  HIRES: "view_combined_event.Hires",
  STATUS: "status",
  PROJECTED_SPEND: "projected_spend_converted",
  PACING: "pacing",
  CAMPAIGN_ID: "view_combined_event.campaignid",
  JOB_GROUP_ID: "view_combined_event.jobgroupid",
};

export const parseMetricsData = (data, currencyKey) => {
  return data
    .filter(
      (item) =>
        (item["status"]?.value === "A" || item["status"]?.value === "P") &&
        !!item["name"].value
    )
    .map((d) => ({
      name: d[METRICS_KEYS.NAME]?.value || "N/A",
      budget: parseColumnData(d[METRICS_KEYS.BUDGET]?.value, currencyKey, "spend"),
      spend: parseColumnData(d[METRICS_KEYS.SPEND]?.value, currencyKey, "spend"),
      clicks: parseColumnData(d[METRICS_KEYS.CLICKS]?.value, currencyKey, "clicks"),
      cpc: parseColumnData(d[METRICS_KEYS.CPC]?.value, currencyKey, "cpc"),
      applies: parseColumnData(d[METRICS_KEYS.APPLIES]?.value, currencyKey, "applies"),
      cpa: parseColumnData(d[METRICS_KEYS.CPA]?.value, currencyKey, "cpa"),
      cta: d[METRICS_KEYS.CTA]?.rendered,
      cph: parseColumnData(d[METRICS_KEYS.CPH]?.value, currencyKey, "cph"),
      hires: parseColumnData(d[METRICS_KEYS.HIRES]?.value, currencyKey, "hires"),
      status: d[METRICS_KEYS.STATUS]?.value,
      projectedSpend: parseColumnData(d[METRICS_KEYS.PROJECTED_SPEND]?.value, currencyKey, "spend"),
      pacing: d[METRICS_KEYS.PACING].rendered,
      campaignId: d[METRICS_KEYS.CAMPAIGN_ID]?.value,
      jobGroupId: d[METRICS_KEYS.JOB_GROUP_ID]?.value,
    }));
};
