import {
  INSIGHT_WIDGETS,
  TABLE_WIDGET,
  SUMMARY_WIDGET,
  JOURNEY_FUNNEL_WIDGETS,
  DROP_OFF_WIDGETS,
  TIME_IN_STAGE_WIDGETS,
  TOTAL_AI_SAVINGS_WIDGET,
} from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const Journey = ({ setSelectedTab }) => {
  return (
    <ContentContainer>
      <InsightTitle>Summary</InsightTitle>
      {!!SUMMARY_WIDGET?.length &&
        SUMMARY_WIDGET.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index} minHeight={row[0]?.widgetPosition.height}>
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
              >
                <widget.Component
                  data={widget.data}
                  config={widget.config}
                  setSelectedTab={setSelectedTab}
                />
              </SkeletonContainer>
            ))}
          </Row>
        ))}
      <InsightTitle>Total AI Savings</InsightTitle>
      {!!TOTAL_AI_SAVINGS_WIDGET?.length &&
        TOTAL_AI_SAVINGS_WIDGET.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index} minHeight={"auto"}>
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
        {!!INSIGHT_WIDGETS?.length &&
          INSIGHT_WIDGETS.map((row, index) => (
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
      <InsightTitle>Candidate Journey Funnel</InsightTitle>
      <InsightsContainer>
        {!!JOURNEY_FUNNEL_WIDGETS?.length &&
          JOURNEY_FUNNEL_WIDGETS.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index}>
              {row.map((widget) => (
                <SkeletonContainer
                  style={{ width: widget.widgetPosition.width, flex: "1" }}
                  key={widget.widgetId}
                >
                  <widget.Component data={widget.data} config={widget.config} />
                </SkeletonContainer>
              ))}
            </Row>
          ))}
      </InsightsContainer>
      <InsightTitle>Drop-off Severity & AI vs. Manual</InsightTitle>
      {!!DROP_OFF_WIDGETS?.length &&
        DROP_OFF_WIDGETS.map((row, index) => (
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
      <InsightTitle>Time in Stage & Source Journey</InsightTitle>
      {!!TIME_IN_STAGE_WIDGETS?.length &&
        TIME_IN_STAGE_WIDGETS.map((row, index) => (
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
      <InsightTitle>Division Breakdown</InsightTitle>
      {!!TABLE_WIDGET?.length &&
        TABLE_WIDGET.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
              >
                <widget.Component data={widget.data} />
              </SkeletonContainer>
            ))}
          </Row>
        ))}
    </ContentContainer>
  );
};

export default Journey;
