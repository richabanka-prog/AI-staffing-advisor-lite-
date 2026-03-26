import { GLOBAL_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import {
  JOB_AGGREGATED_ENTITY_ID_KEY,
  JOB_AGGREGATED_ORIGINAL_JOBS_SCORE_KEY,
  JOB_AGGREGATED_TOTAL_JOBS_KEY,
  JOB_INSIGHTS_JOB_NAME_KEY,
  JOB_INSIGHTS_JOB_SCORE_KEY,
} from "./constants";

export const JOB_QUALITY_WIDGET_IDENTIFIER = "quality_of_jobs";
export const JOB_QUALITY_JOBS_AGGREGATED_WIDGET_IDENTIFIER =
  "quality_of_jobs_detailed_insights_entity_wise";
export const JOB_QUALITY_SCORE_WIDGET_IDENTIFIER = "quality_of_jobs_detailed_insights_graph";
export const JOB_QUALITY_JOB_INSIGHTS_WIDGET_IDENTIFIER =
  "quality_of_jobs_detailed_insights_content_wise_score";

const ADDITIONAL_FILTERS = [{ globalKey: "groupFilter", localKey: "entityFilter" }];

export const parseJobsAggregated = (data, type) => {
  return {
    title: data[type],
    label: data[JOB_AGGREGATED_TOTAL_JOBS_KEY],
    score: `${parseInt(data?.[JOB_AGGREGATED_ORIGINAL_JOBS_SCORE_KEY] * 100)}%`,
    entityId: data[JOB_AGGREGATED_ENTITY_ID_KEY],
  };
};

export const parseJobInsights = (data) => {
  const jobInsights = data.map((item) => ({
    parameter: item[JOB_INSIGHTS_JOB_NAME_KEY],
    score: item[JOB_INSIGHTS_JOB_SCORE_KEY],
  }));

  return jobInsights;
};

export const getWidgetId = ({ widgets, widgetId }) => {
  if (!widgets?.length) return "";
  const mainWidget = widgets?.find((item) =>
    item.widgetId.startsWith(JOB_QUALITY_WIDGET_IDENTIFIER)
  );
  const widgetList = mainWidget?.detailedInsights || [];
  const id = widgetList.find((item) => item.widgetId.startsWith(widgetId))?.widgetId;
  return id;
};

export const buildPayload = ({ filters, widgetId, widgets, addAdditionalFilters = false }) => {
  if (!filters) return null;

  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey;
  const keys = [...Object.values(GLOBAL_FILTER_KEYS), "useOldNewTable"];

  const filterMap = keys.reduce((acc, key) => {
    if (filtersWithoutDb[key]) {
      acc[key] = filtersWithoutDb[key];
    }
    return acc;
  }, {});

  if (addAdditionalFilters) {
    ADDITIONAL_FILTERS.forEach((item) => {
      if (filters[item.globalKey]) {
        filterMap[item.localKey] = filters[item.globalKey];
      }
    });
  }

  const payload = { filters: filterMap };

  const widgetIdentifier = getWidgetId({ widgets, widgetId });

  const queryKey = [widgetIdentifier, filters];

  return {
    queryKey,
    payload,
    apiIdentifier: widgetIdentifier,
    enabled: true,
    productId,
  };
};
