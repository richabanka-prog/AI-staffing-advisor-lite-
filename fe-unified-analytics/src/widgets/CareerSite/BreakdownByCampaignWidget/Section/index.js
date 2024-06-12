import React, { useState, useEffect } from 'react';

import {
  SectionContainer,
  Header,
  Title,
  Body,
  DropdownWrapper
} from "./styles"

import Dropdown from '../../../../components/common/Dropdown';

const Section = ({
  title,
  options,
  selected,
  isMobile,
  onOptionChange,
  children
}) => {
  const [selection, setSelection] = useState(null)

  useEffect(() => {
    if (!!options?.length && !!selected) {
      setSelection(selected);
    }
  }, [options, selected]);

  return (
    <SectionContainer isMobile={isMobile}>
      <Header isMobile={isMobile}>
        <Title>{title}</Title>
        {
          !!options?.length && (
            <DropdownWrapper>
              <Dropdown
                idKey="display"
                valueKey="display"
                options={options}
                selected={selection}
                onChange={onOptionChange}
              />
            </DropdownWrapper>
          )
        }
      </Header>
      <Body>
        {children}
      </Body>
    </SectionContainer>
  );
}

export default Section;
