import React, { useState } from 'react';

import {
  FilterLabelContainer,
  Text,
  RemoveContainer
} from './styles'
import down from '../../../assets/icons/down.svg'

import Tooltip from '../Tooltip';
import Icon from '../Icon';

const FilterLabel = ({
  label,
  text,
  onClick,
  onRemove
}) => {
  const [isHovering, toggleHovering] = useState(false)

  return (
    <FilterLabelContainer onClick={onClick} onMouseEnter={() => toggleHovering(true)} onMouseLeave={() => toggleHovering(false)}>
      <Text bold>{label}</Text>
      <Tooltip text={text}>
        <Text>{text.slice(0, 10)}</Text>
      </Tooltip>
      <img src={down} alt="down arrow" />
      <RemoveContainer show={isHovering} onClick={(e) => {
        e.stopPropagation()
        onRemove()
      }}>
        <Tooltip text="Remove filter">
          <Icon name="close" alt="remove" />
        </Tooltip>
      </RemoveContainer>
    </FilterLabelContainer>
  );
}

export default FilterLabel;