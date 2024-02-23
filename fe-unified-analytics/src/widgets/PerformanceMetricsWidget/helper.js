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
  NAME: "entity_performance.entity",
  BUDGET: "entity_performance.budget",
  SPEND: "entity_performance.spend_converted",
  CLICKS: "entity_performance.clicks",
  CPC: "entity_performance.CPC",
  APPLIES: "entity_performance.applies",
  CPA: "entity_performance.CPA",
  CTA: "entity_performance.CTA",
  CPH: "entity_performance.CPH",
  HIRES: "entity_performance.hires",
  STATUS: "entity_performance.status",
  PROJECTED_SPEND: "entity_performance.projected_spend",
  PACING: "entity_performance.pacing",
  CAMPAIGN_ID: "entity_performance.campaignid",
  JOB_GROUP_ID: "entity_performance.jobgroupid",
  ENTITY_ID: "entity_performance.entity_id"
};

export const parseMetricsData = (data, currencyKey) => {
  return data
    .filter(
      (item) =>
        (item[METRICS_KEYS.STATUS]?.value === "A" || item[METRICS_KEYS.STATUS]?.value === "P") &&
        !!item[METRICS_KEYS.NAME]?.value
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
      entityId: d[METRICS_KEYS.ENTITY_ID]?.value,
    }));
};
