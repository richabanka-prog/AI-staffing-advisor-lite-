import React, { useEffect, useMemo, useState } from 'react';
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

const PublisherAnalysisWidget = ({ data, options }) => {
    const [compareOption, setCompareOption] = useState(null);

    const chartOptions = useMemo(() => {
        if (!!data?.length && compareOption) {
            const parsedData = parseData(data);
            const [key1, key2] = compareOption.display.split(' vs ');
            const [valueKey1, valueKey2] = compareOption.keys;
            const options = constructChart(parsedData, valueKey1, 'view_combined_event.final_publisher_name');
            const legends = getLegends(parsedData, 'view_combined_event.final_publisher_name');
            const circles = generateCircles(parsedData, valueKey1);
            return { options, legends, circles }
        }

        return null;
    }, [data, compareOption]);

    useEffect(() => {
        if (options?.length) {
            setCompareOption(options[0]);
        }
    }, [options])

    return (
        <PublisherAnalysisContainer>
            <TextContainer>
                <HeaderContainer>
                    <Filters>
                        <Title text="Publisher Analysis" />
                        <Dropdown
                            options={options}
                            idKey="display"
                            valueKey="display"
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
                        chartOptions?.legends?.map((legend) => (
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
                        chartOptions?.circles?.map((item) => item)
                    }

                </div>
            </ChartContainer>
        </PublisherAnalysisContainer>
    );
}

export default PublisherAnalysisWidget;
