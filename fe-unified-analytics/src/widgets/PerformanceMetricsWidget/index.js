import React, { useMemo, useState } from 'react';

import { Campaign, HeaderContainer, PerformanceMetricsContainer, TitleContainer, PaginationContainer } from './styles';

import { Title, Table, Dropdown, Pagination, Bullet } from '../../components/common';
import PerformanceFilters from './PerformanceFilters'
import BudgetSpend from './BudgetSpend';
import { parseColumns, parseMerticsData } from './helper';

const COMMON_COLUMNS = ['budget spent', 'projected spend', 'clicks', 'CPC', 'applies', 'CPA', 'hires', 'CPH'];

const METRICS_OPTIONS = [
    { id: 1, value: 'Campaigns' },
    { id: 2, value: 'Clients' },
    { id: 3, value: 'Job groups' }
]

const getCampaignElement = (data) => (
    <Campaign>
        <Bullet type={data.status === 'A' ? 'success' : 'info'} />
        {data.name}
    </Campaign>
)

const PerformanceMetrics = ({ data, options, onOptionChange }) => {
    const [metricOption, setMetricOption] = useState(METRICS_OPTIONS[0]);
    const [page, setPage] = useState(1);
    const [filter, setFilter] = useState('');

    const onFilterChange = (option) => {
        console.log('opt', option)
        setFilter(option);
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
        return [metricOption.value, ...COMMON_COLUMNS];
    }, [metricOption])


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
                    options={options}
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
