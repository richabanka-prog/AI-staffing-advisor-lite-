import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
    TimeDistributionContainer,
    HeaderContainer,
    EmptyContainer,
    Text,
} from "./styles";
import { constructTimeChart } from "./helpers";
import { Title, Dropdown, } from '../../components/common';

const CUSTOM_OPTION_STYLE = {
    width: "auto",
};

const TimeDistributionWidget = ({ data, options }) => {
    const [timeFilter, setTimeFilter] = useState(null);

    const timeChartOptions = useMemo(() => {
        if (!!data?.length && timeFilter) {
            const key = timeFilter.key;
            return constructTimeChart(data, key);
        }

        return null;
    }, [data, timeFilter]);

    const onFilterChange = (option) => {
        setTimeFilter(option);
    }

    useEffect(() => {
        if (options?.length) {
            setTimeFilter(options[0]);
        }
    }, options);

    return (
        <TimeDistributionContainer>
            <HeaderContainer>
                <Title text="Time distribution on" />
                <Dropdown
                    idKey='display'
                    valueKey='display'
                    options={options}
                    selected={timeFilter}
                    onChange={onFilterChange}
                    customOptionStyle={CUSTOM_OPTION_STYLE}
                />
            </HeaderContainer>
            {
                !timeChartOptions && (
                    <EmptyContainer>
                        <Text>No data found</Text>
                    </EmptyContainer>
                )
            }
            {
                !!timeChartOptions && (
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={timeChartOptions}
                    />
                )
            }
        </TimeDistributionContainer>
    );
};

export default TimeDistributionWidget;
