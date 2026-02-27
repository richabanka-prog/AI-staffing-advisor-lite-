import React, { useEffect, useMemo } from "react";
import { useShallow } from 'zustand/react/shallow';

import { JobSponsorshipContainer } from "./styles";
import { EmptyContainer } from '../styles';

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";
import EmptyText from "../../../components/common/EmptyText";

import { JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchReportData } from "../../../api/reports";
import { formatUAData } from "../../../utils/helpers";
import { parseColumnsForTable, parsePinnedColumns } from '../apiHelpers';
import { buildApi, REPORT_API_IDENTIFIER } from "./apiHelpers";
import { useGlobalDataStore } from "../../../stores/global";

const JobSponsorshipReport = ({
  filters,
  advancedFilterOptions,
  columnSelections,
  page,
  onPageCountChange,
  isDownloading,
  onLoad,
  onDownload,
}) => {
  const { reports } = useGlobalDataStore(useShallow((state) => ({
    reports: state.reports,
  })))

  const {
    data: { data: { data: data = [] } = {} } = {},
    isPending: isLoading,
    isError,
  } = useFetchReportData(
    buildApi({
      filters,
      columns: columnSelections,
      advancedFilterOptions,
      reportId: reports?.find(report => report.startsWith(REPORT_API_IDENTIFIER))
    })
  )

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return []

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })

    if (!dimensions?.length || !metrics?.length) return []

    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor:
          "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: cell.column.columnDef.header,
            placeholder: "-",
            type: "standard",
          })}`;
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>;
          }
          return formatted;
        },
        sortingFn: item.sortingFn || "alphanumeric"
      })),
      ...metrics.map((item) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor:
          "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: item.label,
            placeholder: "-",
            type: "standard",
          })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, [columnSelections]);

  useEffect(() => {
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(isLoading);
  }, [isLoading, onLoad]);

  return (
    <JobSponsorshipContainer>
      {
        isLoading && !isError && (
          <ReportsLoader
            isDownloading={isDownloading}
            onDownload={onDownload}
          />
        )
      }
      {
        (isError && !columns?.length) && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        (!isLoading && !!columns?.length) && (
          <DataTable
            data={data}
            columns={columns}
            pinnedColumns={parsePinnedColumns(columnSelections)}
            page={page}
            pageSize={25}
            onPageCountChange={onPageCountChange}
          />
        )
      }
    </JobSponsorshipContainer>
  );
};

export default JobSponsorshipReport;
