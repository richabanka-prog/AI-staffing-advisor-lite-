import React, { useEffect, useState } from 'react';

import { PerformanceFiltersContainer, Filter, Text } from './styles';

const PerformanceFilters = ({ onFilterChange, options, selected }) => {
    return (
        <PerformanceFiltersContainer>
            {
                !!options && options.map((filter) => (
                    <Filter
                        active={selected === filter.key}
                        key={filter.key}
                        onClick={() => {
                            // setActive(filter.key);
                            onFilterChange(filter.key);
                        }}
                    >
                        <Text>{filter.display}</Text>
                    </Filter>
                ))
            }
        </PerformanceFiltersContainer>
    );
}

export default PerformanceFilters;
