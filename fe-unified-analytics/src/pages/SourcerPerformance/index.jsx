import {
  SourcerPerformanceContainer,
  ContentContainer,
  Row,
  SkeletonContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";

import { WIDGETS } from "./helpers";

const SourcerPerformance = () => {
  return (
    <SourcerPerformanceContainer>
      <Subheader
        title="My Performance"
        showSaveSchedule={false}
      />
      <ContentContainer>
        {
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
        }
      </ContentContainer>
    </SourcerPerformanceContainer>
  );
}

export default SourcerPerformance;
