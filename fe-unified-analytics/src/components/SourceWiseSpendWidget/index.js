import React, { useMemo } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

import { SourceWiseSpendContainer, HeaderContainer, EmptyContainer, LegendsContainer, LegendContainer, Legend, Text, Title } from './styles';

import { parseSpends, constructChartOptions } from './helpers';

const LEGENDS = ['Career Site', 'Organic', 'Paid'];

const SourceWiseSpend = ({ sourceWiseSpend }) => {
    const chartData = useMemo(() => {
        if (!!sourceWiseSpend.length) {
            const data = parseSpends(sourceWiseSpend);
            const options = constructChartOptions(data);
            return { options }
        }

        return null;
    }, [sourceWiseSpend]);

    return (
        <SourceWiseSpendContainer>
            <HeaderContainer>
                <Title>Source wise spend</Title>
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
