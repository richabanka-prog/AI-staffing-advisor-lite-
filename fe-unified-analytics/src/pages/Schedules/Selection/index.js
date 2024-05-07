import React from 'react';

import { SelectionText } from "./styles"

import { useFetchQuery } from '../../../api/schedules';

const Selection = ({
  schedule
}) => {
  console.log({ schedule })
  const {
    data: { data: schedules = [] } = {},
    isLoading: isSchedulesLoading
  } = useFetchQuery(schedule?.query_id)

  return (
    <SelectionText>
      Hello
    </SelectionText>
  );
}

export default Selection;
