import {
  StatWithListWidgetContainer,
  Header,
  Body,
  StatContainer,
  Stat,
  StatText,
} from "./styles";

import Title from "../../../../../components/common/Title";
import { StatsContainer } from "./styles";

const VsStat = ({ data }) => {
  return (
    <StatWithListWidgetContainer>
      <Header>
        <Title text={data?.title} />
      </Header>
      <Body>
        <StatsContainer>
          <StatContainer >
            <Stat color={data?.stats[0]?.color}>{data?.stats[0]?.value}</Stat>
            <StatText>{data?.stats[0]?.label}</StatText>
          </StatContainer>
          vs
          <StatContainer >
            <Stat color={data?.stats[1]?.color}>{data?.stats[1]?.value}</Stat>
            <StatText>{data?.stats[1]?.label}</StatText>
          </StatContainer>
        </StatsContainer>
        <StatText color={data?.textColor}>{data?.text}</StatText>
      </Body>
    </StatWithListWidgetContainer>
  );
}

export default VsStat;