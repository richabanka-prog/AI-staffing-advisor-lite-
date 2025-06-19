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
          !!WIDGETS?.length && WIDGETS.map(row => (
            <Row key={row[0]?.widgetId}>
              {
                row.map(widget => (
                  <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                    <widget.Component
                      data={widget.data}
                      config={widget.config}
                    // filters={{ sort: "High sourcing volume" }}
                    // onFilterChange={handleFilterChange}
                    // onGlobalFilterChange={handleGlobalFilterChange}
                    // onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                    // onDownload={() => handleOnDownload(widget.widgetId)}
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
