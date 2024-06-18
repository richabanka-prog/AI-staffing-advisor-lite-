import React from 'react';

import {
  SectionContainer,
  Header,
  Title,
  Line,
  Body
} from "./styles";
import Option from '../Option';

const Section = ({
  title,
  options
}) => {
  return (
    <SectionContainer>
      <Header>
        <Title>{title}</Title>
        <Line />
      </Header>
      <Body>
        {
          !!options?.length && (
            options.map(option => (
              <Option
                key={option.title}
                icon="demand"
                hoverIcon="demand"
                text={option.title}
                onClick={() => { }}
              />
            ))
          )
        }
      </Body>
    </SectionContainer>
  );
}

export default Section;
