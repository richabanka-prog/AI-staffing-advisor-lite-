import React, { useState, useEffect } from 'react';

import {
  SectionContainer,
  Header,
  Title,
  Body,
  DropdownContainer
} from "./styles"

import Dropdown from '../../../../components/common/Dropdown';

const Section = ({
  title,
  options,
  selected,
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
    <SectionContainer>
      <Header>
        <Title>{title}</Title>
        {
          !!options?.length && (
            <DropdownContainer>
              <Dropdown
                idKey="display"
                valueKey="display"
                options={options}
                selected={selection}
                onChange={onOptionChange}
                // customOptionStyle={CUSTOM_OPTION_STYLE}
                // customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                // dropdownButtonStyle={
                //   uiConfig?.width < DEVICE_SIZES_PX.TABLET
                //     ? DROPDOWN_BUTTON_STYLE
                //     : {}
                // }
                style={{ zIndex: 2 }}
              />
            </DropdownContainer>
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
