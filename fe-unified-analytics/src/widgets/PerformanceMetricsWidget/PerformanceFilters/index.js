import React, { useEffect, useState } from 'react';

import { PerformanceFiltersContainer, Filter, Text } from './styles';


const PerformanceFilters = ({ onFilterChange, options }) => {
    const [active, setActive] = useState(null);

    useEffect(() => {
        if (options?.length) {
            setActive(options[0].key)
        }
    }, [options]);

    return (
        <PerformanceFiltersContainer>
            {
                !!options && options.map((filter) => (
                    <Filter
                        active={active === filter.key}
                        key={filter.key}
                        onClick={() => {
                            setActive(filter.key);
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
