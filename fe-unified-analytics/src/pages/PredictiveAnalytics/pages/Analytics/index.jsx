import {
  AnalyticsContainer,
  Row,
  FirstRow,
  FirstRowCol0,
  FirstRowCol1,
  FirstRow00,
  SkeletonContainer,
} from "./styles";

import { WIDGETS } from "./helpers";
import { parseData } from "./dataParsers";

const Analytics = ({ filters }) => {
  return (
    <AnalyticsContainer>
      <FirstRow style={{ maxHeight: '800px' }}>
        <FirstRowCol0>
          <FirstRow00>
            {
              WIDGETS?.[0]?.slice(0, 2)?.map(widget => (
                <SkeletonContainer style={{ flex: widget.widgetPosition.width, maxHeight: '300px', minHeight: '300px' }} key={widget.widgetId}>
                  <widget.Component
                    data={parseData(widget.widgetId, filters)}
                    config={widget.config}
                  />
                </SkeletonContainer>
              ))
            }
          </FirstRow00>
          {
            WIDGETS?.[0]?.slice(2, 3)?.map(widget => (
              <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '300px' }} key={widget.widgetId}>
                <widget.Component
                  data={parseData(widget.widgetId, filters)}
                  config={widget.config}
                />
              </SkeletonContainer>
            ))
          }
        </FirstRowCol0>
        <FirstRowCol1 style={{ maxHeight: '800px' }}>
          {
            WIDGETS?.[0]?.slice(3)?.map(widget => (
              <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                <widget.Component
                  data={parseData(widget.widgetId, filters)}
                  config={widget.config}
                  onDetailedInsights={(data) => {
                    toggleDetailedInsights(true)
                    setDetailedInsightsData(data)
                  }}
                />
              </SkeletonContainer>
            ))
          }
        </FirstRowCol1>
      </FirstRow>
      {
        !!WIDGETS?.slice(1)?.length && WIDGETS.slice(1).map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {
              row.map(widget => (
                <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                  <widget.Component
                    data={parseData(widget.widgetId, filters)}
                    config={widget.config}
                  />
                </SkeletonContainer>
              ))
            }
          </Row>
        ))
      }
    </AnalyticsContainer>
  );
}

export default Analytics;