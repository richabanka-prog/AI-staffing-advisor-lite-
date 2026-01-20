import React from "react";

import { PerformanceFiltersContainer, Filter, Text } from "./styles";

const PerformanceFilters = ({ onChange, options, selected }) => {
  return (
    <PerformanceFiltersContainer>
      {!!options &&
        options.map((filter) => (
          <Filter
            active={selected?.key === filter.key}
            key={filter.key}
            onClick={() => {
              onChange(filter);
            }}
          >
            <Text>{`${filter.display} (${filter.count})`}</Text>
          </Filter>
        ))}
    </PerformanceFiltersContainer>
  );
};

export default PerformanceFilters;
