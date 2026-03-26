import {
  INSIGHT_WIDGETS,
  TABLE_WIDGET,
  SUMMARY_WIDGET,
  SCHEDULING_FUNNEL_WIDGETS,
  EFFICIENCY_WIDGETS,
  OUTCOMES_SLOTS_WIDGETS,
  ADOPTION_AND_SHOW_RATE_WIDGETS,
} from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const Scheduling = ({ setSelectedTab }) => {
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
      <InsightTitle>Efficiency</InsightTitle>
      <InsightsContainer>
        {!!EFFICIENCY_WIDGETS?.length &&
          EFFICIENCY_WIDGETS.map((row, index) => (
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
      <InsightTitle>Scheduling Funnel</InsightTitle>
      <InsightsContainer>
        {!!SCHEDULING_FUNNEL_WIDGETS?.length &&
          SCHEDULING_FUNNEL_WIDGETS.map((row, index) => (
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
      <InsightTitle>Adoption & Show Rate Trends</InsightTitle>
      <InsightsContainer>
        {!!ADOPTION_AND_SHOW_RATE_WIDGETS?.length &&
          ADOPTION_AND_SHOW_RATE_WIDGETS.map((row, index) => (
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
      </InsightsContainer>
      <InsightTitle>Outcomes, Slots and Reminders</InsightTitle>
      <InsightsContainer>
        {!!OUTCOMES_SLOTS_WIDGETS?.length &&
          OUTCOMES_SLOTS_WIDGETS.map((row, index) => (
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
      </InsightsContainer>
      <InsightTitle>Facility Breakdown</InsightTitle>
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

export default Scheduling;
