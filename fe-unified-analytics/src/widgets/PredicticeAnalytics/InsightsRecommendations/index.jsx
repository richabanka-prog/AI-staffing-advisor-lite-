import {
  InsightsRecommendationsContainer,
  Header,
  InfoContainer,
  InfoText,
  Body,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  LabelsContainer,
  Label,
  Actions,
  Action,
  CardTag,
} from "./styles";

import Title from '../../../components/common/Title';
import Icon from '../../../components/common/Icon';

import { PRIORITY_COLOR_MAP } from "../../../pages/PredictiveAnalytics/constants";

const InsightsRecommendations = ({
  data,
  onDetailedInsights
}) => {
  return (
    <InsightsRecommendationsContainer>
      <Header>
        <Title text="Insights and recommendations" />
        <InfoContainer>
          <Icon name="ai" />
          <InfoText>Powered by AI</InfoText>
        </InfoContainer>
      </Header>
      <Body>
        <div style={{ display: "flex", gap: "1rem", flex: 1 }}>
          {
            data.slice(0, 2).map(card => (
              <Card key={card.title} onClick={() => onDetailedInsights(card)}>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                  <CardTag
                    bgColor={PRIORITY_COLOR_MAP[card.priority].bgColor}
                    color={PRIORITY_COLOR_MAP[card.priority].color}
                  >{PRIORITY_COLOR_MAP[card.priority].label}</CardTag>
                </CardHeader>
                <CardDescription>{card.description}</CardDescription>
                <LabelsContainer>
                  <Label>
                    <Icon name="people" height={16} width={16} />
                    <CardDescription>Clients</CardDescription>
                    <CardTitle>{card.breakdown.client_level}</CardTitle>
                  </Label>
                  <Label>
                    <Icon name="building" height={16} width={16} />
                    <CardDescription>Cost centre</CardDescription>
                    <CardTitle>{card.breakdown.cost_center_level}</CardTitle>
                  </Label>
                </LabelsContainer>
                <Actions>
                  {
                    card.generic_actions.map(action => (
                      <Action key={action}>
                        <Icon name="check-circle" />
                        <CardDescription>{action}</CardDescription>
                      </Action>
                    ))
                  }
                </Actions>
              </Card>
            ))
          }
        </div>
        <div style={{ display: "flex", gap: "1rem", flex: 1 }}>
          {
            data.slice(2).map(card => (
              <Card key={card.title} onClick={() => onDetailedInsights(card)}>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                  <CardTag
                    bgColor={PRIORITY_COLOR_MAP[card.priority].bgColor}
                    color={PRIORITY_COLOR_MAP[card.priority].color}
                  >{PRIORITY_COLOR_MAP[card.priority].label}</CardTag>
                </CardHeader>
                <CardDescription>{card.description}</CardDescription>
                <LabelsContainer>
                  <Label>
                    <Icon name="people" height={16} width={16} />
                    <CardDescription>Clients</CardDescription>
                    <CardTitle>{card.breakdown.client_level}</CardTitle>
                  </Label>
                  <Label>
                    <Icon name="building" height={16} width={16} />
                    <CardDescription>Cost centre</CardDescription>
                    <CardTitle>{card.breakdown.cost_center_level}</CardTitle>
                  </Label>
                </LabelsContainer>
                <Actions>
                  {
                    card.generic_actions.map(action => (
                      <Action key={action}>
                        <Icon name="check-circle" />
                        <CardDescription>{action}</CardDescription>
                      </Action>
                    ))
                  }
                </Actions>
              </Card>
            ))
          }
        </div>
      </Body>
    </InsightsRecommendationsContainer>
  );
}

export default InsightsRecommendations;