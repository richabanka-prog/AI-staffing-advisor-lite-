import React, { useMemo, useState } from 'react';

import {
  InfoDropdownContainer,
  ValueContainer,
  Value,
  Description,
  Arrow,
  DropdownContainer
} from './styles';

import DropdownContent from './DropdownContent';

import { parseData } from './helpers';

const InfoDropdown = ({ data, config }) => {
  const [isGlobeHovering, setIsGlobeHovering] = useState(false)

  const parsedData = useMemo(() => parseData({ data, config }), [data, config])

  return (
    <InfoDropdownContainer>
      <ValueContainer
        onMouseEnter={() => setIsGlobeHovering(true)}
        onMouseLeave={() => setIsGlobeHovering(false)}
      >
        <Value>{parsedData?.value}</Value>
        {
          isGlobeHovering && (
            <>
              <DropdownContainer>
                <DropdownContent {...parsedData?.dropdownContent} />
              </DropdownContainer>
              <Arrow />
            </>
          )
        }
      </ValueContainer>
      <Description>{parsedData?.description}</Description>
    </InfoDropdownContainer>
  );
}

export default InfoDropdown;
