import React from 'react';

import { FilterLabelContainer, Text } from './styles'
import down from '../../../assets/icons/down.svg'

import Tooltip from '../Tooltip';

const FilterLabel = ({
  label,
  text,
  onClick
}) => {
  return (
    <FilterLabelContainer onClick={onClick}>
      <Text bold>{label}</Text>
      <Tooltip text={text}>
        <Text>{text.slice(0, 10)}</Text>
      </Tooltip>
      <img src={down} alt="down arrow" />
    </FilterLabelContainer>
  );
}

export default FilterLabel;