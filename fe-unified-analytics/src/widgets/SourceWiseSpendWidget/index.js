import React, { useMemo } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

import { SourceWiseSpendContainer, HeaderContainer, EmptyContainer, LegendsContainer, LegendContainer, Legend, Text } from './styles';
import { parseSpends, constructChartOptions } from './helpers';

import { Title } from '../../components/common';

const LEGENDS = ['Indeed', 'Monster', 'Other'];

const SourceWiseSpend = ({ data }) => {
    const chartData = useMemo(() => {
        if (!!data?.length) {
            const spendData = parseSpends(data);
            console.log('spend data', spendData)
            const options = constructChartOptions(spendData);
            const legends = spendData.map((spend) => ({ name: spend.publisher, color: spend.color }));
            return { options, legends }
        }

        return null;
    }, [data]);

    return (
        <SourceWiseSpendContainer>
            <HeaderContainer>
                <Title text="Publisher wise spend" />
                <LegendsContainer>
                    {
                        chartData.legends?.map((legend) => (
                            <LegendContainer key={legend.name}>
                                <Legend legend={legend.color} />
                                <Text>{legend.name}</Text>
                            </LegendContainer>
                        ))
                    }
                </LegendsContainer>
            </HeaderContainer>
            {
                !chartData && (
                    <EmptyContainer>
                        <Text>No data found</Text>
                    </EmptyContainer>
                )
            }
            {
                !!chartData?.options && (
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={chartData.options}
                    />
                )
            }
        </SourceWiseSpendContainer>
    );
}

export default SourceWiseSpend;
