import React, { useMemo } from 'react';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

import { HiringFunnelContainer, TextContainer, HeaderContainer, Link, EmptyContainer, Stat, Stats, StatsContainer, Value } from './styles';
import { constructFunnelChart, parseFunnelData } from './helper';

import Title from '../common/Title';

const HiringFunnelWidget = ({ hiringFunnel }) => {
    const chartData = useMemo(() => {
        if (!!hiringFunnel.length) {
            const stats = parseFunnelData(hiringFunnel);
            const options = constructFunnelChart(hiringFunnel);

            return {
                stats, options
            }
        }

        return null;
    }, [hiringFunnel])

    return (
        <HiringFunnelContainer>
            <TextContainer>
                <HeaderContainer>
                    <Title text="Hiring funnel" />
                    <Link>View more</Link>
                </HeaderContainer>
                {
                    !chartData && (
                        <EmptyContainer>
                            <Stat>No data found</Stat>
                        </EmptyContainer>
                    )
                }
                <StatsContainer>
                    {
                        !!chartData?.stats && (
                            chartData.stats.map((stat) => (
                                <Stats key={stat.title}>
                                    <Title text={stat.title} />
                                    <Value>{stat.value}</Value>
                                    <Stat>{stat.stat || ''}</Stat>
                                </Stats>
                            ))
                        )
                    }
                </StatsContainer>
            </TextContainer>
            {
                !!chartData?.options && (
                    <HighchartsReact
                        highcharts={Highcharts}
                        options={chartData.options}
                    />
                )
            }
            {/* <div className="border border-1" />
            <div className="border border-2" />
            <div className="border border-3" /> */}
        </HiringFunnelContainer>
    );
}

export default HiringFunnelWidget;
