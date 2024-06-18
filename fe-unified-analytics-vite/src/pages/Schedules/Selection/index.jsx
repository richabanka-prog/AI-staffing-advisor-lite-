import React from 'react';

import { SelectionText } from "./styles"

import { useFetchQuery } from '../../../api/schedules';
import { getSelectionText } from './helpers';

const Selection = ({
  schedule,
  hierarchyData
}) => {
  const {
    data: { data: query = {} } = {},
  } = useFetchQuery(schedule?.query_id)

  const selectionText = getSelectionText(schedule, query, hierarchyData)

  return (
    <SelectionText>
      {selectionText}
    </SelectionText>
  );
}

export default Selection;
