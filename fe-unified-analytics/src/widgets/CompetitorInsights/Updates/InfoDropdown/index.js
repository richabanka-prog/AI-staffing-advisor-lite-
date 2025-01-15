import React, { useMemo, useState } from 'react';

import {
  InfoDropdownContainer,
  ValueContainer,
  Value,
  Description,
  Arrow,
  DropdownContainer
} from './styles';

import DropdownContent from '../../TopCompetitors/InfoDropdown/DropdownContent';

import { STRING_SEPARATOR } from '../../../../constants/AppConstants';

const InfoDropdown = ({
  description,
  value,
  title,
  items,
  index
}) => {
  const [isHovering, setIsHovering] = useState(false)

  const position = (() => {
    if ([0, 1, 2].includes(index)) return "bottom"
    return "top"
  })()

  const descriptionTexts = description?.split(STRING_SEPARATOR)

  return (
    <InfoDropdownContainer>
      <ValueContainer>
        <Description>
          {descriptionTexts[0]}
          <Value
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {value}
            {
              (isHovering && !!items?.length) && (
                <>
                  <DropdownContainer position={position}>
                    <DropdownContent title={title} items={items} />
                  </DropdownContainer>
                  <Arrow position={position} />
                </>
              )
            }
          </Value>
          {descriptionTexts[1]}

        </Description>
      </ValueContainer>
    </InfoDropdownContainer >
  );
}

export default InfoDropdown;
