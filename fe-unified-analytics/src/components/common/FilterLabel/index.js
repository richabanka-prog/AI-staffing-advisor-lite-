import React from 'react';

import { FilterLabelContainer, Text } from './styles'
import down from '../../../assets/icons/down.svg'

const FilterLabel = ({
  label,
  text,
  onClick
}) => {
  return (
    <FilterLabelContainer onClick={onClick}>
      <Text bold>{label}</Text>
      <Text>{text}</Text>
      <img src={down} alt="down arrow" />
    </FilterLabelContainer>
  );
}

export default FilterLabel;