import React, { useMemo } from 'react';

import {
  StatCardWidgetContainer,
} from './styles';

import StatsCard from '../../../components/common/StatsCard';

import { parseData } from './helpers';

const StatCardWidget = ({
  config,
  data,
}) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config)
  }, [data, config])

  return (
    <StatCardWidgetContainer>
      {
        !!breakdownData?.length && breakdownData.map(item => (
          <StatsCard
            icon={item.icon}
            title={item.title}
            value={item.value}
            description={item.description}
            label={item.label}
          />
        ))
      }
    </StatCardWidgetContainer>
  );
}

export default StatCardWidget;
