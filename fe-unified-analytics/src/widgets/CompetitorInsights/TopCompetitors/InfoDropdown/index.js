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

const InfoDropdown = ({
  data,
  config,
  total,
  index
}) => {
  const [isHovering, setIsHovering] = useState(false)

  const parsedData = useMemo(() => parseData({ data, config }), [data, config])

  const position = (() => {
    if (![total - 1, total - 2].includes(index)) return "bottom"
    return "top"
  })()

  return (
    <InfoDropdownContainer>
      <ValueContainer
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <Value>{parsedData?.value}</Value>
        {
          (isHovering && !!parsedData?.dropdownContent?.items?.length) && (
            <>
              <DropdownContainer position={position}>
                <DropdownContent {...parsedData?.dropdownContent} />
              </DropdownContainer>
              <Arrow position={position} />
            </>
          )
        }
      </ValueContainer>
      <Description>{parsedData?.description}</Description>
    </InfoDropdownContainer>
  );
}

export default InfoDropdown;
