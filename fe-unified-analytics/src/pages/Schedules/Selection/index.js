import React from 'react';

import { SelectionText } from "./styles"

import { useFetchQuery } from '../../../api/schedules';
import { getSelectionText } from './helpers';

const Selection = ({
  schedule,
  hierarchyData,
  product,
  dashboards,
  products
}) => {
  const {
    data: { data: query = {} } = {},
  } = useFetchQuery(schedule?.query_id)

  const selectionText = getSelectionText({ schedule, query, hierarchyData, product, dashboards, products })

  return (
    <SelectionText>
      {selectionText}
    </SelectionText>
  );
}

export default Selection;
