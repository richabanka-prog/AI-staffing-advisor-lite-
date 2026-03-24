import {
  SUMMARY_WIDGET,
  INSIGHT_WIDGETS,
  MESSAGING_FUNNEL_WIDGETS,
  TABLE_WIDGET,
  BOT_VS_RECRUITER_WIDGETS,
  CHANNEL_COMPARISON_WIDGETS,
  SEND_TIME_AND_OPT_OUT_WIDGETS,
  CHANNEL_METRICS_WIDGETS,
  KNOWLEDGE_BASE_COVERAGE_WIDGETS,
  TEMPLATE_PERFORMANCE_WIDGETS,
} from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const Messaging = ({ setSelectedTab }) => {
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
      <InsightTitle>Channel Metrics</InsightTitle>
      <InsightsContainer>
        {!!CHANNEL_METRICS_WIDGETS?.length &&
          CHANNEL_METRICS_WIDGETS.map((row, index) => (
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
      {/* <InsightTitle>Messaging Funnel</InsightTitle>
      <InsightsContainer>
        {!!MESSAGING_FUNNEL_WIDGETS?.length &&
          MESSAGING_FUNNEL_WIDGETS.map((row, index) => (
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
      </InsightsContainer> */}
      <InsightTitle>Bot vs Recruiter</InsightTitle>
      <InsightsContainer>
        {!!BOT_VS_RECRUITER_WIDGETS?.length &&
          BOT_VS_RECRUITER_WIDGETS.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index} style={{ maxHeight: "100%" }}>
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
      <InsightTitle>Channel Performance Comparison</InsightTitle>
      <InsightsContainer>
        {!!CHANNEL_COMPARISON_WIDGETS?.length &&
          CHANNEL_COMPARISON_WIDGETS.map((row, index) => (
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
      <InsightTitle>Template Performance</InsightTitle>
      <InsightsContainer>
        {!!TEMPLATE_PERFORMANCE_WIDGETS?.length &&
          TEMPLATE_PERFORMANCE_WIDGETS.map((row, index) => (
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
      <InsightTitle>Knowledge base coverage</InsightTitle>
      {!!KNOWLEDGE_BASE_COVERAGE_WIDGETS?.length &&
        KNOWLEDGE_BASE_COVERAGE_WIDGETS.map((row, index) => (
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
      <InsightTitle>Send Time & Opt-outs</InsightTitle>
      <InsightsContainer>
        {!!SEND_TIME_AND_OPT_OUT_WIDGETS?.length &&
          SEND_TIME_AND_OPT_OUT_WIDGETS.map((row, index) => (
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
      <InsightTitle>Recruiter Breakdown</InsightTitle>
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

export default Messaging;
