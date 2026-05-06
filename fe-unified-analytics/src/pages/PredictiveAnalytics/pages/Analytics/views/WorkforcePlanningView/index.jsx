import EmptyStateWithSVG from "../../../../components/EmptyStateWithSVG";
import { AnalyticsContainer, ContentContainer } from "../../styles";

const WorkforcePlanningView = () => {
  return (
    <AnalyticsContainer>
      <ContentContainer>
        <EmptyStateWithSVG
          text="Workforce Planning"
          subtext="This view is coming soon."
        />
      </ContentContainer>
    </AnalyticsContainer>
  );
};

export default WorkforcePlanningView;
