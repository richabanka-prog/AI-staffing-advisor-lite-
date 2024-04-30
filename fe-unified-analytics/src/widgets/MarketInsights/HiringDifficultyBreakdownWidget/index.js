import React, { useMemo } from 'react';

import {
  HiringDifficultyBreakdownWidgetContainer,
  Header,
  StatsContainer
} from './styles';

import Title from '../../../components/common/Title';
import StatsCard from '../../../components/common/StatsCard';

import { parseData } from './helpers';

const HiringDifficultyBreakdownWidget = ({
  config,
  data,
}) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config)
  }, [data, config])

  const orientation = config?.orientation || "horizontal";

  return (
    <HiringDifficultyBreakdownWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <StatsContainer orientation={orientation}>
        {
          !!breakdownData?.length && breakdownData.map((item, index) => (
            <StatsCard
              icon={item.icon}
              title={item.title}
              value={item.value}
              description={item.description}
              key={index}
            />
          ))
        }
      </StatsContainer>
    </HiringDifficultyBreakdownWidgetContainer>
  );
}

export default HiringDifficultyBreakdownWidget;