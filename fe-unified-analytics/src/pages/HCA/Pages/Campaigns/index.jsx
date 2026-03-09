import { CAMPAIGN_INSIGHT_WIDGETS, CAMPAIGN_TABLE_WIDGET, CAMPAIGN_WIDGETS } from "./helpers"
import { InsightsContainer, Row, SkeletonContainer, ContentContainer, InsightRow, InsightTitle } from "./styles"

export const CampaignsPage = () => {
   return (
      <ContentContainer>
      {!!CAMPAIGN_WIDGETS?.length &&
        CAMPAIGN_WIDGETS.map((row, index) => (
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
        {!!CAMPAIGN_INSIGHT_WIDGETS?.length &&
          CAMPAIGN_INSIGHT_WIDGETS.map((row, index) => (
            <InsightRow key={row[0]?.widgetId} index={index}>
              {row.map((widget) => (
                <SkeletonContainer
                  style={{ width: widget.widgetPosition.width }}
                  key={widget.widgetId}
                >
                  <widget.Component
                    data={widget.data}
                    config={widget.config}
                  />
                </SkeletonContainer>
              ))}
             </InsightRow>
          ))}
      </InsightsContainer>
      {!!CAMPAIGN_TABLE_WIDGET?.length &&
        CAMPAIGN_TABLE_WIDGET.map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {row.map((widget) => (
              <SkeletonContainer
                style={{ flex: widget.widgetPosition.width }}
                key={widget.widgetId}
            >
              <widget.Component data={widget.data}/>
              </SkeletonContainer>
            ))}
          </Row>
        ))}
    </ContentContainer>
   )
}

export default CampaignsPage;