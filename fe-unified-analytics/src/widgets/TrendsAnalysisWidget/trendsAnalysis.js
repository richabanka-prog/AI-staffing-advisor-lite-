import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";

import { Title, Dropdown } from '../../components/common';

import { constructChart, parseData } from "./trendsAnalysis.helper";
import {
    EmptyContainer,
    HeaderLeft,
    HeaderContainer,
    Legend,
    TextContainer,
} from "./styles";
import { Text } from "../../components/common/Title/styles";

//For looker customisation
const TrendsAnalysisContainer = styled.div`
  padding: 0 1rem;
  background-color: white;
  /* flex: 1; */
  grid-area: seven;
  max-height: 500px;
  /* border: 1px solid rgb(226, 232, 240); */
  border-radius: 0.5rem;
`;

const getTrendsAnalysisLegend = (option) => {
    return (
        <Legend>
            <div>{option}</div>
        </Legend>
    );
};

const getPeriodCompareLegend = (option) => {
    return (
        <Legend>
            <div>
                <span className="l1" />
                &nbsp;&nbsp;
                <span>Compare:&nbsp;</span> {option}
            </div>
        </Legend>
    );
};

const PERIOD_COMPARE_OPTIONS = [
    {
        id: 1,
        value: `Preceding period 
  (match day of week)`,
    },
    {
        id: 2,
        value: `Same period last year
  (match day of week)`,
    },
    { id: 3, value: "Preceding period" },
    { id: 4, value: "Same period last year" },
];

const TrendAnalysis = ({ data: trendAnalysisData, options, onFilterChange }) => {
    const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);
    const [periodcompareOption, setPeriodCompareOption] = useState(
        PERIOD_COMPARE_OPTIONS[0]
    );

    const onOptionChange = (option) => {
        setTrendAnalysisOption(option);
        if (onFilterChange) {
            onFilterChange(option)
        }
    }

    const chartOptions = useMemo(() => {
        if (trendAnalysisData?.length && trendAnalysisOption?.key) {
            const key = trendAnalysisOption.key;
            const options = constructChart(trendAnalysisData, key);
            return options;
        }

        return null;
    }, [trendAnalysisData, trendAnalysisOption]);

    const dateString = useMemo(() => {
        const d = new Date();
        const year = d.getFullYear();
        const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0);
        const month = d.toLocaleString('default', { month: 'short' });
        return `This month: 01 ${month} - ${lastDay.getDate()}, ${month}, ${year}`
    }, []);

    useEffect(() => {
        if (options?.length) {
            setTrendAnalysisOption(options[0])
        }
    }, [options])

    return (
        <TrendsAnalysisContainer>
            <TextContainer>
                <HeaderContainer>
                    <HeaderLeft>
                        <Title text="Trends Analysis" />
                        <Dropdown
                            options={options}
                            idKey='key'
                            valueKey='display'
                            selected={trendAnalysisOption}
                            onChange={onOptionChange}
                            displayFormatter={getTrendsAnalysisLegend}
                        />
                    </HeaderLeft>
                    <HeaderLeft>
                        <Text>
                            <Legend>
                                {/* <span className="l2"> */}
                                {dateString}
                                {getPeriodCompareLegend("Preceding period")}
                                {/* </span> */}
                            </Legend>
                        </Text>
                        {/* <Dropdown
                            options={PERIOD_COMPARE_OPTIONS}
                            selected={periodcompareOption}
                            onChange={(option) => setPeriodCompareOption(option)}
                            displayFormatter={getPeriodCompareLegend}
                        /> */}
                    </HeaderLeft>
                </HeaderContainer>
                {!chartOptions && (
                    <EmptyContainer>
                        <Text>No data found</Text>
                    </EmptyContainer>
                )}
            </TextContainer>
            {!!chartOptions && (
                <HighchartsReact highcharts={Highcharts} options={chartOptions} />
            )}
        </TrendsAnalysisContainer>
    );
};

export default TrendAnalysis;
