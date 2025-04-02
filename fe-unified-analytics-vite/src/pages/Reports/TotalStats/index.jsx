import React, { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { TotalStatsContainer } from "./styles"

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';

import { TOTAL_STATS_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchTotalStatsData } from '../../../api/reports';
import { formatUAData, getCurrencySign } from '../../../utils/helpers'
import { buildPayload, parseColumnsForTable, parseLookerFilters, parsePinnedColumns } from "../apiHelpers"
import { REPORTS_CONFIG_MAP, TOTAL_STATS_REPORT_TITLE } from '../../../constants/ReportsConstants';
import { useGlobalDataStore } from '../../../stores/global';

const TotalStatsReport = ({
  lookFilters,
  advancedFilters,
  columnSelections,
  pinnedColumns,
  page,
  onPageCountChange,
  isDownloading,
  onPinnedColumnsChange,
  onLoad,
  onDownload
}) => {
  const { models } = useGlobalDataStore(useShallow((state) => ({
    models: state.models,
  })))

  const {
    data: { data = [] } = {},
    status,
  } = useFetchTotalStatsData(
    buildPayload(lookFilters, columnSelections, advancedFilters, TOTAL_STATS_REPORT_TITLE, models),
    parseLookerFilters(lookFilters, columnSelections, advancedFilters, TOTAL_STATS_REPORT_TITLE)
  );

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return []

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[TOTAL_STATS_REPORT_TITLE].CURRENCY_KEY)

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })

    if (!dimensions?.length && !metrics?.length) return []

    return [
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return (index === 0 || index === 1) ? <div style={{ minWidth: "16rem", wordBreak: "break-word" }}>{formatted}</div> : formatted
        },
        sortingFn: item.sortingFn || "alphanumeric"
      })),
      ...metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: metrics[index].label, placeholder: "-", type: "standard" })}`
          return <div style={{ textAlign: "right" }}>{formatted}</div>
        },
        sortingFn: "alphanumeric"
      }))
    ]
  }, [data, columnSelections])

  useEffect(() => {
    window.dataLayer.push({ event: 'pageview', page: `reports/${TOTAL_STATS_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

  useEffect(() => {
    onLoad(status !== "success")
  }, [status, onLoad])

  return (
    <TotalStatsContainer>
      {
        (status !== "success") && (
          <ReportsLoader
            isDownloading={isDownloading}
            onDownload={onDownload}
          />
        )
      }
      {
        (status === "success" && !!columns?.length) && (
          <DataTable
            data={data}
            columns={columns}
            pinnedColumns={parsePinnedColumns(columnSelections)}
            className="TotalStatsTable"
            page={page}
            pageSize={25}
            onPageCountChange={onPageCountChange}
            onPinnedColumnsChange={onPinnedColumnsChange}
          />
        )
      }
    </TotalStatsContainer>
  );
}

export default TotalStatsReport;
