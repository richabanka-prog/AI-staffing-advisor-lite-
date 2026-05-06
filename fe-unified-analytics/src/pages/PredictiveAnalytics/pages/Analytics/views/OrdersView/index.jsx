import EmptyStateWithSVG from "../../../../components/EmptyStateWithSVG";
import { AnalyticsContainer, ContentContainer } from "../../styles";

const OrdersView = () => {
  return (
    <AnalyticsContainer>
      <ContentContainer>
        <EmptyStateWithSVG
          text="Orders"
          subtext="This view is coming soon."
        />
      </ContentContainer>
    </AnalyticsContainer>
  );
};

export default OrdersView;
