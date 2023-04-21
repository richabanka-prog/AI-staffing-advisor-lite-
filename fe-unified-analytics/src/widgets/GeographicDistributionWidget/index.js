import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
    GeographicDistributionContainer,
    HeaderContainer,
    TitleContainer,
    EmptyContainer,
    Text,
} from "./styles";
import { constructDemographicChart } from "./helpers";
import { Title, Dropdown, Loader } from '../../components/common';

const CUSTOM_OPTION_STYLE = {
    width: "auto",
};

const GeographicDistributionWidget = ({ data, options }) => {
    const [filter, setFilter] = useState(null);
    const [chartOptions, setChartOptions] = useState(null)

    const onFilterChange = (option) => {
        setFilter(option);
    }

    useEffect(() => {
        if (options?.length) {
            setFilter(options[0]);
        }
    }, options);

    useEffect(() => {
        let res = null;
        const get = async () => {
            const key = filter?.key;
            res = await constructDemographicChart(
                data,
                'United States',
                key
            );
        };
        if (data?.length && filter) {
            get();
        }
        const timer = setTimeout(() => {
            setChartOptions(res);
        }, 900);
        return () => {
            clearTimeout(timer);
        };
    }, [data, filter]);

    return (
        <GeographicDistributionContainer>
            <HeaderContainer>
                <TitleContainer>
                    <Title text="Geographic distribution on" />
                    <Dropdown
                        idKey='display'
                        valueKey='display'
                        options={options}
                        selected={filter}
                        onChange={onFilterChange}
                        customOptionStyle={CUSTOM_OPTION_STYLE}
                    />
                </TitleContainer>
                <span className="Demographic__label">
                    United States
                </span>
            </HeaderContainer>
            {
                !chartOptions && (
                    <EmptyContainer>
                        <Loader />
                    </EmptyContainer>
                )
            }
            {
                !data?.length && (
                    <EmptyContainer>
                        <Text>No data found</Text>
                    </EmptyContainer>
                )
            }
            {
                !!chartOptions && (
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={chartOptions}
                        constructorType={"mapChart"}
                        key="mapChart"
                    />
                )
            }
        </GeographicDistributionContainer>
    );
};

export default GeographicDistributionWidget;
