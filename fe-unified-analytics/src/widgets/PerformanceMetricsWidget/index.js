import React, { useEffect, useMemo, useState } from 'react';

import { Campaign, HeaderContainer, PerformanceMetricsContainer, TitleContainer, PaginationContainer } from './styles';

import { Title, Table, Dropdown, Pagination, Bullet } from '../../components/common';
import PerformanceFilters from './PerformanceFilters'
import BudgetSpend from './BudgetSpend';
import { parseColumns, parseMerticsData } from './helper';

const COMMON_COLUMNS = ['budget spent', 'projected spend', 'clicks', 'CPC', 'applies', 'CPA', 'hires', 'CPH'];

const getCampaignElement = (data) => (
    <Campaign>
        <Bullet type={data.status === 'A' ? 'success' : 'info'} />
        {data.name}
    </Campaign>
)

const PerformanceMetrics = ({ data, options, appliedFilter, onOptionChange }) => {
    const [metricOption, setMetricOption] = useState('');
    const [page, setPage] = useState(1);
    // const [filter, setFilter] = useState('');

    const onFilterChange = (option) => {
        // setFilter(option);
        setPage(1);
        if (onOptionChange) {
            onOptionChange(option);
        }
    }

    const filteredData = useMemo(() => {
        if (data?.length) {
            return data.slice((page - 1) * 10, ((page - 1) * 10) + 10)
        }
        return [];
    }, [page]);

    const tableData = useMemo(() => {
        if (!!filteredData?.length) {
            const tData = [];
            const columns = parseColumns(filteredData);
            const parsedData = parseMerticsData(filteredData);
            parsedData.forEach((campaign) => {
                tData.push({
                    id: campaign.name,
                    elements: [
                        {
                            id: 1,
                            element: getCampaignElement(campaign),
                        },
                        {
                            id: 2,
                            element: <BudgetSpend budget={campaign.budget} spend={campaign.spend} />,
                        },
                        {
                            id: 3,
                            element: campaign.projectedSpend,
                        },
                        {
                            id: 4,
                            element: campaign.clicks,
                        },
                        {
                            id: 5,
                            element: `$${campaign.cpc}`,
                        },
                        {
                            id: 6,
                            element: campaign.applies,
                        },
                        {
                            id: 7,
                            element: `$${campaign.cpa}`,
                        },
                        {
                            id: 8,
                            element: campaign.hires,
                        },
                        {
                            id: 9,
                            element: `$${campaign.cph}`,
                        }
                    ],
                });
            });

            return { data: tData, columns }
        }
        return null;
    }, [filteredData]);

    const pageCount = useMemo(() => {
        if (data?.length) {
            return Math.ceil(data.length / 10) || 1
        }
        return 0;
    }, [data]);

    const columns = useMemo(() => {
        return [metricOption, ...COMMON_COLUMNS];
    }, [metricOption]);

    useEffect(() => {
        if (options?.mainDashboardFilter) {
            setMetricOption(options.mainDashboardFilter);
        }
    }, [options]);

    return (
        <PerformanceMetricsContainer>
            <HeaderContainer>
                <TitleContainer>
                    <Title text="Performance metrics" />
                    {/* <Dropdown
                        options={METRICS_OPTIONS}
                        selected={metricOption}
                        className="Table-dropdown"
                        onChange={(option) => setMetricOption(option)}
                    /> */}
                </TitleContainer>
                <PerformanceFilters
                    options={options?.options}
                    selected={appliedFilter}
                    onFilterChange={onFilterChange}
                />
            </HeaderContainer>
            <Table
                columns={columns}
                data={tableData?.data}
            />
            <PaginationContainer>
                <Pagination
                    pageCount={pageCount}
                    currentPage={page}
                    onPageChange={setPage}
                />
            </PaginationContainer>
        </PerformanceMetricsContainer>
    );
}

export default PerformanceMetrics;
