import { EVENTS_INSIGHT_WIDGETS, EVENTS_TABLE_WIDGETS, EVENTS_WIDGETS } from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const EventsPage = ({ setSelectedTab, setScrollToBottom }) => {
  return (
    <ContentContainer>
      {!!EVENTS_WIDGETS?.length &&
        EVENTS_WIDGETS.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
              >
                <widget.Component data={widget.data} config={widget.config} />
              </SkeletonContainer>
            ))}
          </Row>
        ))}
      <InsightTitle>Insights</InsightTitle>
      <InsightsContainer>
        {!!EVENTS_INSIGHT_WIDGETS?.length &&
          EVENTS_INSIGHT_WIDGETS.map((row, index) => (
            <InsightRow key={row[0]?.widgetId} index={index}>
              {row.map((widget) => (
                <SkeletonContainer
                  style={{ width: widget.widgetPosition.width }}
                  key={widget.widgetId}
                >
                  <widget.Component data={widget.data} config={widget.config} />
                </SkeletonContainer>
              ))}
            </InsightRow>
          ))}
      </InsightsContainer>
      {!!EVENTS_TABLE_WIDGETS?.length &&
        EVENTS_TABLE_WIDGETS.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
              >
                <widget.Component
                  data={widget.data}
                  setScrollToBottom={setScrollToBottom}
                  setSelectedTab={setSelectedTab}
                />
              </SkeletonContainer>
            ))}
          </Row>
        ))}
    </ContentContainer>
  );
};

export default EventsPage;
