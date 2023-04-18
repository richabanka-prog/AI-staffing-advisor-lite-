import React, { useEffect, useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import variablePie from 'highcharts/modules/variable-pie'
import HighchartsReact from 'highcharts-react-official';

import { RationalDistributionContainer, TextContainer, HeaderContainer, EmptyContainer, Text, ChartsContainer, Filters, Chart, ChartHeader, ChartTitle } from './styles';
import { constructDemographicChart, constructSourcesChart, constructTimeChart, parseTimeChartData, getCountries } from './helpers';

import { Title, Dropdown, Loader } from '../../components/common';

variablePie(Highcharts);

// const DEMOGRAPHIC_OPTIONS = [
//     { id: 1, value: 'United States' },
//     { id: 2, value: 'Europe' },
//     { id: 3, value: 'World' },
// ];

const SOURCES_OPTIONS = [
    { id: 1, value: 'Publishers' },
    { id: 2, value: 'Job Groups' }
];

const RationalDistributionWidget = ({ data, options }) => {
    const [rationalDistributionFilter, setRationalDistributionFilter] = useState(null);
    const [demographicOptions, setDemographicOptions] = useState(null);
    const [demographicFilter, setDemographicFilter] = useState(null);
    const [sourcesFilter, setSourcesFilter] = useState(SOURCES_OPTIONS[0])
    const [demographicChartOptions, setDemographicChartOptions] = useState(null);

    const sourcesChartOptions = useMemo(() => {
        if (!!data?.length && rationalDistributionFilter) {
            const key = rationalDistributionFilter.key;
            return constructSourcesChart(data, key);
        }

        return null;
    }, [data, rationalDistributionFilter]);

    const timeChartOptions = useMemo(() => {
        if (!!data?.length && rationalDistributionFilter) {
            const key = rationalDistributionFilter.key;
            return constructTimeChart(data, key);
        }

        return null;
    }, [data, rationalDistributionFilter]);

    useEffect(() => {
        const countries = getCountries(data);
        setDemographicOptions(countries)
        setDemographicFilter(countries.find((country) => country.value === 'United States'));
    }, [data]);

    useEffect(() => {
        let res = null;
        const get = async () => {
            const key = rationalDistributionFilter.key;
            res = await constructDemographicChart(data, demographicFilter?.value, key);
        }
        if (data?.length && rationalDistributionFilter) {
            get();
        }
        const timer = setTimeout(() => {
            setDemographicChartOptions(res);
        }, 900);
        return () => {
            clearTimeout(timer);
        }
    }, [data, rationalDistributionFilter, demographicFilter]);

    useEffect(() => {
        if (options?.length) {
            setRationalDistributionFilter(options[0])
        }
    }, options);

    return (
        <RationalDistributionContainer>
            <TextContainer>
                <HeaderContainer>
                    <Filters>
                        <Title text="Rational distribution on" />
                        <Dropdown
                            options={options}
                            idKey='key'
                            valueKey='display'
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
                        {/* <Dropdown
                            options={demographicOptions}
                            selected={demographicFilter}
                            className="Rational__Dropdown"
                            onChange={(option) => setDemographicFilter(option)}
                        /> */}
                        <span className='Demographic__label'>{demographicFilter?.value || ''}</span>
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
