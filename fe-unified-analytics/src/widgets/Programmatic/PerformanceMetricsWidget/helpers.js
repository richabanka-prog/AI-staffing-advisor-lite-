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
  return formatUAData({ value, currency, column, placeholder: "-", type: "standard" });
};

export const parseMetricsData = (data, config, currencyKey) => {
  const METRICS_KEYS = {
    STATUS: "Status",
    NAME: "Entity",
    BUDGET: "Budget",
    SPEND: "Spend",
    MEDIA_SPEND: "Media Spend",
    CLICKS: "Clicks",
    CPC: "CPC",
    APPLIES: "Applies",
    CPA: "CPA",
    TARGET_CPA: "Target CPA",
    CTA: "CTA (%)",
    CPH: "CPH",
    HIRES: "Hires",
    PROJECTED_SPEND: "Projected Spend",
    PACING: "Pacing",
    CAMPAIGN_ID: "Campaign ID",
    JOB_GROUP_ID: "Job Group ID",
    ENTITY_ID: "Entity ID",
    FISCAL_WEEK: "Fiscal Week",
    APPLY_STARTS: "Apply Starts",
    CPAS: "CPAS",
    CTAS: "CTAS (%)",
  };

  const lastItem = data[data.length - 1];
  const isTotalRow = lastItem && !lastItem[METRICS_KEYS.STATUS] && !lastItem[METRICS_KEYS.NAME];

  const entityRows = data.filter(
    (item) =>
      (item[METRICS_KEYS.STATUS] === "A" || item[METRICS_KEYS.STATUS] === "P") &&
      !!item[METRICS_KEYS.NAME]
  );

  const mapRow = (d, index) => ({
      id: d[METRICS_KEYS.ENTITY_ID] || `row-${index}`,
      status: d[METRICS_KEYS.STATUS],
      name: d[METRICS_KEYS.NAME] || "N/A",
      budget: parseColumnData(d[METRICS_KEYS.BUDGET], currencyKey, "spend"),
      spend: parseColumnData(d[METRICS_KEYS.SPEND], currencyKey, "spend"),
      mediaSpend: parseColumnData(d[METRICS_KEYS.MEDIA_SPEND], currencyKey, "spend"),
      clicks: parseColumnData(d[METRICS_KEYS.CLICKS], currencyKey, "clicks"),
      cpc: parseColumnData(d[METRICS_KEYS.CPC], currencyKey, "cpc"),
      applies: parseColumnData(d[METRICS_KEYS.APPLIES], currencyKey, "applies"),
      cpa: parseColumnData(d[METRICS_KEYS.CPA], currencyKey, "cpa"),
      targetCpa: parseColumnData(d[METRICS_KEYS.TARGET_CPA], currencyKey, "cpa"),
      cta: d[METRICS_KEYS.CTA],
      cph: parseColumnData(d[METRICS_KEYS.CPH], currencyKey, "cph"),
      hires: parseColumnData(d[METRICS_KEYS.HIRES], currencyKey, "hires"),
      projectedSpend: parseColumnData(d[METRICS_KEYS.PROJECTED_SPEND], currencyKey, "spend"),
      pacing: d[METRICS_KEYS.PACING],
      campaignId: d[METRICS_KEYS.CAMPAIGN_ID],
      jobGroupId: d[METRICS_KEYS.JOB_GROUP_ID],
      entityId: d[METRICS_KEYS.ENTITY_ID],
      fiscalWeek: d[METRICS_KEYS.FISCAL_WEEK],
      applyStarts: parseColumnData(d[METRICS_KEYS.APPLY_STARTS], currencyKey, "clicks"),
      cpas: parseColumnData(d[METRICS_KEYS.CPAS], currencyKey, "cpa"),
      ctas: d[METRICS_KEYS.CTAS],
  });

  const parsed = entityRows.map(mapRow);
  if (isTotalRow) parsed.push(mapRow(lastItem, parsed.length));
  return parsed;
};
