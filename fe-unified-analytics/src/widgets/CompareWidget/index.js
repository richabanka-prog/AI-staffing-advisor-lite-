import React, { useEffect, useMemo, useState } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';
import HC_rounded from "highcharts-rounded-corners";

import { CompareContainer, TextContainer, HeaderContainer, Link, EmptyContainer, Text, Label, Filters, Legend, CompareinnerContainer } from './styles';
import { constructChart, parseData } from './helpers';

import { Title, Dropdown } from '../../components/common';

HC_rounded(Highcharts);

const getLegend = (option) => {
    const [legend1, legend2] = option.split('vs');
    return <Legend>
        <div><span className='l1' />{legend1}</div>
        <span>vs</span>
        <div><span className='l2' />{legend2}</div>
    </Legend>
}

const CompareWidget = ({ data, options, onOptionChange }) => {
    const [compareOption, setCompareOption] = useState(null);
    const [isRatioChecked, toggleRatio] = useState(false);

    const chartOptions = useMemo(() => {
        if (!!data?.length && compareOption) {
            const [displayKey1, displayKey2] = compareOption.display.split(' vs ');
            const [valueKey1, valueKey2] = compareOption.keys;
            const options = constructChart(data, displayKey1, displayKey2, valueKey1, valueKey2, isRatioChecked);
            return options
        }

        return null;
    }, [data, compareOption, isRatioChecked]);

    const onFilterChange = (option) => {
        setCompareOption(option);
        if (onOptionChange) {
            onOptionChange(option.value)
        }
    }

    const ratioText = useMemo(() => {
        if (!!compareOption) {
            const [displayKey1, displayKey2] = compareOption.display.split(' vs ');
            return `Plot ${displayKey1}/${displayKey2} ratio`;
        }
        return ''
    }, [compareOption]);

    useEffect(() => {
        if (options?.length) {
            setCompareOption(options[0]);
        }
    }, [options]);

    return (
        <CompareContainer>
            <TextContainer>
                <HeaderContainer>
                    <CompareinnerContainer>
                        <Filters>
                            <Title text="Compare" />
                            <Dropdown
                                idKey='display'
                                valueKey='display'
                                options={options}
                                selected={compareOption}
                                onChange={onFilterChange}
                                displayFormatter={getLegend}
                            />
                        </Filters>
                        <Label>
                            <input type="checkbox" onChange={(e) => toggleRatio(e.target.checked)} />
                            {ratioText}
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
