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
  options,
  active,
  onChange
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
                active={option?.display === active?.display}
                onClick={() => onChange(option)}
              />
            ))
          )
        }
      </Body>
    </SectionContainer>
  );
}

export default Section;
