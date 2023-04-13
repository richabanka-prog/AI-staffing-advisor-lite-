import React, { useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import variablePie from 'highcharts/modules/variable-pie'
import HighchartsReact from 'highcharts-react-official';

import {
    PublisherAnalysisContainer, TextContainer, HeaderContainer, EmptyContainer,
    Text, ChartContainer, Filters, LegendsContainer, LegendContainer, Legend
} from './styles';
import { constructChart, getLegends, parseData, generateCircles } from './helpers';

import { Title, Dropdown } from '../../components/common';

variablePie(Highcharts);

const COMPARE_OPTIONS = [
    { id: 4, value: 'Spend vs CPA' },
    { id: 5, value: 'Applies vs CTA' },
    { id: 6, value: 'Spend vs CTA' },
    { id: 7, value: 'Applies vs CPA' },
    { id: 3, value: 'Clicks vs CPA' },
    { id: 1, value: 'Spend vs CPC' },
    { id: 2, value: 'Clicks vs CPC' },
]

const PublisherAnalysisWidget = ({ data }) => {
    const [compareOption, setCompareOption] = useState(COMPARE_OPTIONS[0]);

    const chartOptions = useMemo(() => {
        if (!!data?.length) {
            const parsedData = parseData(data);
            const [key1, _, key2] = compareOption.value.split(' ');
            const options = constructChart(parsedData, key1.toLowerCase());
            const legends = getLegends(parsedData);
            const circles = generateCircles(parsedData, key2.toLowerCase());
            return { options, legends, circles }
        }

        return null;
    }, [data, compareOption]);

    return (
        <PublisherAnalysisContainer>
            <TextContainer>
                <HeaderContainer>
                    <Filters>
                        <Title text="Publisher Analysis" />
                        <Dropdown
                            options={COMPARE_OPTIONS}
                            selected={compareOption}
                            onChange={(option) => setCompareOption(option)}
                        />
                    </Filters>
                </HeaderContainer>
                {
                    !chartOptions && (
                        <EmptyContainer>
                            <Text>No data found</Text>
                        </EmptyContainer>
                    )
                }
            </TextContainer>
            <ChartContainer>
                <LegendsContainer>
                    {
                        chartOptions.legends.map((legend) => (
                            <LegendContainer key={legend.name}>
                                <Legend color={legend.color} />
                                <Text>{legend.name}</Text>
                            </LegendContainer>
                        ))
                    }
                </LegendsContainer>
                <div className='chart-container'>
                    {
                        !!chartOptions && (
                            <HighchartsReact
                                highcharts={Highcharts}
                                options={chartOptions.options}
                            />
                        )
                    }
                    {
                        chartOptions.circles.map((item) => item)
                    }

                </div>
            </ChartContainer>
        </PublisherAnalysisContainer>
    );
}

export default PublisherAnalysisWidget;
