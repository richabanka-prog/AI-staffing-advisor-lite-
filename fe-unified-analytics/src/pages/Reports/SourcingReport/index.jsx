import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { SourcingReportContainer } from "./styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";

import { CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchCampaignPerformanceData } from "../../../api/reports";
import { formatUAData, getCurrencySign } from "../../../utils/helpers";
import {
  buildPayload,
  parseColumnsForTable,
  parseLookerFilters,
  parsePinnedColumns,
} from "../apiHelpers";
import { CAMPAIGN_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants";
import { useGlobalDataStore } from "../../../stores/global";
import mainData from "./hca_sample_data.json";
import inProgressData from "./in_progress_report.json";
import scheduledHiresData from "./scheduled_hires_report.json";
import weeklyData from "./weekly_report.json";
import monthlyData from "./monthly_report.json";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const SourcingReport = ({
  lookFilters,
  advancedFilters,
  columnSelections,
  pinnedColumns,
  page,
  onPageCountChange,
  isDownloading,
  onPinnedColumnsChange,
  onLoad,
  onDownload,
}) => {
  const { views } = useGlobalDataStore(
    useShallow((state) => ({
      views: state.views,
    }))
  );
  const data = useMemo(() => {
    const filterId = lookFilters?.[LOOKER_FILTER_KEYS.FILTER_ID];
    if (!filterId) return mainData;
    const view = views.find((view) => view.filterId === filterId);
    if (view?.name.toLocaleLowerCase().includes("in progress")) return inProgressData;
    if (view?.name.toLocaleLowerCase().includes("scheduled hires")) return scheduledHiresData;
    if (view?.name.toLocaleLowerCase().includes("weekly")) return weeklyData;
    if (view?.name.toLocaleLowerCase().includes("monthly")) return monthlyData;
    return [];
  }, [lookFilters, views]);

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return [];

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[CAMPAIGN_REPORT_TITLE].CURRENCY_KEY);

    const { dimensions, metrics } = parseColumnsForTable({
      dimensions: [columnSelections?.order[0]],
      metrics: [columnSelections?.order[1]],
    });

    if (!dimensions?.length && !metrics?.length) return [];

    return [
      ...dimensions.map((item) => ({
        header: item.name,
        accessorFn: (row) => row[item.key],
        id: JSON.stringify(item),
        backgroundColor:
          "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`;
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>;
          }
          return formatted;
        },
        sortingFn: item.sortingFn || "alphanumeric",
      })),
      ...metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.name}</div>,
        accessorFn: (row) => row[item.key] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor:
          "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: metrics[index].name, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, [data, columnSelections]);

  useEffect(() => {
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(false);
  }, [onLoad]);

  return (
    <SourcingReportContainer>
      {/* {
        (status !== "success") && (
          <ReportsLoader
            isDownloading={isDownloading}
            onDownload={onDownload}
          />
        )
      } */}
      {!!columns?.length && (
        <DataTable
          data={data}
          columns={columns}
          pinnedColumns={parsePinnedColumns(columnSelections)}
          className="CampaignPerformanceTable"
          onPinnedColumnsChange={onPinnedColumnsChange}
          page={page}
          pageSize={25}
          onPageCountChange={onPageCountChange}
        />
      )}
    </SourcingReportContainer>
  );
};

export default SourcingReport;
