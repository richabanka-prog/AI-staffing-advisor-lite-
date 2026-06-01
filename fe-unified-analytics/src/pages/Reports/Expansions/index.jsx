import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { ExpansionsReportContainer } from "./styles";
import { EmptyContainer } from "../styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";
import EmptyText from "../../../components/common/EmptyText";

import { EXPANSIONS_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchReportData } from "../../../api/reports";
import {
  formatNumberThousandSeparated,
  formatUAData,
  getCurrencySign,
  parseCurrency,
} from "../../../utils/helpers";
import { parseColumnsForTable, parsePinnedColumns } from "../apiHelpers";
import { EXPANSIONS_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants";
import { buildApi, REPORT_API_IDENTIFIER } from "./apiHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { calculateColumnSize } from "../../../utils/helpers";
import TableTooltip from "../../../components/common/TableTooltip";
import { TOTAL_CELL_TOOLTIP_TEXT } from "../../../constants/AppConstants";
import Icon from "../../../components/common/Icon";

const ExpansionsReport = ({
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

    const currency = getCurrencySign(
      data,
      REPORTS_CONFIG_MAP[EXPANSIONS_REPORT_TITLE].CURRENCY_KEY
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
        backgroundColor: "#F7FAFC",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`;
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>;
          }
          return [0, 1, 2, 3].includes(index) ? (
            <div style={{ minWidth: "10rem", wordBreak: "break-word" }}>{formatted}</div>
          ) : (
            formatted
          );
        },
        totalCell: ({ value }) => {
          if (item.dataTargetKey === totalLabelDimensionKey) {
            return (
              <div
                style={{
                  textAlign: "left",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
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
        backgroundColor: "#F7FAFC",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        cell: (cell) => {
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
          const formatted = `${formatUAData({ value, column: item.label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right", fontWeight: 600 }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, [data, columnSelections]);

  useEffect(() => {
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${EXPANSIONS_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(isLoading);
  }, [onLoad, isLoading]);

  return (
    <ExpansionsReportContainer>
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
    </ExpansionsReportContainer>
  );
};

export default ExpansionsReport;
