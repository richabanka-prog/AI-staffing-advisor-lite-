import React, { useMemo } from 'react';
import styled from 'styled-components';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';

const HiringFunnelContainer = styled.div`
  width: 100%;
  background: #FFFFFF;
  margin: 10px;
`;
const EmptyContainer = styled.div`
    width: 100%;
    min-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
`;
const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;
const HeaderContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 15px 20px;
`;
const Link = styled.a`
  color: #283593;
  font-size: 1.1rem;
  cursor: pointer;
`;
const StatsContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
`;
const Stats = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    gap: 5px;
    border-right: 1px solid #E2E8F0;
`;
const Title = styled.span`
    font-size: 1.1rem;
    font-weight: 500;
    color: #374151;
`;
const Value = styled.span`
    font-size: 1.5rem;
    font-weight: 800;
    color: #252F3F;
`;
const Stat = styled.span`
    font-size: 1.1rem;
    font-weight: 400;
    color: #7F7F7F;
`;

const HiringFunnelWidget = ({ hiringFunnel }) => {
    const chartData = useMemo(() => {
        if (!!hiringFunnel.length) {
            const { clicks, apply_start, applies, hires } = hiringFunnel[0]
            const CTAS = (apply_start.value * 100) / clicks.value;
            const CTA = (applies.value * 100) / clicks.value;
            const ATH = (hires.value * 100) / hires.value;
            const stats = [
                { title: 'Clicks', value: clicks.value },
                { title: 'Apply Start', value: apply_start.value, stat: `${CTAS}% CTAS` },
                { title: 'Applies', value: applies.value, stat: `${CTA}% CTA` },
                { title: 'Hires', value: hires.value, stat: `${ATH}% ATH` }
            ];
            const options = {
                title: {
                    text: '',
                },
                xAxis: {
                    visible: false,
                    legend: {
                        enabled: false
                    }
                },
                yAxis: {
                    visible: false,
                    legend: {
                        enabled: false
                    }
                },
                legend: {
                    enabled: false
                },
                tooltip: {
                    enabled: false
                },
                series: [{
                    type: 'areaspline',
                    data: [clicks.value, apply_start.value, applies.value, hires.value, hires.value],
                    zoneAxis: 'x',
                    zones: [{
                        value: 1,
                        color: '#4f5bc0'
                    }, {
                        value: 2,
                        color: '#64acf2'
                    }, {
                        value: 3,
                        color: '#57c2df'
                    }, {
                        color: '#86b98f'
                    }]
                }]
            }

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
                    <Title>Hiring funnel</Title>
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
                                <Stats>
                                    <Title>{stat.title}</Title>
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
        </HiringFunnelContainer>
    );
}

export default HiringFunnelWidget;
