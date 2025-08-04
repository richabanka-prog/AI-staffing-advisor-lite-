import {
  CardContainer,
  IconContainer,
  TitleContainer,
  SubtitleContainer,
  Tag,
  Header,
  Title,
  Description,
  LabelsContainer,
  Label,
  Actions,
  Action
} from './styles';

import Icon from '../../../../../components/common/Icon';

import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from "../../../../../pages/PredictiveAnalytics/constants";

const Card = ({
  insight,
  onClick
}) => {
  const recommendations = JSON.parse(insight.Recommendations)
  const clients = JSON.parse(insight["Client Order Map"]).clients
  const costCenters = JSON.parse(insight["Cost Center Order Map"]).cost_centers
  const tag = JSON.parse(insight.Tags)[0]

  return (
    <CardContainer key={insight.Title} onClick={() => onClick(insight)}>
      <Header>
        <TitleContainer>
          <IconContainer bgColor={INSIGHT_TAG_MAP[tag]?.bgColor}>
            <Icon name={INSIGHT_TAG_MAP[tag]?.icon} />
          </IconContainer>
          <Title>{insight.Title}</Title>
        </TitleContainer>
        <Tag
          bgColor={PRIORITY_COLOR_MAP[insight.Priority].bgColor}
          color={PRIORITY_COLOR_MAP[insight.Priority].color}
        >{PRIORITY_COLOR_MAP[insight.Priority].label}</Tag>
      </Header>
      <SubtitleContainer>
        <Description>{insight.Description}</Description>
        <LabelsContainer>
          <Label>
            <Icon name="people" height={24} width={24} />
            <Description style={{ whiteSpace: "nowrap" }}>Clients affected: </Description>
            <Title>{clients}</Title>
          </Label>
          <Label>
            <Icon name="building" height={16} width={16} />
            <Description style={{ whiteSpace: "nowrap" }}>Cost centres affected: </Description>
            <Title>{costCenters}</Title>
          </Label>
        </LabelsContainer>
      </SubtitleContainer>
      <Actions>
        {
          recommendations.map(action => (
            <Action key={action.action}>
              <Icon name="info" />
              <Description style={{ fontWeight: "500" }}>{action.action}</Description>
            </Action>
          ))
        }
      </Actions>
    </CardContainer>
  );
}

export default Card;