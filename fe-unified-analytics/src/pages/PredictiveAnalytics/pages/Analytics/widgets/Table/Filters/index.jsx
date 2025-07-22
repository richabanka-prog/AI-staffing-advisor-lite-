import React from "react";

import { BreakdownByFiltersContainer, Filter, Text } from "./styles";

const BreakdownByFilters = ({ onChange, options, selected }) => {
  return (
    <BreakdownByFiltersContainer>
      {!!options &&
        options.map((filter) => (
          <Filter
            active={selected === filter}
            key={filter}
            onClick={() => {
              onChange(filter);
            }}
          >
            <Text>{filter}</Text>
          </Filter>
        ))}
    </BreakdownByFiltersContainer>
  );
};

export default BreakdownByFilters;