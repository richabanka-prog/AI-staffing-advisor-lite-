import React, { useEffect, useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import variablePie from 'highcharts/modules/variable-pie'
import HighchartsReact from 'highcharts-react-official';

import { RationalDistributionContainer, TextContainer, HeaderContainer, EmptyContainer, Text, ChartsContainer, Filters, Chart, ChartHeader, ChartTitle } from './styles';
import { constructDemographicChart, constructSourcesChart, constructTimeChart, parseTimeChartData, getCountries } from './helpers';

import { Title, Dropdown, Loader } from '../../components/common';

variablePie(Highcharts);

const RATIONAL_DISTRIBUTION_OPTIONS = [
    { id: 1, value: 'Spend' },
    { id: 2, value: 'Clicks vs CPC' },
    { id: 3, value: 'Applies' },
    { id: 4, value: 'Hires' },
];

// const DEMOGRAPHIC_OPTIONS = [
//     { id: 1, value: 'United States' },
//     { id: 2, value: 'Europe' },
//     { id: 3, value: 'World' },
// ];

const SOURCES_OPTIONS = [
    { id: 1, value: 'Publishers' },
    { id: 2, value: 'Job Groups' }
];

const RationalDistributionWidget = ({ data }) => {
    const [rationalDistributionFilter, setRationalDistributionFilter] = useState(RATIONAL_DISTRIBUTION_OPTIONS[0]);
    const [demographicOptions, setDemographicOptions] = useState(null);
    const [demographicFilter, setDemographicFilter] = useState(null);
    const [sourcesFilter, setSourcesFilter] = useState(SOURCES_OPTIONS[0])
    const [demographicChartOptions, setDemographicChartOptions] = useState(null);

    const sourcesChartOptions = useMemo(() => {
        if (!!data?.length) {
            return constructSourcesChart(data);
        }

        return null;
    }, [data]);

    const timeChartOptions = useMemo(() => {
        if (!!data?.length) {
            return constructTimeChart(data);
        }

        return null;
    }, [data]);

    useEffect(() => {
        const countries = getCountries(data);
        setDemographicOptions(countries)
        setDemographicFilter(countries.find((country) => country.value === 'United States'));
    }, [data]);

    useEffect(() => {
        let res;
        const get = async () => {
            res = await constructDemographicChart(data, demographicFilter?.value);
        }
        get();
        const timer = setTimeout(() => {
            setDemographicChartOptions(res);
        }, 900);
        return () => {
            clearTimeout(timer);
        }
    }, [demographicFilter]);


    return (
        <RationalDistributionContainer>
            <TextContainer>
                <HeaderContainer>
                    <Filters>
                        <Title text="Rational distribution on" />
                        <Dropdown
                            options={RATIONAL_DISTRIBUTION_OPTIONS}
                            selected={rationalDistributionFilter}
                            onChange={(option) => setRationalDistributionFilter(option)}
                        />
                    </Filters>
                </HeaderContainer>
                {
                    !data && (
                        <EmptyContainer>
                            <Text>No data found</Text>
                        </EmptyContainer>
                    )
                }
            </TextContainer>
            <ChartsContainer>
                <Chart>
                    <ChartHeader>
                        <ChartTitle>time</ChartTitle>
                    </ChartHeader>
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={timeChartOptions}
                    />
                </Chart>
                <Chart>
                    <ChartHeader>
                        <ChartTitle>demographic</ChartTitle>
                        <Dropdown
                            options={demographicOptions}
                            selected={demographicFilter}
                            className="Rational__Dropdown"
                            onChange={(option) => setDemographicFilter(option)}
                        />
                    </ChartHeader>
                    {
                        !!demographicChartOptions && (

                            <HighchartsReact
                                highcharts={Highcharts}
                                options={demographicChartOptions}
                                constructorType={"mapChart"}
                                key="mapChart"
                            />
                        )
                    }
                    {
                        !demographicChartOptions && (
                            <div className='empty'>
                                <Loader />
                            </div>
                        )
                    }
                </Chart>
                <Chart>
                    <ChartHeader>
                        <ChartTitle>Publishers</ChartTitle>
                        {/* <Dropdown
                            options={SOURCES_OPTIONS}
                            selected={sourcesFilter}
                            className="Rational__Dropdown"
                            onChange={(option) => setSourcesFilter(option)}
                        /> */}
                    </ChartHeader>
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={sourcesChartOptions}
                    />
                </Chart>
            </ChartsContainer>
        </RationalDistributionContainer>
    );
}

export default RationalDistributionWidget;
