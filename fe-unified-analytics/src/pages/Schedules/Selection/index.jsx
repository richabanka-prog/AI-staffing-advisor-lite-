import React from 'react';

import { SelectionText } from "./styles"

import { getSelectionText } from './helpers';

const Selection = ({
  schedule,
  hierarchyData,
  product,
  products,
}) => {
  const selectionText = getSelectionText({ schedule, hierarchyData, product, products })

  return (
    <SelectionText>
      {selectionText}
    </SelectionText>
  );
}

export default Selection;
