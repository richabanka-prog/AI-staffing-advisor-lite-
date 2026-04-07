import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { downloadPredictiveAnalyticsTableReport } from "../../../../../apiHandlers/predictiveAnalytics";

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

export const buildPayload = ({ filters, insight, type, fields = [] }) => {
  return {
    filters: {
      insightId: insight.ID,
      orderParam: type.downloadKey,
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
    },
    ...(fields.length > 0 && { fields }),
  };
};

export const handleDownload = async ({
  formData,
  onClose,
  setIsDownloading,
  widgetId,
  filters,
  insight,
  type,
  fields = [],
}) => {
  try {
    setIsDownloading(true);
    const payload = buildPayload({
      filters,
      insight,
      type,
      fields,
    });

    const response = await downloadPredictiveAnalyticsTableReport(
      payload,
      widgetId,
      formData.fileFormat === "xlsx" ? "xlsx" : "csv"
    );

    const format = formData.fileFormat === "xlsx" ? "xlsx" : "csv";
    downloadCSV(response, formData.fileName, format);

    onClose();
  } catch (error) {
    console.error("Error downloading report:", error);
  } finally {
    setIsDownloading(false);
  }
};
