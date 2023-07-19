import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  Campaign,
  HeaderContainer,
  PerformanceMetricsContainer,
  TitleContainer,
  PaginationContainer,
  Body,
  ProjectedSpend,
  Pacing,
} from "./styles";

import Title from "../../components/common/Title";
import Table from "../../components/common/Table";
import Pagination from "../../components/common/Pagination";
import Bullet from "../../components/common/Bullet";

import PerformanceFilters from "./PerformanceFilters";
import { parseMetricsData } from "./helper";
import { DATE_OPTIONS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { getCurrencyKey } from "../../utils/helpers";

const COMMON_COLUMNS = [
  "spend",
  "budget",
  "projected spend",
  "clicks",
  "CPC",
  "applies",
  "CPA",
  "CTA %",
  "hires",
  "CPH",
];

const PerformanceMetrics = ({
  data,
  options,
  appliedFilter,
  appliedDateFilter,
  onLocalFilterChange,
  onGlobalFilterChange,
}) => {
  const [metricOption, setMetricOption] = useState("");
  const [page, setPage] = useState(1);
  // const [filter, setFilter] = useState('');

  const currencyKey = getCurrencyKey(data);

  const onFilterChange = (option) => {
    // setFilter(option);
    setPage(1);
    if (onLocalFilterChange) {
      onLocalFilterChange({
        performanceMetricSort: option,
      });
    }
  };

  const getCampaignElement = useCallback(
    (data) => {
      return (
        <Campaign
          active={
            !!options?.mainDashboardFilter
              .toLocaleLowerCase()
              .includes("campaign") ||
            !!options?.mainDashboardFilter
              .toLocaleLowerCase()
              .includes("job group")
          }
          onClick={() => {
            console.log("data, options", data, options);
            if (
              onGlobalFilterChange &&
              !!options?.mainDashboardFilter
                .toLocaleLowerCase()
                .includes("campaign")
            ) {
              console.log("campaign", data, options);
              onGlobalFilterChange({
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: data.campaignId,
              });
              return;
            }
            if (
              onGlobalFilterChange &&
              !!options?.mainDashboardFilter
                .toLocaleLowerCase()
                .includes("job group")
            ) {
              console.log("job group", data, options);
              onGlobalFilterChange({
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: data.jobGroupId,
              });
            }
          }}
        >
          <Bullet type={data.status === "A" ? "success" : "info"} />
          {data.name}
        </Campaign>
      );
    }, [data])

  const getProjectedSpend = useCallback(
    (data) => {
      if (data.projectedSpend === "N/A") return "-";
      const { projectedSpend, pacing } = data;
      const pacingNum = Number(pacing.split("%")[0]);
      let color = (() => {
        if (pacingNum < 70 || pacingNum > 105) return "#E06553";
        if (
          (pacingNum > 70 && pacingNum <= 85) ||
          (pacingNum > 100 && pacingNum <= 105)
        )
          return "#EC9135";
        if (pacingNum > 85 && pacingNum <= 100) return "#5D9D52";
      })();
      return (
        <ProjectedSpend>
          {projectedSpend}&nbsp;
          {!!pacing && (
            <span>
              (<Pacing color={color}>{pacing}</Pacing>)
            </span>
          )}
        </ProjectedSpend>
      );
    },
    [data]
  );

  const filteredData = useMemo(() => {
    if (data?.length) {
      return data.slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page, data]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length) {
      let tData = [];
      const parsedData = parseMetricsData(filteredData, currencyKey);
      parsedData.forEach((campaign, index) => {
        tData.push({
          id: JSON.stringify(campaign),
          elements: [
            {
              id: 1,
              element: getCampaignElement(campaign),
            },
            {
              id: 2,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.spend === "N/A" ? "-" : campaign.spend}
                </div>
              ),
            },
            {
              id: 3,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.budget === "N/A" || campaign.budget === 0
                    ? "-"
                    : campaign.budget}
                </div>
              ),
            },
            {
              id: 4,
              element: (
                <div className="right-aligned Table__text">
                  {getProjectedSpend(campaign)}
                </div>
              ),
            },
            {
              id: 5,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.clicks === "N/A" ? "-" : campaign.clicks}
                </div>
              ),
            },
            {
              id: 6,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.cpc !== "N/A" ? campaign.cpc : "-"}
                </div>
              ),
            },
            {
              id: 7,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.applies === "N/A" ? "-" : campaign.applies}
                </div>
              ),
            },
            {
              id: 8,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.cpa !== "N/A" ? campaign.cpa : "-"}
                </div>
              ),
            },
            {
              id: 9,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.cta || "-"}
                </div>
              ),
            },
            {
              id: 10,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.hires === "N/A" ? "-" : campaign.hires}
                </div>
              ),
            },
            {
              id: 11,
              element: (
                <div className="right-aligned Table__text">
                  {campaign.cph === "N/A" ? "-" : campaign.cph}
                </div>
              ),
            },
          ],
        });
      });

      if (
        appliedDateFilter === "this month" ||
        DATE_OPTIONS.find(
          (item) => item.key === "this month"
        ).getDateFilterStringTillEnd() === appliedDateFilter
      ) {
        return tData;
      }
      return tData.map((item) => ({
        id: item.id,
        elements: item.elements.filter(
          (_, index) => index !== 2 && index !== 3
        ),
      }));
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
    if (
      appliedDateFilter === "this month" ||
      DATE_OPTIONS.find(
        (item) => item.key === "this month"
      ).getDateFilterStringTillEnd() === appliedDateFilter
    ) {
      return cols;
    }
    return cols.filter((_, index) => index !== 2 && index !== 3);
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
          <Title text="Performance breakdown" />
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
