import React, { useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import variablePie from 'highcharts/modules/variable-pie'
import HighchartsReact from 'highcharts-react-official';

import { PublisherAnalysisContainer, TextContainer, HeaderContainer, EmptyContainer, Text, ChartContainer, Filters, LegendsContainer, LegendContainer, Legend } from './styles';
import { constructChart } from './helpers';

import Title from '../common/Title';
import Dropdown from '../common/Dropdown';

variablePie(Highcharts);

const LEGENDS = [
    { name: 'Indeed', color: '#5C6BC0' },
    { name: 'Monster', color: '#64B4F6' },
    { name: 'ZipRecruiter', color: '#4DCFE1' },
    { name: 'LinkedIn', color: '#7FC485' },
    { name: 'Other', color: '#9FA6B2' },
];

const COMPARE_OPTIONS = [
    { id: 4, value: 'Spend vs CTA' },
    { id: 5, value: 'Applies vs CTA' },
    { id: 6, value: 'Spend vs CPA' },
    { id: 7, value: 'Applies vs CPA' },
    { id: 3, value: 'Clicks vs CPA' },
    { id: 1, value: 'Spend vs CPC' },
    { id: 2, value: 'Clicks vs CPC' },
]

const PublisherAnalysisWidget = ({ data }) => {
    const [compareOption, setCompareOption] = useState(COMPARE_OPTIONS[0]);

    const chartOptions = useMemo(() => {
        if (!!data?.length) {
            const options = constructChart(data);

            return options
        }

        return null;
    }, [data]);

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
                        LEGENDS.map((legend) => (
                            <LegendContainer key={legend.name}>
                                <Legend color={legend.color} />
                                <Text>{legend.name}</Text>
                            </LegendContainer>
                        ))
                    }
                </LegendsContainer>
                {
                    !!chartOptions && (
                        <HighchartsReact
                            highcharts={Highcharts}
                            options={chartOptions}
                        />
                    )
                }
            </ChartContainer>
        </PublisherAnalysisContainer>
    );
}

export default PublisherAnalysisWidget;
