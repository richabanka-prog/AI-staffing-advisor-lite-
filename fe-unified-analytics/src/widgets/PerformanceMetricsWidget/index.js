import React, { useEffect, useMemo, useState } from "react";

import {
  Campaign,
  HeaderContainer,
  PerformanceMetricsContainer,
  TitleContainer,
  PaginationContainer,
  Body
} from "./styles";

import Title from "../../components/common/Title";
import Table from "../../components/common/Table";
import Dropdown from "../../components/common/Dropdown";
import Pagination from "../../components/common/Pagination";
import Bullet from "../../components/common/Bullet";

import PerformanceFilters from "./PerformanceFilters";
import BudgetSpend from "./BudgetSpend";
import { parseColumns, parseMerticsData } from "./helper";
import { DATE_OPTIONS } from '../../constants/AppConstants'

const COMMON_COLUMNS = [
  "budget spent",
  "projected spend",
  "clicks",
  "CPC",
  "applies",
  "CPA",
  "hires",
  "CPH",
];

const getCampaignElement = (data) => (
  <Campaign>
    <Bullet type={data.status === "A" ? "success" : "info"} />
    {data.name}
  </Campaign>
);

const PerformanceMetrics = ({
  data,
  options,
  appliedFilter,
  appliedDateFilter,
  onOptionChange,
}) => {
  const [metricOption, setMetricOption] = useState("");
  const [page, setPage] = useState(1);
  // const [filter, setFilter] = useState('');

  const onFilterChange = (option) => {
    // setFilter(option);
    setPage(1);
    if (onOptionChange) {
      onOptionChange(option);
    }
  };

  const filteredData = useMemo(() => {
    if (data?.length) {
      return data.slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length) {
      let tData = [];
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
              element: (
                <BudgetSpend budget={campaign.budget} spend={campaign.spend} />
              ),
            },
            {
              id: 3,
              element:
                campaign.projectedSpend === "N/A"
                  ? "-"
                  : `$${campaign.projectedSpend}`,
            },
            {
              id: 4,
              element: campaign.clicks === "N/A" ? "-" : campaign.clicks,
            },
            {
              id: 5,
<<<<<<< HEAD
              element: campaign.cpc !== "N/A" ? campaign.cpc : "-",
=======
              element: `${campaign.cpc !== "N/A" ? "$" : ""}${campaign.cpc === "N/A" ? "-" : campaign.cpc
                }`,
>>>>>>> 609fc84 (Bug fixes)
            },
            {
              id: 6,
              element: campaign.applies === "N/A" ? "-" : campaign.applies,
            },
            {
              id: 7,
<<<<<<< HEAD
              element: campaign.cpa !== "N/A" ? campaign.cpa : "-",
=======
              element: `${campaign.cpa !== "N/A" ? "$" : ""}${campaign.cpa === "N/A" ? "-" : campaign.cpa
                }`,
>>>>>>> 609fc84 (Bug fixes)
            },
            {
              id: 8,
              element: campaign.hires === "N/A" ? "-" : campaign.hires,
            },
            {
              id: 9,
              element: `${campaign.cph !== "N/A" ? "$" : ""}${campaign.cph === "N/A" ? "-" : campaign.cph
                }`,
            },
          ],
        });
      });

      if (appliedDateFilter === 'this month' || (DATE_OPTIONS.find(item => item.key === 'this month').getDateFilterString() === appliedDateFilter)) {
<<<<<<< HEAD
        return tData;
      }
      return tData.map(item => ({ id: item.id, elements: item.elements.filter((_, index) => index !== 2) }))
=======
        tData = tData.map(item => ({ id: item.id, elements: item.elements.filter((_, index) => index !== 1 && index !== 2) }))
      }

      return tData;
>>>>>>> 609fc84 (Bug fixes)
    }
    return null;
  }, [filteredData, appliedDateFilter]);

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  const columns = useMemo(() => {
    let cols = [metricOption, ...COMMON_COLUMNS];
    if (appliedDateFilter === 'this month' || (DATE_OPTIONS.find(item => item.key === 'this month').getDateFilterString() === appliedDateFilter)) {
      return cols;
    }
    return cols.filter((_, index) => index !== 2);
  }, [metricOption, appliedDateFilter]);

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
      <Body>
        <Table columns={columns} data={tableData} />
        {pageCount > 0 && (
          <PaginationContainer>
            <Pagination
              pageCount={pageCount}
              currentPage={page}
              onPageChange={setPage}
            />
          </PaginationContainer>
        )}
      </Body>
    </PerformanceMetricsContainer>
  );
};

export default PerformanceMetrics;
