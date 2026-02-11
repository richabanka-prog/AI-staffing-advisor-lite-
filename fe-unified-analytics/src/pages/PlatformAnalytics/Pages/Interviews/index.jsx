import {
  SUMMARY_WIDGET,
  INSIGHT_WIDGETS,
  INTERVIEW_FUNNEL_WIDGETS,
  DROP_OFF_WIDGETS,
  SOURCE_QUALITY_MATRIX_WIDGETS,
  EFFICIENCY_WIDGETS,
  TABLE_WIDGET,
  PASS_RATE_BY_JOB_AND_KB_COVERAGE_WIDGETS,
  KNOWLEDGE_BASE_COVERAGE_WIDGETS,
  CANDIDATE_EXPERIENCE_WIDGETS,
  USAGE_ANALYTICS_WIDGETS,
} from "./helpers";
import {
  InsightsContainer,
  Row,
  SkeletonContainer,
  ContentContainer,
  InsightRow,
  InsightTitle,
} from "./styles";

export const Interviews = ({ setSelectedTab }) => {
  return (
    <ContentContainer>
      {!!SUMMARY_WIDGET?.length &&
        SUMMARY_WIDGET.map((row, index) => (
          <Row
            key={row[0]?.widgetId}
            index={index}
            minHeight={row[0]?.widgetPosition.height}
          >
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
              >
                <widget.Component data={widget.data} config={widget.config} setSelectedTab={setSelectedTab} />
              </SkeletonContainer>
            ))}
          </Row>
        ))}
      <InsightTitle>Efficiency</InsightTitle>
      {!!EFFICIENCY_WIDGETS?.length &&
        EFFICIENCY_WIDGETS.map((row, index) => (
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
      <InsightTitle>Interview Funnel</InsightTitle>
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
      <InsightTitle>Competency Score and Drop off</InsightTitle>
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
      <InsightTitle>Candidate Experience</InsightTitle>
      {!!CANDIDATE_EXPERIENCE_WIDGETS?.length &&
        CANDIDATE_EXPERIENCE_WIDGETS.map((row, index) => (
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
      <InsightTitle>Usage Analytics</InsightTitle>
      {!!USAGE_ANALYTICS_WIDGETS?.length &&
        USAGE_ANALYTICS_WIDGETS.map((row, index) => (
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

      {/* <InsightTitle>Pass Rate by Job & KB Coverage</InsightTitle>
      {!!PASS_RATE_BY_JOB_AND_KB_COVERAGE_WIDGETS?.length &&
        PASS_RATE_BY_JOB_AND_KB_COVERAGE_WIDGETS.map((row, index) => (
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

export default Interviews;
