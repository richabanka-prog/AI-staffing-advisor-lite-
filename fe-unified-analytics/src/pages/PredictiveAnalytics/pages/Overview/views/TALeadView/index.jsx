import { useState, useMemo } from "react";
import {
  Row,
  TALeadViewContainer,
  SkeletonContainer,
  LoadingContainer,
  HealthTabsCard,
  HealthTabsHeader,
  HealthTab,
  HealthTabContent,
  ColumnsWrapper,
  LeftColumn,
  RightColumn,
} from "../../styles";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";
import TALeadV3FirstRow from "./components/V3FirstRow";

const QUICK_INSIGHTS_IDENTIFIER = "predictive_analytics_quick_insights";
const TIME_PROBABILITY_IDENTIFIER = "predictive_analytics_time_n_probability_trend";
const ORDER_HEALTH_IDENTIFIER = "predictive_analytics_job_health_distribution_by";
const REGION_HEALTH_IDENTIFIER = "predictive_analytics_region_health_distribution_by";

// Widget IDs rendered by the V3 first-row carousel — exclude them from the rest of the grid.
const V3_FIRST_ROW_IDS = [
  "predictive_analytics_orders_overview",
  "predictive_analytics_overview", // TA Lead Performance Overview
  TIME_PROBABILITY_IDENTIFIER,
];

// Match by exact base ID, or by base + "_" prefix (so suffixes like _pre_prod still match).
// Reject when a longer base ID is also a prefix — that means this widgetId belongs to the more
// specific identifier (e.g. `predictive_analytics_orders_overview` is NOT
// `predictive_analytics_overview` even though both share a common stem).
const PRIORITIZED_V3_IDS = [...V3_FIRST_ROW_IDS].sort((a, b) => b.length - a.length);
const isV3FirstRowWidget = (widgetId) => {
  if (!widgetId) return false;
  return V3_FIRST_ROW_IDS.some((baseId) => {
    if (widgetId === baseId) return true;
    if (!widgetId.startsWith(baseId + "_")) return false;
    // Reject if a longer base ID also matches.
    const longer = PRIORITIZED_V3_IDS.find(
      (other) => other !== baseId && other.length > baseId.length && widgetId.startsWith(other)
    );
    return !longer;
  });
};

const HEALTH_TABS = [
  { key: "order", title: "Order Health Distribution" },
  { key: "region", title: "Region Health Distribution" },
];

