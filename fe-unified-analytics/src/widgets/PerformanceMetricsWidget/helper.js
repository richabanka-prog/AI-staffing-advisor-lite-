import {
  formatNumber,
  formatNumberThousandSeparated,
} from "../../utils/helpers";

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

export const parseMetricsData = (data, currencyKey) => {
  return data
    .filter(
      (item) =>
        (item["status"].value === "A" || item["status"].value === "P") &&
        !!item["name"].value
    )
    .map((d) => ({
      name: d["name"].value || "N/A",
      budget: formatNumberThousandSeparated(d["budget"].value, currencyKey),
      spend: formatNumberThousandSeparated(
        d["view_combined_event.Spend"].value,
        currencyKey
      ),
      clicks: formatNumber(d["view_combined_event.Clicks"].value),
      cpc: formatNumberThousandSeparated(
        d["view_combined_event.CPC"].value,
        currencyKey
      ),
      applies: formatNumber(d["view_combined_event.Applies"].value),
      cpa: formatNumberThousandSeparated(
        d["view_combined_event.CPA"].value,
        currencyKey
      ),
      // cta: formatNumber(d["view_combined_event.CTA"].value),
      cta: d["view_combined_event.CTA"].rendered,
      cph: formatNumberThousandSeparated(
        d["view_combined_event.CPH"].value,
        currencyKey
      ),
      hires: formatNumber(d["view_combined_event.Hires"].value),
      status: d["status"].value,
      projectedSpend: formatNumberThousandSeparated(
        d["projected_spend"].value,
        currencyKey
      ),
      pacing: formatNumber(d["pacing"].value),
      campaignId: d["view_combined_event.campaignid"]?.value
    }));
};
