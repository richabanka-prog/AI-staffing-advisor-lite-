import React, { useState } from "react";
import {
  Section,
  SectionHeader,
  SectionBody,
  Subtitle,
  TabsContainer,
  Tab,
} from "./styles";

import Title from "../../../../../components/common/Title";
import ClickableProgressBarList from "../../../../../widgets/PredictiveAnalytics/detailedInsights/ClickableProgressBarList";

import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../../constants/AppConstants"
// Tabbed Section Component for merged entity/category views
const TabbedProgressSection = ({
  tag,
  entityData,
  categoryData,
  entityLabel,
  onSearchTableTextChange,
  setShouldScrollToTable,
}) => {
  const [activeTab, setActiveTab] = useState("entity");
  const helperText =
    tag === "Funnel Bottleneck"
      ? "Click on a category to see its orders details below"
      : `Click on a ${activeTab === "entity" ? entityLabel : "category"} to see its orders details below`;

  return (
    <Section>
      <SectionHeader>
        {/* <Title text={`${tag} orders by`} /> */}
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 500,
            lineHeight: "24px",
            color: "#1A202C",
          }}
        >
          {`${tag} orders by`}
        </Typography>
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "20px",
            color: "#718096",
          }}
        >
          {helperText}
        </Typography>
        {/* <Subtitle>
          Click on a {activeTab === "entity" ? entityLabel : "category"} to see
          its orders details below
        </Subtitle> */}
      </SectionHeader>
      <TabsContainer>
        <Tab
          active={activeTab === "entity"}
          onClick={() => setActiveTab("entity")}
        >
          {entityLabel === "cost centers" ? "Cost Centers" : "Client"}
        </Tab>
        <Tab
          active={activeTab === "category"}
          onClick={() => setActiveTab("category")}
        >
          Categories
        </Tab>
      </TabsContainer>
      <SectionBody
        length={
          activeTab === "entity" ? entityData?.length : categoryData?.length
        }
      >
        <ClickableProgressBarList
          data={activeTab === "entity" ? entityData : categoryData}
          onSearchTableTextChange={onSearchTableTextChange}
          setShouldScrollToTable={setShouldScrollToTable}
        />
      </SectionBody>
    </Section>
  );
};

export { TabbedProgressSection };

import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";
import {
  QUICK_WINS_CONFIG_MAP,
  RISK_CONFIG_MAP,
  WITHDRAWAL_CONFIG_MAP,
  FUNNEL_BOTTLENECK_CONFIG_MAP,
  RECRUITER_OVERLOAD_CONFIG_MAP,
  TIMELINE_CONFIG_MAP,
} from "./apiBuilders";
import { Typography } from "@mui/material";

// Helper to safely parse JSON that may contain NaN, single quotes (Python-style), or double-escaped quotes
const safeJsonParse = (jsonString, fallback = {}) => {
  if (!jsonString || typeof jsonString !== "string") {
    return fallback;
  }
  try {
    return JSON.parse(jsonString);
  } catch {
    try {
      let sanitized = jsonString;
      sanitized = sanitized.replace(/:\s*NaN/g, ": null");
      if (sanitized.includes('""')) {
        sanitized = sanitized.replace(/""/g, '"');
      }
      if (sanitized.startsWith("[") && sanitized.includes("'")) {
        sanitized = sanitized.replace(/'/g, '"');
      }
      return JSON.parse(sanitized);
    } catch {
      return fallback;
    }
  }
};

export const WIDGETS_CONFIG_MAP = {
  "Quick Win": QUICK_WINS_CONFIG_MAP,
  Risk: RISK_CONFIG_MAP,
  Withdrawal: WITHDRAWAL_CONFIG_MAP,
  "Funnel Bottleneck": FUNNEL_BOTTLENECK_CONFIG_MAP,
  "Recruiter Overload": RECRUITER_OVERLOAD_CONFIG_MAP,
  Timeline: TIMELINE_CONFIG_MAP,
};

export const getOverviewWidget = ({ dashboards, insight }) => {
  const tag = JSON.parse(insight.Tags)?.[0]
  const detailedInsightsWidget = dashboards?.find(dashboard => dashboard.widgetId.startsWith(WIDGETS_CONFIG_MAP[tag].identifierKey))
  return {
    ...detailedInsightsWidget,
    ...WIDGETS_CONFIG_MAP[tag],
    config:
      WIDGETS_CONFIG_MAP[tag]?.config ||
      WIDGETS_CONFIG_MAP[tag].getConfig(insight),
  };
};

export const getTimelineWidget = ({ dashboards }) => {
  const timelineWidget = dashboards?.find(dashboard => dashboard.widgetId.startsWith(WIDGETS_CONFIG_MAP["Timeline"].identifierKey))
  return {
    ...timelineWidget,
    ...WIDGETS_CONFIG_MAP["Timeline"],
    config: WIDGETS_CONFIG_MAP["Timeline"]?.config,
  };
};

export const buildPayload = ({
  filters,
  widgetId
}) => {
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey
  const queryKey = [widgetId, filters]
  const payload = { filters }
  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: !!filters?.insightId && !!filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    productId,
  }
}

export const constructEntityProgressBarList = ({ insight }) => {
  if (!insight) return [];
  const key =
    insight?.Category === "client"
      ? "Cost Center Order Map"
      : "Client Order Map";
  const entities = safeJsonParse(insight[key], {});
  const total = Object.values(entities).reduce((acc, curr) => acc + curr, 0);

  if (total === 0) return [];

  const progressBarList = Object.keys(entities).map((entity) => ({
    name: entity.toLocaleLowerCase(),
    value: (entities[entity] / total) * 100,
    displayValue: entities[entity],
    color: "#3D5AFE",
  }));

  return progressBarList.sort((a, b) => b.value - a.value);
};

export const constructCategoriesProgressBarList = ({ insight }) => {
  if (!insight) return [];
  const categories = safeJsonParse(insight["Job Categories Affeted"], {});
  const total = Object.values(categories).reduce((acc, curr) => acc + curr, 0);

  if (total === 0) return [];

  const progressBarList = Object.keys(categories).map((category) => ({
    name: category,
    value: (categories[category] / total) * 100,
    displayValue: categories[category],
    color: "#3D5AFE",
  }));

  return progressBarList.sort((a, b) => b.value - a.value);
};

export const constructSections = ({
  insight,
  onSearchTableTextChange,
  setShouldScrollToTable,
}) => {
  if (!insight) return [];
  const tag = insight.tag;
  const category = insight?.Category;
  const entityLabel = category === "client" ? "cost centers" : "clients";

  const entityProgressBarList = constructEntityProgressBarList({ insight });
  const jobCategoriesProgressList = constructCategoriesProgressBarList({
    insight,
  });

  // Return single tabbed section that combines entity and category views
  const tabbedSection = (
    <TabbedProgressSection
      key="tabbed-section"
      tag={tag}
      entityData={entityProgressBarList}
      categoryData={jobCategoriesProgressList}
      entityLabel={entityLabel}
      onSearchTableTextChange={onSearchTableTextChange}
      setShouldScrollToTable={setShouldScrollToTable}
    />
  );

  return [tabbedSection];
};
