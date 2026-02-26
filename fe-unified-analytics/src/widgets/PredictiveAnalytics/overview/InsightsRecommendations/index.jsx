import {
  InsightsRecommendationsContainer,
  Header,
  InfoContainer,
  InfoText,
  Body,
  ViewAllContainer,
} from "./styles";

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import Card from './Card';
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const InsightsRecommendations = ({
  data,
  config,
  onDetailedInsights
}) => {
  return (
    <InsightsRecommendationsContainer>
      <Header>
        <InfoContainer>
          <Title text={config?.title || ""} />
          <div style={{ display: "flex", alignItems: "center" }}>
            <Icon name="ai" height="32" width="32" />
            <InfoText>Powered by AI</InfoText>
          </div>
        </InfoContainer>
        <ViewAllContainer onClick={() => onDetailedInsights()}>
          View all
          <Icon name="blueLeft" />
        </ViewAllContainer>
      </Header>
      <Body>
        {
          !!data?.length && data.map(insight => (
            <Card
              key={JSON.stringify(insight)}
              onClick={() => onDetailedInsights(insight)}
              insight={insight}
            />
          ))
        }
        {
          !data?.length && <EmptyStateWithSVG />
        }
      </Body>
    </InsightsRecommendationsContainer>
  );
}

export default InsightsRecommendations;