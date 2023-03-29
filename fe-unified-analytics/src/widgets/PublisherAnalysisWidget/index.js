import React, { useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import variablePie from 'highcharts/modules/variable-pie'
import HighchartsReact from 'highcharts-react-official';

import {
    PublisherAnalysisContainer, TextContainer, HeaderContainer, EmptyContainer,
    Text, ChartContainer, Filters, LegendsContainer, LegendContainer, Legend, Circle
} from './styles';
import { constructChart } from './helpers';

import { Title, Dropdown } from '../../components/common';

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

const circles = () => {
    return Array.from(Array(5)).map((_, index) => (
        <Circle text={`$${index + 1}`} style={{ height: `${(index + 1) * 50}px`, width: `${(index + 1) * 50}px` }} />
    ))
}
console.log(circles)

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
                <div className='chart-container'>
                    {
                        !!chartOptions && (
                            <HighchartsReact
                                highcharts={Highcharts}
                                options={chartOptions}
                            />
                        )
                    }
                    {
                        circles().map((item) => item)
                    }

                </div>
            </ChartContainer>
        </PublisherAnalysisContainer>
    );
}

export default PublisherAnalysisWidget;
