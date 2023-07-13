import React from 'react';

import {
  ContentWrapper,
  MultiselectContainer,
  MultiselectItem,
  Container
} from './styles'

import Icon from '../Icon'

const MultiselectArea = ({
  selections
}) => {
  return (
    <Container>
      <MultiselectContainer>
        <ContentWrapper>
          {
            !!selections.length && selections.map(selection => (
              <MultiselectItem key={selection}>
                {selection}
                <Icon name="close" width="10" height="10" onClick={() => { }} />
              </MultiselectItem>
            ))
          }
        </ContentWrapper>
      </MultiselectContainer>
    </Container>
  );
}

export default MultiselectArea;