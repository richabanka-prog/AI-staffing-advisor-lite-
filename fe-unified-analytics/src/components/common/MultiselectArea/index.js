import React from 'react';

import {
  ContentWrapper,
  MultiselectContainer,
  MultiselectItem,
  Container
} from './styles'

import Icon from '../Icon'

const MultiselectArea = ({

}) => {
  return (
    <Container>
      <MultiselectContainer>
        <ContentWrapper>
          <MultiselectItem>
            Engineering manager
            <Icon name="close" width="10" height="10" onClick={() => { }} />
          </MultiselectItem>
        </ContentWrapper>
      </MultiselectContainer>
    </Container>
  );
}

export default MultiselectArea;