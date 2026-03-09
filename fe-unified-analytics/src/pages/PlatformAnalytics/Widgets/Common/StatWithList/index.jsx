import {
  StatWithListWidgetContainer,
  Header,
  Body,
  StatContainer,
  Stat,
  StatText,
  ListContainer,
  ListTitle,
  List,
  ListItem,
  ListLabel,
  ListValue,
} from "./styles";

import Title from "../../../../../components/common/Title";

const StatWithList = ({ data }) => {
  return (
    <StatWithListWidgetContainer>
      <Header>
        <Title text={data?.title} />
      </Header>
      <Body>
        <StatContainer>
          <Stat color={data?.color}>{data?.stat}</Stat>
          <StatText>{data?.statText}</StatText>
          <StatText color={data?.textColor}>{data?.text}</StatText>
        </StatContainer>
        {
          !!data?.metrics?.length && (
            <ListContainer>
              <ListTitle>Top unanswered topics:</ListTitle>
              <List>
                {
                  data?.metrics?.map(item => (
                    <ListItem key={item.id}>
                      <ListLabel>{item.label}</ListLabel>
                      <ListValue color={item.color}>{item.value}</ListValue>
                    </ListItem>
                  ))
                }
              </List>
            </ListContainer>
          )
        }
      </Body>
    </StatWithListWidgetContainer>
  );
}

export default StatWithList;