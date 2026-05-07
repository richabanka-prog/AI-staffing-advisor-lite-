import React, { useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { CampaignPerformanceContainer } from "./styles";
import { EmptyContainer } from "../styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";
import EmptyText from "../../../components/common/EmptyText";
import Icon from "../../../components/common/Icon";
import TableTooltip from "../../../components/common/TableTooltip";

import { CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchReportData } from "../../../api/reports";
import { formatUAData, getCurrencySign } from "../../../utils/helpers";
import { parseColumnsForTable, parsePinnedColumns } from "../apiHelpers";
import { CAMPAIGN_REPORT_TITLE, REPORTS_CONFIG_MAP } from "../../../constants/ReportsConstants";
import { buildApi, REPORT_API_IDENTIFIER } from "./apiHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { calculateColumnSize } from "../../../utils/helpers";
import { getStatusIcon, getStatusText } from "../helpers";
import { TOTAL_CELL_TOOLTIP_TEXT } from "../../../constants/AppConstants";

const CampaignPerformanceReport = ({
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

  console.log({ dateFormat });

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

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[CAMPAIGN_REPORT_TITLE].CURRENCY_KEY);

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
      ...dimensions.map((item) => ({
        header: item.label,
        align: "left",
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor: "#F7FAFC",
        cellOverflow: item.label === "Status" ? "visible" : "hidden",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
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
          return formatted;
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
      ...metrics.map((item, index) => ({
        header: item.label,
        align: "right",
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "#F7FAFC",
        size: item?.size ? item?.size : calculateColumnSize(item.label),
        minSize: calculateColumnSize(item.label),
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: metrics[index].label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        totalCell: ({ value }) => {
          const formatted = `${formatUAData({ value, currency, column: item.label, placeholder: "-", type: "standard" })}`;
          return <div style={{ textAlign: "right", fontWeight: 600 }}>{formatted}</div>;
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
    onLoad(isLoading);
  }, [onLoad, isLoading]);

  return (
    <CampaignPerformanceContainer>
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
    </CampaignPerformanceContainer>
  );
};

export default CampaignPerformanceReport;
