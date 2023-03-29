import React, { useMemo } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

import { SourceWiseSpendContainer, HeaderContainer, EmptyContainer, LegendsContainer, LegendContainer, Legend, Text } from './styles';
import { parseSpends, constructChartOptions } from './helpers';

import { Title } from '../../components/common';

const LEGENDS = ['Career Site', 'Organic', 'Paid'];

const SourceWiseSpend = ({ data }) => {
    const chartData = useMemo(() => {
        if (!!data.length) {
            const spendData = parseSpends(data);
            const options = constructChartOptions(spendData);
            return { options }
        }

        return null;
    }, [data]);

    return (
        <SourceWiseSpendContainer>
            <HeaderContainer>
                <Title text="Source wise spend" />
                <LegendsContainer>
                    {
                        LEGENDS.map((legend) => (
                            <LegendContainer key={legend}>
                                <Legend legend={legend} />
                                <Text>{legend}</Text>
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
