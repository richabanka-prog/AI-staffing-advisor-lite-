import React, { useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

import { CompareContainer, TextContainer, HeaderContainer, Link, EmptyContainer, Text, Label, Filters, Legend, CompareinnerContainer } from './styles';
import { constructChart, parseData } from './helpers';

import { Title, Dropdown } from '../../components/common';

const getLegend = (option) => {
    const [legend1, legend2] = option.split('vs');
    return <Legend>
        <div><span className='l1' />{legend1}</div>
        <span>vs</span>
        <div><span className='l2' />{legend2}</div>
    </Legend>
}

const COMPARE_OPTIONS = [
    { id: 1, value: 'Spend vs Jobs' },
    { id: 2, value: 'Applies vs Jobs' },
    { id: 3, value: 'Clicks vs Jobs' },
    { id: 4, value: 'Spend vs CTA' },
    { id: 5, value: 'Applies vs CTA' }
]


const CompareWidget = ({ data, onOptionChange }) => {
    const [compareOption, setCompareOption] = useState(COMPARE_OPTIONS[0]);

    const chartOptions = useMemo(() => {
        if (!!data?.length) {
            const parsedData = parseData(data);
            const [key1, _, key2] = compareOption.value.split(' ');
            const options = constructChart(parsedData, key1.toLowerCase(), key2.toLowerCase());

            return options
        }

        return null;
    }, [data, compareOption]);

    const onFilterChange = (option) => {
        setCompareOption(option);
        if (onOptionChange) {
            onOptionChange(option.value)
        }
    }

    return (
        <CompareContainer>
            <TextContainer>
                <HeaderContainer>
                    <CompareinnerContainer>
                        <Filters>
                            <Title text="Compare" />
                            <Dropdown
                                options={COMPARE_OPTIONS}
                                selected={compareOption}
                                onChange={onFilterChange}
                                displayFormatter={getLegend}
                            />
                        </Filters>
                        <Label>
                            <input type="checkbox" />
                            Plot Spend/Job ratio
                        </Label>
                    </CompareinnerContainer>
                    {/* <Link>View more</Link> */}
                </HeaderContainer>
                {
                    !chartOptions && (
                        <EmptyContainer>
                            <Text>No data found</Text>
                        </EmptyContainer>
                    )
                }
            </TextContainer>
            {
                !!chartOptions && (
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={chartOptions}
                    />
                )
            }
        </CompareContainer>
    );
}

export default CompareWidget;
