import { useState } from "react";
import {
  PredictiveAnalyticsContainer,
  ContentContainer,
  Row,
  SkeletonContainer,
  FirstRow,
  FirstRowCol0,
  FirstRow00,
  FirstRowCol1,
  Dialog,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Modal from "../../components/common/Modal";
import DetailedInsights from "./DetailedInsights";

import { WIDGETS } from "./helpers";

const PredictiveAnalytics = () => {
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [detailedInsightsData, setDetailedInsightsData] = useState(null);

  return (
    <PredictiveAnalyticsContainer>
      <Subheader
        title="Predictive Analytics"
        showSaveSchedule={false}
      />
      <ContentContainer>
        <FirstRow style={{ maxHeight: '800px' }}>
          <FirstRowCol0>
            <FirstRow00>
              {
                WIDGETS?.[0]?.slice(0, 2)?.map(widget => (
                  <SkeletonContainer style={{ flex: widget.widgetPosition.width, maxHeight: '300px', minHeight: '300px' }} key={widget.widgetId}>
                    <widget.Component
                      data={widget.data}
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
                    data={widget.data}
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
                    data={widget.data}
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
                      data={widget.data}
                      config={widget.config}
                    />
                  </SkeletonContainer>
                ))
              }
            </Row>
          ))
        }
      </ContentContainer>
      {
        isDetailedInsightsOpen && (
          <Modal onClose={() => toggleDetailedInsights(false)}>
            <Dialog>
              <DetailedInsights data={detailedInsightsData} onClose={() => toggleDetailedInsights(false)} />
            </Dialog>
          </Modal>
        )
      }
    </PredictiveAnalyticsContainer>
  );
}

export default PredictiveAnalytics;