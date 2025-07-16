import {
  PredictiveAnalyticsContainer,
  ContentContainer,
  Row,
  SkeletonContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";

// import { WIDGETS } from "./helpers";

const PredictiveAnalytics = () => {
  return (
    <PredictiveAnalyticsContainer>
      <Subheader
        title="Predictive Analytics"
        showSaveSchedule={false}
      />
      <ContentContainer>
        {/* {
          !!WIDGETS?.length && WIDGETS.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index}>
              {
                row.map(widget => (
                  <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                    <widget.Component
                      data={widget.data}
                      config={widget.config}
                    />
                  </SkeletonContainer>
                ))
              }
            </Row>
          ))
        } */}
      </ContentContainer>
    </PredictiveAnalyticsContainer>
  );
}

export default PredictiveAnalytics;