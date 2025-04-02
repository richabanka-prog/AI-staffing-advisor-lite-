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

export const parseMetricsData = (data, config, currencyKey) => {
  const METRICS_KEYS = {
    NAME: `${config?.view}.entity`,
    BUDGET: `${config?.view}.budget`,
    SPEND: `${config?.view}.spend_converted`,
    MEDIA_SPEND: `${config?.view}.media_spend`,
    CLICKS: `${config?.view}.clicks`,
    CPC: `${config?.view}.CPC`,
    APPLIES: `${config?.view}.applies`,
    CPA: `${config?.view}.CPA`,
    TARGET_CPA: `${config?.view}.cpa_target`,
    CTA: `${config?.view}.CTA`,
    CPH: `${config?.view}.CPH`,
    HIRES: `${config?.view}.hires`,
    STATUS: `${config?.view}.status`,
    PROJECTED_SPEND: `${config?.view}.projected_spend`,
    PACING: `${config?.view}.pacing`,
    CAMPAIGN_ID: `${config?.view}.campaignid`,
    JOB_GROUP_ID: `${config?.view}.jobgroupid`,
    ENTITY_ID: `${config?.view}.entity_id`,
    FISCAL_WEEK: `${config?.view}.fiscal_week`,
    APPLY_STARTS: `${config?.view}.apply_starts`,
    CPAS: `${config?.view}.CPAS`,
    CTAS: `${config?.view}.CTAS`,
  };
  return data.filter(
    (item) =>
      (item[METRICS_KEYS.STATUS]?.value === "A" || item[METRICS_KEYS.STATUS]?.value === "P") &&
      !!item[METRICS_KEYS.NAME]?.value
  )
    .map((d) => ({
      name: d[METRICS_KEYS.NAME]?.value || "N/A",
      budget: parseColumnData(d[METRICS_KEYS.BUDGET]?.value, currencyKey, "spend"),
      spend: parseColumnData(d[METRICS_KEYS.SPEND]?.value, currencyKey, "spend"),
      mediaSpend: parseColumnData(d[METRICS_KEYS.MEDIA_SPEND]?.value, currencyKey, "spend"),
      clicks: parseColumnData(d[METRICS_KEYS.CLICKS]?.value, currencyKey, "clicks"),
      cpc: parseColumnData(d[METRICS_KEYS.CPC]?.value, currencyKey, "cpc"),
      applies: parseColumnData(d[METRICS_KEYS.APPLIES]?.value, currencyKey, "applies"),
      cpa: parseColumnData(d[METRICS_KEYS.CPA]?.value, currencyKey, "cpa"),
      targetCpa: parseColumnData(d[METRICS_KEYS.TARGET_CPA]?.value, currencyKey, "cpa"),
      cta: d[METRICS_KEYS.CTA]?.rendered,
      cph: parseColumnData(d[METRICS_KEYS.CPH]?.value, currencyKey, "cph"),
      hires: parseColumnData(d[METRICS_KEYS.HIRES]?.value, currencyKey, "hires"),
      status: d[METRICS_KEYS.STATUS]?.value,
      projectedSpend: parseColumnData(d[METRICS_KEYS.PROJECTED_SPEND]?.value, currencyKey, "spend"),
      pacing: d[METRICS_KEYS.PACING].rendered,
      campaignId: d[METRICS_KEYS.CAMPAIGN_ID]?.value,
      jobGroupId: d[METRICS_KEYS.JOB_GROUP_ID]?.value,
      entityId: d[METRICS_KEYS.ENTITY_ID]?.value,
      fiscalWeek: d[METRICS_KEYS.FISCAL_WEEK]?.value,
      applyStarts: parseColumnData(d[METRICS_KEYS.APPLY_STARTS]?.value, currencyKey, "clicks"),
      cpas: parseColumnData(d[METRICS_KEYS.CPAS]?.value, currencyKey, "cpa"),
      ctas: d[METRICS_KEYS.CTAS]?.rendered,
    }));
};
