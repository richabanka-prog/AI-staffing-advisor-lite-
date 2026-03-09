import React from "react";

import { PerformanceFiltersContainer, Filter, Text } from "./styles";

const PerformanceFilters = ({ onChange, options, selected }) => {
  return (
    <PerformanceFiltersContainer>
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
    </PerformanceFiltersContainer>
  );
};

export default PerformanceFilters;
