import React, { useMemo, useState } from 'react';

import { TabFilterWidgetContainer } from './styles'

import TabFilter from '../../components/common/TabFilter';

const TabFilterWidget = ({ data, config, onFilterChange }) => {
  const [selected, setSelected] = useState([]);

  const onChange = (option) => {
    setSelected([option]);
    if (onChange) {
      const payload = {
        ...config.filtersToUpdate.reduce((acc, lf, index) => ({ ...acc, [lf.name]: option }), {})
      }
      console.log({ payload, selected })
      onFilterChange("viewMoreFilters", payload)
    }
  }

  const filterOptions = useMemo(() => {
    if (!!data?.length && !!config) {
      return data
        .filter(item => Boolean(item[config.filterTargetKey][config.filterValueKey]))
        .map(item => ({ key: item[config.filterTargetKey][config.filterValueKey], display: item[config.filterTargetKey][config.filterValueKey] }))
    }
    return []
  }, [data, config])

  return (
    <TabFilterWidgetContainer>
      <TabFilter options={filterOptions} selected={selected[0]} onChange={onChange} />
    </TabFilterWidgetContainer>
  );
}

export default TabFilterWidget;
