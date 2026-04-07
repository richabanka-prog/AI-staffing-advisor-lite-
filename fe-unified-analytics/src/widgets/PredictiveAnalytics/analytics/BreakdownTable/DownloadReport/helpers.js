import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../constants/AppConstants";
import { downloadPredictiveAnalyticsTableReport } from "../../../../../apiHandlers/predictiveAnalytics";
import Mixpanel from "../../../../../services/MixPanel";

export const downloadCSV = async (csvData, selectedTab, format) => {
  const href = window.URL.createObjectURL(csvData.data);
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `${selectedTab} report ${getCurrentFormattedDate()}.${format}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const getCurrentFormattedDate = () => {
  const currentDate = new Date();
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const day = String(currentDate.getDate()).padStart(2, "0");
  const month = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  return `${day}-${month}-${year}`;
};

export const buildPayload = ({
  filters,
  advancedFilters,
  isFiltersApplied,
  advancedFilterOptions,
  fields = [],
}) => {
  let keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.field),
  ];

  if (!isFiltersApplied) {
    keys = keys.filter((key) => !advancedFilters?.some((item) => item.key === key));
  }

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key];
    }
    return acc;
  }, {});

  return {
    filters: filterMap,
    ...(fields.length > 0 && { fields }),
  };
};

export const handleDownload = async ({
  filters,
  advancedFilters,
  advancedFiltersOptions,
  formData,
  onClose,
  setIsDownloading,
  widgetId,
  fields = [],
}) => {
  try {
    setIsDownloading(true);
    const payload = buildPayload({
      filters,
      advancedFilters,
      isFiltersApplied: formData.dataSelection === "appliedFilters",
      advancedFilterOptions:
        formData.dataSelection === "appliedFilters" ? advancedFiltersOptions : [],
      fields,
    });

    const format = formData.fileFormat === "xlsx" ? "xlsx" : "csv";
    const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey;
    const response = await downloadPredictiveAnalyticsTableReport(
      payload,
      widgetId,
      format,
      productId
    );

    downloadCSV(response, formData.fileName, format);
    Mixpanel.trackEvent("PA Orders Report Downloaded");
    onClose();
  } catch (error) {
    console.error("Error downloading report:", error);
  } finally {
    setIsDownloading(false);
  }
};
