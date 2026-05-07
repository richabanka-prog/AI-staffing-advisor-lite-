import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { Link, useSearchParams } from "react-router-dom";

import { JobPerformanceContainer } from "./styles";
import { EmptyContainer } from "../styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";
import EmptyText from "../../../components/common/EmptyText";
import TableTooltip from "../../../components/common/TableTooltip";
import Icon from "../../../components/common/Icon";

import {
  EXPANSIONS_REPORT_ROUTE,
  JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER,
} from "../../../constants/AppRoutes";
import { useFetchReportData } from "../../../api/reports";
import {
  formatNumberThousandSeparated,
  formatUAData,
  getCurrencySign,
  parseCurrency,
} from "../../../utils/helpers";
import { parseColumnsForTable, parsePinnedColumns } from "../apiHelpers";
import {
  JOB_PERFORMANCE_REPORT_TITLE,
  REPORTS_CONFIG_MAP,
} from "../../../constants/ReportsConstants";
import { buildApi, REPORT_API_IDENTIFIER } from "./apiHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { calculateColumnSize } from "../../../utils/helpers";
import { getStatusIcon, getStatusText } from "../helpers";
import { GLOBAL_FILTER_KEYS, TOTAL_CELL_TOOLTIP_TEXT } from "../../../constants/AppConstants";

const JOB_REQ_ID_KEY = "Job req ID";
const CLIENT_ID_ROW_KEY = "Client ID";
const EXPANSIONS_COLUMN = "No of expansions";
const EXPANSIONS_JOB_REQ_ID_FILTER_TITLE = "Original req ID";

const buildExpansionsNavigationSearchParams = ({ searchParams, filters, row }) => {
  const params = new URLSearchParams(Object.fromEntries([...searchParams]));
  const globalClientId = filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
  if (!globalClientId) {
    const clientIdFromRow = row?.[CLIENT_ID_ROW_KEY];
    if (clientIdFromRow != null && String(clientIdFromRow).trim() !== "") {
      params.set(GLOBAL_FILTER_KEYS.CLIENT_ID, String(clientIdFromRow));
    }
  }
  return params.toString();
};

const JobPerformanceReport = ({
  filters,
  advancedFilterOptions,
  columnSelections,
  isDownloading,
  onLoad,
  onDownload,
  tableSearchText,
  onTotalRecordsChange,
}) => {
  let [searchParams] = useSearchParams();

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

    const currency = getCurrencySign(
      data,
      REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE].CURRENCY_KEY
    );

    const { dimensions, metrics } = parseColumnsForTable({
      dimensions: [columnSelections?.order[0]],
      metrics: [columnSelections?.order[1]],
    });

    if (!dimensions?.length && !metrics?.length) return [];
    const selectedDimensionOptions = (columnSelections?.dimensions || []).flatMap(
      (group) => group.options || []
    );
    const selectedDimensionKeys = new Set(
      selectedDimensionOptions.map((option) => (option.columnFilterKey ? option.name : option.key))
    );
    const firstSelectedDimension = dimensions.find((dimension) =>
      selectedDimensionKeys.has(dimension.dataTargetKey)
    );
    const totalLabelDimensionKey =
      firstSelectedDimension?.dataTargetKey || dimensions?.[0]?.dataTargetKey;

    return [
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        align: "left",
        cellOverflow: item.label === "Status" ? "visible" : "hidden",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        backgroundColor: "#F7FAFC",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`;
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>;
          }
          if (item.label === "Status") {
            const status = cell.getValue();
            if (status == null) return null;
            return (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TableTooltip
                  text={getStatusText(status)}
                  tooltipStyle={{
                    backgroundColor: "#fff",
                    color: "#718096",
                    fontSize: "12px",
                    fontWeight: "400",
                    arrowColor: "#fff",
                  }}
                >
                  <Icon name={getStatusIcon(status)} />
                </TableTooltip>
              </div>
            );
          }
          return index === 0 || index === 1 ? <div>{formatted}</div> : formatted;
        },
        totalCell: ({ value }) => {
          if (item.dataTargetKey === totalLabelDimensionKey) {
            return (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                  gap: "0.4rem",
                }}
              >
                Total
                <TableTooltip
                  text={TOTAL_CELL_TOOLTIP_TEXT}
                  tooltipStyle={{
                    backgroundColor: "#fff",
                    color: "#718096",
                    fontSize: "12px",
                    fontWeight: "400",
                    arrowColor: "#fff",
                  }}
                >
                  <Icon name="info" />
                </TableTooltip>
              </div>
            );
          }
          const formatted = `${formatUAData({ value, column: item.label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right", fontWeight: 600 }}>{formatted}</div>;
        },
        sortingFn: item.sortingFn || "alphanumeric",
      })),
      ...metrics.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        align: "right",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        backgroundColor: "#F7FAFC",
        cell: (cell) => {
          if (item.label === EXPANSIONS_COLUMN) {
            let link = null;
            const value = cell.getValue();
            if (!!value) {
              link = (
                <Link
                  to={{
                    pathname: `/reports/${EXPANSIONS_REPORT_ROUTE}`,
                    search: buildExpansionsNavigationSearchParams({
                      searchParams,
                      filters,
                      row: cell.row.original,
                    }),
                  }}
                  state={{
                    key: EXPANSIONS_JOB_REQ_ID_FILTER_TITLE,
                    matcher: "is",
                    value: cell.row.original[JOB_REQ_ID_KEY],
                  }}
                  style={{ color: "#303F9F", textDecoration: "underline", cursor: "pointer" }}
                >
                  {value}
                </Link>
              );
            }
            return <div style={{ textAlign: "right" }}>{link || "N/A"}</div>;
          }
          let formatted = "";
          if (item.label.toLocaleLowerCase() === "spend") {
            formatted = formatNumberThousandSeparated(
              cell.getValue() ? cell.getValue() : 0,
              parseCurrency(currency),
              "standard"
            );
          } else {
            formatted = `${formatUAData({ value: cell.getValue(), currency, column: item.label, placeholder: "-", type: "standard" })}`;
          }
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        totalCell: ({ value }) => {
          const formatted = `${formatUAData({ value, currency, column: item.label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right", fontWeight: 600 }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, [data, columnSelections, searchParams, filters]);

  useEffect(() => {
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${JOB_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(isLoading);
  }, [onLoad, isLoading]);

  return (
    <JobPerformanceContainer>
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
    </JobPerformanceContainer>
  );
};

export default JobPerformanceReport;
