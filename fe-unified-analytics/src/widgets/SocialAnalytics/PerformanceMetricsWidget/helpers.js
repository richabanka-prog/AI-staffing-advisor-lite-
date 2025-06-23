import { formatUAData } from "../../../utils/helpers";

export const COMMON_COLUMNS = [
  "spend",
  "budget",
  "projected spend",
  "media spend",
  "clicks",
  "CPC",
  "applies",
  "CPA",
  "Target CPA",
  "CTA %",
  "CTAS %",
  "hires",
  "CPH",
];

const parseColumnData = (value, currency, column) => {
  return formatUAData({ value, currency, column, placeholder: "-", type: "standard" })
}

export const parseMetricsData = (data, config, currencyKey) => {
  const METRICS_KEYS = {
    CAMPAIGN_NAME: "Campaign",
    IMPRESSIONS: "Impressions",
    CLICKS: "Clicks",
    CTR: "CTR",
    APPLIES: "Applies",
    HIRES: "Hires",
    CPA: "CPA",
    CPH: "CPH",
    CPM: "CPM",
    TOTAL_SPEND: "Total Spend",
  };
  return data.filter(
    (item) =>
      (item[METRICS_KEYS.STATUS] === "A" || item[METRICS_KEYS.STATUS] === "P") &&
      !!item[METRICS_KEYS.NAME]
  )
    .map((d) => ({
      campaignName: d[METRICS_KEYS.CAMPAIGN_NAME] || "N/A",
      impressions: parseColumnData(d[METRICS_KEYS.IMPRESSIONS], currencyKey, "impressions"),
      clicks: parseColumnData(d[METRICS_KEYS.CLICKS], currencyKey, "clicks"),
      ctr: parseColumnData(d[METRICS_KEYS.CTR], currencyKey, "ctr"),
      applies: parseColumnData(d[METRICS_KEYS.APPLIES], currencyKey, "applies"),
      hires: parseColumnData(d[METRICS_KEYS.HIRES], currencyKey, "hires"),
      cpa: parseColumnData(d[METRICS_KEYS.CPA], currencyKey, "cpa"),
      cph: parseColumnData(d[METRICS_KEYS.CPH], currencyKey, "cph"),
      cpm: parseColumnData(d[METRICS_KEYS.CPM], currencyKey, "cpm"),
      totalSpend: parseColumnData(d[METRICS_KEYS.TOTAL_SPEND], currencyKey, "spend"),
    }));
};
