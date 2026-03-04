import React from "react";

import { FiltersContainer, Filter, Text } from "./styles";

const Filters = ({ onChange, options, selected }) => {
  return (
    <FiltersContainer>
      {!!options &&
        options.map((filter) => (
          <Filter
            active={selected?.key === filter.key}
            key={filter.key}
            onClick={() => {
              onChange(filter);
            }}
          >
            <Text>{filter.display}</Text>
          </Filter>
        ))}
    </FiltersContainer>
  );
};

export default Filters;
