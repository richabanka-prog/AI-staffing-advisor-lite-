import {
  SUMMARY_WIDGET,
  INSIGHT_WIDGETS,
  INTERVIEW_FUNNEL_WIDGETS,
  PERFORANCE_AND_SOURCE_ATTRIBUTION_WIDGETS,
  TALENT_POOL_WIDGETS,
} from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const CampaignsPage = ({ setSelectedTab }) => {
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
      <InsightTitle>Campaign Funnel</InsightTitle>
      <InsightsContainer>
        {!!INTERVIEW_FUNNEL_WIDGETS?.length &&
          INTERVIEW_FUNNEL_WIDGETS.map((row, index) => (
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
      <InsightTitle>Talent Pool</InsightTitle>
      {!!TALENT_POOL_WIDGETS?.length &&
        TALENT_POOL_WIDGETS.map((row, index) => (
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
      <InsightTitle>Performance</InsightTitle>
      {/* <InsightsContainer> */}
      {!!PERFORANCE_AND_SOURCE_ATTRIBUTION_WIDGETS?.length &&
        PERFORANCE_AND_SOURCE_ATTRIBUTION_WIDGETS.map((row, index) => (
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
      {/* </InsightsContainer> */}
      {/* <InsightTitle>Campaign Table</InsightTitle>
      {!!TABLE_WIDGET?.length &&
        TABLE_WIDGET.map((row, index) => (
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
        ))} */}
    </ContentContainer>
  );
};

export default CampaignsPage;
