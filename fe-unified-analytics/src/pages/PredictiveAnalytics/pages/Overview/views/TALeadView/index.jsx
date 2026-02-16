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
} from "../../styles";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

const QUICK_INSIGHTS_IDENTIFIER = "predictive_analytics_quick_insights";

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
          {widgets?.[0]?.slice(2, 3)?.map((widget) =>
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
          {widgets?.[3]?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(2, widget.widgetId, { minHeight: "200px" })
            ) : (
              <SkeletonContainer
                style={{ flex: 2, minHeight: "200px" }}
                key={widget.widgetId}
              >
                <widget.Component
                  data={widgetDataMap[widget.widgetId]}
                  config={configs[widget.widgetId]}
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
        <Row>
          {widgets?.[1]?.filter((w) => !w.widgetId?.includes(QUICK_INSIGHTS_IDENTIFIER))?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { height: "500px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, maxHeight: "950px" }}
                key={widget.widgetId}
              >
                <widget.Component
                  data={widgetDataMap[widget.widgetId]}
                  config={configs[widget.widgetId]}
                  onDetailedInsights={onDetailedInsights}
                />
              </SkeletonContainer>
            )
          )}
        </Row>
        <Row>
          {widgets?.[2]?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "488px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, maxHeight: "488px", overflowY: "auto" }}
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
        </Row>
        <Row>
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
        </Row>
        <Row>
          {widgets?.[0]?.slice(3)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { height: "500px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, maxHeight: "950px" }}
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
        </Row>
    </TALeadViewContainer>
  );
};

export default TALeadView;

