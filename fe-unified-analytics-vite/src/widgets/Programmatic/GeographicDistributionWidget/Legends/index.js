import React from 'react';

import {
  LegendsContainer,
  Header,
  Title,
  Body
} from './styles';

import ProgressBarList from '../../../../components/common/ProgressBarList';

import { parseLegendData } from './helpers';

const Legends = ({
  data,
  config,
  metricFilter,
  countryFilter
}) => {
  const legendData = parseLegendData({
    data,
    config,
    metricFilter,
    countryFilter
  })

  return (
    <LegendsContainer>
      <Header>
        <Title>State</Title>
        <Title>{metricFilter.display}</Title>
      </Header>
      <Body>
        {
          !!legendData?.length && (
            <ProgressBarList data={legendData} />
          )
        }
      </Body>
    </LegendsContainer>
  );
}

export default Legends;
