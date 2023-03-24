import React, { useMemo, useState } from 'react';

import { Campaign, HeaderContainer, PerformanceMetricsContainer, TitleContainer, PaginationContainer } from './styles';

import Title from '../common/Title';
import Table from '../common/Table';
import PerformanceFilters from './PerformanceFilters';
import Dropdown from '../common/Dropdown';
import Pagination from '../common/Pagination';
import Bullet from '../common/Bullet';
import BudgetSpend from './BudgetSpend';

const COMMON_COLUMNS = ['budget spent', 'projected spend', 'clicks', 'CPC', 'applies', 'CPA', 'hires', 'CPH'];

const METRICS_OPTIONS = [
    { id: 1, value: 'Campaigns' },
    { id: 2, value: 'Clients' },
    { id: 3, value: 'Job groups' }
]

const getCampaignElement = (data) => (
    <Campaign>
        <Bullet type={data.Status.value === 'Active' ? 'success' : 'info'} />
        {data.Campaign.value}
    </Campaign>
)

const PerformanceMetrics = ({ data }) => {
    const [metricOption, setMetricOption] = useState(METRICS_OPTIONS[0]);
    const [page, setPage] = useState(1);
    const [filter, setFilter] = useState('');

    const tableData = useMemo(() => {
        const tData = [];
        if (!!data?.data?.length) {
            data.data.forEach((campaign) => {
                tData.push({
                    id: campaign.id,
                    elements: [
                        {
                            id: 1,
                            element: getCampaignElement(campaign),
                        },
                        {
                            id: 2,
                            element: <BudgetSpend budget={campaign.Budget.value} spend={campaign.Spend.value} />,
                        },
                        {
                            id: 3,
                            element: `${campaign['Projected Spend'].value}K`,
                        },
                        {
                            id: 4,
                            element: campaign.Clicks.value,
                        },
                        {
                            id: 5,
                            element: `$${campaign.CPC.value}`,
                        },
                        {
                            id: 6,
                            element: campaign.Applies.value,
                        },
                        {
                            id: 7,
                            element: `$${campaign.CPA.value}`,
                        },
                        {
                            id: 8,
                            element: campaign.Hires.value,
                        },
                        {
                            id: 9,
                            element: `$${campaign.CPH.value}`,
                        },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 8,
                        //     element: campaign.Hires.value,
                        // },
                        // {
                        //     id: 9,
                        //     element: `$${campaign.CPH.value}`,
                        // },
                        // {
                        //     id: 6,
                        //     element: campaign.Applies.value,
                        // },
                        // {
                        //     id: 7,
                        //     element: `$${campaign.CPA.value}`,
                        // },
                    ],
                });
            });
        }
        return tData;
    }, [data]);

    const columns = useMemo(() => {
        return [metricOption.value, ...COMMON_COLUMNS];
    }, [metricOption])

    return (
        <PerformanceMetricsContainer>
            <HeaderContainer>
                <TitleContainer>
                    <Title text="Performance metrics by" />
                    <Dropdown
                        options={METRICS_OPTIONS}
                        selected={metricOption}
                        onChange={(option) => setMetricOption(option)}
                    />
                </TitleContainer>
                <PerformanceFilters
                    onFilterChange={setFilter}
                />
            </HeaderContainer>
            <Table
                columns={columns}
                data={tableData}
            />
            <PaginationContainer>
                <Pagination
                    pageCount={10}
                    currentPage={page}
                    onPageChange={setPage}
                />
            </PaginationContainer>
        </PerformanceMetricsContainer>
    );
}

export default PerformanceMetrics;
