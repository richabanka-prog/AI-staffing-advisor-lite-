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

const QUICK_INSIGHTS_IDENTIFIER = "predictive_analytics_quick_insights";
const TIME_PROBABILITY_IDENTIFIER = "predictive_analytics_time_n_probability_trend";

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

  const orderHealthWidget = widgets?.[0]?.[0];
  const regionHealthWidget = widgets?.[0]?.[1];

  const quickInsightsWidget = useMemo(() => {
    if (!widgets?.length) return null;
    for (const row of widgets) {
      const found = row?.find((w) => w.widgetId?.includes(QUICK_INSIGHTS_IDENTIFIER));
      if (found) return found;
    }
    return null;
  }, [widgets]);

  const timeProbabilityWidget = useMemo(() => {
    if (!widgets?.length) return null;
    for (const row of widgets) {
      const found = row?.find((w) => w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER));
      if (found) return found;
    }
    return null;
  }, [widgets]);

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
        <Row>
          {widgets?.[0]?.slice(2, 3)?.filter(w => w.Component)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(3, widget.widgetId, { minHeight: "200px" })
            ) : (
              <SkeletonContainer
                style={{ flex: 3, minHeight: "200px" }}
                key={widget.widgetId}
              >
                <widget.Component
                  data={widgetDataMap[widget.widgetId]}
                  config={configs[widget.widgetId]}
                />
              </SkeletonContainer>
            )
          )}
          {timeProbabilityWidget && (
            loaders[timeProbabilityWidget.widgetId] ? (
              Load(2, timeProbabilityWidget.widgetId, { minHeight: "200px" })
            ) : (
              <SkeletonContainer
                style={{ flex: 2, minHeight: "200px" }}
                key={timeProbabilityWidget.widgetId}
              >
                <timeProbabilityWidget.Component
                  data={widgetDataMap[timeProbabilityWidget.widgetId]}
                  config={configs[timeProbabilityWidget.widgetId]}
                />
              </SkeletonContainer>
            )
          )}
        </Row>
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
            {widgets?.[1]?.filter((w) => w.Component && !w.widgetId?.includes(QUICK_INSIGHTS_IDENTIFIER) && !w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER))?.map((widget) =>
              loaders[widget.widgetId] ? (
                Load(1, widget.widgetId, { minHeight: "520px" })
              ) : (
                <SkeletonContainer
                  style={{ maxHeight: "520px" }}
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
                    onDetailedInsights={onDetailedInsights}
                  />
                </SkeletonContainer>
              )
            )}
            {widgets?.[2]?.filter((w) => w.Component && !w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER))?.map((widget) =>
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
            {widgets?.[0]?.slice(3)?.filter((w) => w.Component && !w.widgetId?.includes(TIME_PROBABILITY_IDENTIFIER))?.map((widget) =>
              loaders[widget.widgetId] ? (
                Load(1, widget.widgetId, { height: "100%" })
              ) : (
                <SkeletonContainer
                  style={{ flex: 1,maxHeight: "1100px" }}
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
          </RightColumn>
        </ColumnsWrapper>
    </TALeadViewContainer>
  );
};

export default TALeadView;

