import React from 'react';

import {
  DropdownContentContainer,
  Title,
  Item,
  Badge,
  ItemsContainer
} from './styles';

const DropdownContent = ({
  title = "",
  items = []
}) => {
  return (
    <DropdownContentContainer>
      <Title>{title}</Title>
      <ItemsContainer>
        {
          items?.map((item) => (
            <Item key={item.label}>
              {item.label}
              {
                item.badge && (
                  <Badge>
                    {item.badge}
                  </Badge>
                )
              }
            </Item>
          ))
        }
      </ItemsContainer>
    </DropdownContentContainer>
  );
}

export default DropdownContent;
