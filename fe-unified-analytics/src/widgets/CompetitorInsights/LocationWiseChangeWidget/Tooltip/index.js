import React from 'react';

import {
  TooltipContainer,
  Title,
  Item,
  Text,
  ItemsContainer
} from './styles';

const Tooltip = ({
  title = "",
  items = []
}) => {
  return (
    <TooltipContainer>
      <Title>{title}</Title>
      <ItemsContainer>
        {
          items?.map((item) => (
            <Item key={item.label}>
              <Text>{item.label}</Text>
              <Text>{item.value}</Text>
            </Item>
          ))
        }
      </ItemsContainer>
    </TooltipContainer>
  );
}

export default Tooltip;
