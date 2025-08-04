import React, { useEffect } from 'react'
import { LANDING_PAGE_INSIGHT_WIDGETS, LANDING_PAGE_TABLE_WIDGETS, LANDING_PAGE_WIDGETS } from './helpers'
import { ContentContainer, InsightRow, InsightsContainer, InsightTitle, Row, SkeletonContainer } from './styles'

const LandingPage = ({scrollToBottom, setScrollToBottom}) => {
  
  useEffect(() => {
    if(scrollToBottom) {
      const contentContainer = document.querySelector('.content-container');
      if (contentContainer) {
        contentContainer.scrollTo({
          top: contentContainer.scrollHeight - 750,
          behavior: 'smooth'
        });
      }
    }
    setScrollToBottom(false);
  }, [scrollToBottom])

  return (
   <ContentContainer className="content-container">
      {!!LANDING_PAGE_WIDGETS?.length &&
        LANDING_PAGE_WIDGETS.map((row, index) => (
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
        {!!LANDING_PAGE_INSIGHT_WIDGETS?.length &&
          LANDING_PAGE_INSIGHT_WIDGETS.map((row, index) => (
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
      {!!LANDING_PAGE_TABLE_WIDGETS?.length &&
        LANDING_PAGE_TABLE_WIDGETS.map((row, index) => (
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

export default LandingPage