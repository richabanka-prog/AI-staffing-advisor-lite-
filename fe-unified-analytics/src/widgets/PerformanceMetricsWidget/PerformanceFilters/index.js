import React, { useState } from 'react';

import { PerformanceFiltersContainer, Filter, Text } from './styles';

import { PERFORMANCE_METRICS_FILTERS } from '../../../constants/AppConstants';

const PerformanceFilters = ({ onFilterChange }) => {
    const [active, setActive] = useState(PERFORMANCE_METRICS_FILTERS[0].key);

    return (
        <PerformanceFiltersContainer>
            {
                PERFORMANCE_METRICS_FILTERS.map((filter) => (
                    <Filter
                        active={active === filter.key}
                        key={filter.key}
                        onClick={() => {
                            setActive(filter.key);
                            onFilterChange();
                        }}
                    >
                        <Text>{filter.title}</Text>
                    </Filter>
                ))
            }
        </PerformanceFiltersContainer>
    );
}
 
export default PerformanceFilters;