const TALeadView = ({
  widgets,
  loaders,
  widgetDataMap,
  configs,
  combinedFilters,
  handleFilterChange,
  onFilterChange,
  onDetailedInsights,
}) => {
  const [activeHealthTab, setActiveHealthTab] = useState(HEALTH_TABS[0].key);

  const Load = (flex = "1", key, styles = {}) => (
    <LoadingContainer style={{ flex, ...styles }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  );

  // ID-based widget lookups — positional indexing (widgets[0][0/1]) is fragile because the
  // BE response now ships predictive_analytics_orders_overview at row 0 col 0 alongside
  // predictive_analytics_region_health_distribution_by, shifting indices.
  const findWidgetById = (id) => {
    if (!widgets?.length) return null;
    for (const row of widgets) {
      const found = row?.find((w) => w.widgetId?.includes(id));
      if (found) return found;
    }
    return null;
  };

  const orderHealthWidget = useMemo(() => findWidgetById(ORDER_HEALTH_IDENTIFIER), [widgets]);
  const regionHealthWidget = useMemo(() => findWidgetById(REGION_HEALTH_IDENTIFIER), [widgets]);
  const quickInsightsWidget = useMemo(() => findWidgetById(QUICK_INSIGHTS_IDENTIFIER), [widgets]);

  const renderHealthWidget = (widget) => {
    if (!widget) return null;
    if (loaders[widget.widgetId]) {
      return (
        <LoadingContainer style={{ flex: 1, minHeight: "400px" }} key={widget.widgetId}>
          <WidgetLoader />
        </LoadingContainer>
      );
    }
    return (
      <HealthTabContent key={widget.widgetId}>
        <widget.Component
          data={widgetDataMap[widget.widgetId]}
          config={configs[widget.widgetId]}
          filters={
            !!widget?.buildFilterProps
              ? widget?.buildFilterProps({
                  filters: combinedFilters,
                  config: configs[widget.widgetId],
                })
              : null
          }
          onFilterChange={handleFilterChange}
          onGlobalFilterChange={onFilterChange}
        />
      </HealthTabContent>
    );
  };

  return (
    <TALeadViewContainer>
      <TALeadV3FirstRow
        widgetDataMap={widgetDataMap}
        loaders={loaders}
        filters={combinedFilters}
        onFilterChange={handleFilterChange}
      />
      {quickInsightsWidget && (
        <Row>
          {loaders[quickInsightsWidget.widgetId] ? (
            Load(1, quickInsightsWidget.widgetId, { minHeight: "200px" })
          ) : (
            <SkeletonContainer
              style={{ flex: 1, minHeight: "auto" }}
              key={quickInsightsWidget.widgetId}
            >
              <quickInsightsWidget.Component
                data={widgetDataMap[quickInsightsWidget.widgetId]}
                config={configs[quickInsightsWidget.widgetId]}
                onDetailedInsights={onDetailedInsights}
              />
            </SkeletonContainer>
          )}
        </Row>
      )}
      <ColumnsWrapper>
        <LeftColumn>
          {widgets?.[1]
            ?.filter(
              (w) =>
                w.Component &&
                !w.widgetId?.includes(QUICK_INSIGHTS_IDENTIFIER) &&
                !w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER)
            )
            ?.map((widget) =>
              loaders[widget.widgetId] ? (
                Load(1, widget.widgetId, { minHeight: "520px" })
              ) : (
                <SkeletonContainer style={{ maxHeight: "520px" }} key={widget.widgetId}>
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={
                      !!widget?.buildFilterProps
                        ? widget?.buildFilterProps({
                            filters: combinedFilters,
                            config: configs[widget.widgetId],
                          })
                        : null
                    }
                    onFilterChange={handleFilterChange}
                    onGlobalFilterChange={onFilterChange}
                    onDetailedInsights={onDetailedInsights}
                  />
                </SkeletonContainer>
              )
            )}
          {widgets?.[2]
            ?.filter((w) => w.Component && !w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER))
            ?.map((widget) =>
              loaders[widget.widgetId] ? (
                Load(1, widget.widgetId, { minHeight: "488px" })
              ) : (
                <SkeletonContainer
                  style={{ maxHeight: "488px", overflowY: "auto" }}
                  key={widget.widgetId}
                >
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={
                      !!widget?.buildFilterProps
                        ? widget?.buildFilterProps({
                            filters: combinedFilters,
                            config: configs[widget.widgetId],
                          })
                        : null
                    }
                    onFilterChange={handleFilterChange}
                    onGlobalFilterChange={onFilterChange}
                  />
                </SkeletonContainer>
              )
            )}
          <HealthTabsCard>
            <HealthTabsHeader>
              {HEALTH_TABS.map((tab) => (
                <HealthTab
                  key={tab.key}
                  isActive={activeHealthTab === tab.key}
                  onClick={() => setActiveHealthTab(tab.key)}
                >
                  {tab.title}
                </HealthTab>
              ))}
            </HealthTabsHeader>
            {activeHealthTab === "order" && renderHealthWidget(orderHealthWidget)}
            {activeHealthTab === "region" && renderHealthWidget(regionHealthWidget)}
          </HealthTabsCard>
        </LeftColumn>
        <RightColumn>
          {widgets?.[0]
            // RightColumn renders any row-0 widget that isn't the V3 first-row trio (rendered above
            // by TALeadV3FirstRow), the health tabs widgets (rendered in HealthTabsCard), or
            // QuickInsights (rendered in its own row).
            ?.filter(
              (w) =>
                w.Component &&
                !isV3FirstRowWidget(w.widgetId) &&
                !w.widgetId?.includes(ORDER_HEALTH_IDENTIFIER) &&
                !w.widgetId?.includes(REGION_HEALTH_IDENTIFIER) &&
                !w.widgetId?.includes(QUICK_INSIGHTS_IDENTIFIER)
            )
            ?.map((widget) =>
              loaders[widget.widgetId] ? (
                Load(1, widget.widgetId, { height: "100%" })
              ) : (
                <SkeletonContainer style={{ flex: 1, maxHeight: "1100px" }} key={widget.widgetId}>
                  <widget.Component
                    data={widgetDataMap[widget.widgetId]}
                    config={configs[widget.widgetId]}
                    filters={
                      !!widget?.buildFilterProps
                        ? widget?.buildFilterProps({
                            filters: combinedFilters,
                            config: configs[widget.widgetId],
                          })
                        : null
                    }
                    onFilterChange={handleFilterChange}
                    onGlobalFilterChange={onFilterChange}
                  />
                </SkeletonContainer>
              )
            )}
        </RightColumn>
      </ColumnsWrapper>
    </TALeadViewContainer>
  );
};

export default TALeadView;
