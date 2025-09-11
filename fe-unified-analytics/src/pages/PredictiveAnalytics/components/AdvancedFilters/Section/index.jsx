import React, { useRef } from 'react';

import {
  SectionContainer,
  Header,
  Title,
  Line,
  Body
} from "./styles";

import Option from './Option';

const Section = ({
  index,
  totalOptions,
  title,
  options,
  active,
  expanded,
  onSelectExpandedOption,
  onChange
}) => {
  const expandPosition = (() => {
    if (totalOptions - index <= 2) {
      return "top"
    }
    return "bottom"
  })()
  return (
    <SectionContainer>
      <Header>
        {
          !!expanded && <Title>{title}</Title>
        }
        <Line />
      </Header>
      <Body isExpanded={expanded}>
        {
          !!options?.length && (
            options.map(option => (
              <Option
                key={option.title}
                expandPosition={expandPosition}
                text={option.title}
                active={option?.title === active?.title}
                expandable={!!option?.expandable}
                expandableOptions={option?.expandableOptions || []}
                isLocked={option?.isLocked || false}
                onSelectExpandedOption={onSelectExpandedOption}
                isExpanded={expanded}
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
