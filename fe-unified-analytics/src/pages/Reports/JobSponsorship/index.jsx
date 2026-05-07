import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { JobSponsorshipContainer } from "./styles";
import { EmptyContainer } from "../styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";
import EmptyText from "../../../components/common/EmptyText";

import { JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchReportData } from "../../../api/reports";
import { formatUAData } from "../../../utils/helpers";
import { parseColumnsForTable, parsePinnedColumns } from "../apiHelpers";
import { buildApi, REPORT_API_IDENTIFIER } from "./apiHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { calculateColumnSize } from "../../../utils/helpers";

const JobSponsorshipReport = ({
  filters,
  advancedFilterOptions,
  columnSelections,
  isDownloading,
  onLoad,
  onDownload,
  tableSearchText,
  onTotalRecordsChange,
}) => {
  const { reports } = useGlobalDataStore(
    useShallow((state) => ({
      reports: state.reports,
    }))
  );

  const { dateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      dateFormat: state.dateFormat,
    }))
  );

  const {
    data: { data: { data: data = [] } = {} } = {},
    isPending: isLoading,
    isError,
  } = useFetchReportData(
    buildApi({
      filters,
      columns: columnSelections,
      advancedFilterOptions,
      reportId: reports?.find((report) => report.startsWith(REPORT_API_IDENTIFIER)),
      dateFormat,
    })
  );

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return [];

    const { dimensions, metrics } = parseColumnsForTable({
      dimensions: [columnSelections?.order[0]],
      metrics: [columnSelections?.order[1]],
    });

    if (!dimensions?.length || !metrics?.length) return [];

    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor: "#F7FAFC",
        align: "left",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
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
        totalCell: () => {
          if (item.label === "Event date") {
            return <div style={{ textAlign: "left", fontWeight: 600 }}>Total</div>;
          }
          return <div style={{ textAlign: "left", fontWeight: 600 }}>-</div>;
        },
        sortingFn: item.sortingFn || "alphanumeric",
      })),
      ...metrics.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "#F7FAFC",
        align: "right",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: item.label,
            placeholder: "-",
            type: "standard",
          })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        totalCell: ({ value }) => {
          const formatted = `${formatUAData({ value, column: item.label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right", fontWeight: 600 }}>{formatted}</div>;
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
      {isLoading && !isError && (
        <ReportsLoader isDownloading={isDownloading} onDownload={onDownload} />
      )}
      {isError && !columns?.length && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!isLoading && !!columns?.length && (
        <DataTable
          data={data}
          columns={columns}
          enableInfiniteScroll={true}
          pinnedColumns={parsePinnedColumns(columnSelections)}
          enableResizing={true}
          searchText={tableSearchText}
          showTotalRow={true}
          onFilteredRowCountChange={onTotalRecordsChange}
        />
      )}
    </JobSponsorshipContainer>
  );
};

export default JobSponsorshipReport;
