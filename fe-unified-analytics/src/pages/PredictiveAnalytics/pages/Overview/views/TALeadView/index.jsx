import { useMemo } from "react";
import {
  Row,
  FirstRow,
  Col0,
  Col1,
  SkeletonContainer,
  LoadingContainer,
} from "../../styles";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";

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
  const Load = (flex = "1", key, styles = {}) => (
    <LoadingContainer style={{ flex, ...styles }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  );

  return (
    <>
      <Col0 style={{ maxHeight: "calc(155vh + 5rem)" }}>
        <Row>
          {widgets?.[0]?.slice(2, 3)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "200px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, minHeight: "200px" }}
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
        <Row>
          {widgets?.[0]?.slice(3, 4)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "150px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, minHeight: "150px" }}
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
        <Row>
          {widgets?.[2]?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "300px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, height: "488px", overflowY: "auto" }}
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
          {widgets?.[0]?.slice(1, 2)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "600px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, minHeight: "500px" }}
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
          {widgets?.[0]?.slice(0, 1)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { minHeight: "600px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, minHeight: "500px" }}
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
      </Col0>
      <Col1>
        <Row>
          {widgets?.[1]?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { height: "980px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, height: "980px", overflowY: "auto" }}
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
          {widgets?.[0]?.slice(4)?.map((widget) =>
            loaders[widget.widgetId] ? (
              Load(widget.widgetPosition.width, widget.widgetId, { height: "980px" })
            ) : (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width, height: "980px", overflowY: "auto" }}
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
      </Col1>
    </>
  );
};

export default TALeadView;

