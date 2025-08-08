import { useMemo } from 'react';

import {
  FunnelContainer,
} from './styles';

import Chart from '../../../../../components/common/Chart';

import { constructChart } from './helpers';

const Funnel = ({
  data,
  source,
}) => {
  const chartOptions = useMemo(() => {
    if (!data || !source) return null
    return constructChart({ data, source })
  }, [data, source])

  return (
    <FunnelContainer>
      {
        !!chartOptions && <Chart options={chartOptions} />
      }
    </FunnelContainer>
  );
}

export default Funnel;