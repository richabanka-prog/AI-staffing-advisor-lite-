import React, { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { SocialAnalyticsReportContainer, EmptyContainer } from "./styles"

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';
import EmptyText from '../../../components/common/EmptyText';

import { SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchReportData } from '../../../api/reports';
import { formatUAData, getCurrencySign } from '../../../utils/helpers'
import { SOCIAL_ANALYTICS_REPORT_TITLE, REPORTS_CONFIG_MAP } from '../../../constants/ReportsConstants';
import { useGlobalDataStore } from '../../../stores/global';
import { parseColumnsForTable, parsePinnedColumns } from '../apiHelpers';
import { buildApi, REPORT_API_IDENTIFIER } from './apiHelpers';

const SocialAnalyticsReport = ({
  filters,
  advancedFilterOptions,
  columnSelections,
  page,
  onPageCountChange,
  isDownloading,
  onLoad,
  onDownload
}) => {
  const { reports } =
    useGlobalDataStore(
      useShallow((state) => ({
        reports: state.reports,
      }))
    );

  const {
    data: { data: { data: data = [] } = {} } = {},
    status,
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

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[SOCIAL_ANALYTICS_REPORT_TITLE].CURRENCY_KEY)

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })

    if (!dimensions?.length && !metrics?.length) return []

    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return formatted
        },
        sortingFn: item.sortingFn || "alphanumeric",
        size: item.size || null
      })),
      ...metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey],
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
    window.dataLayer.push({ event: 'pageview', page: `reports/${SOCIAL_ANALYTICS_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

  useEffect(() => {
    onLoad(status !== "success")
  }, [onLoad, status])

  return (
    <SocialAnalyticsReportContainer>
      {
        (["loading"].includes(status)) && (
          <ReportsLoader
            isDownloading={isDownloading}
            onDownload={onDownload}
          />
        )
      }
      {
        (["success", "idle", "error"].includes(status) && !!columns?.length) && (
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
      {
        (["success", "idle", "error"].includes(status) && !columns?.length) && (
          <EmptyContainer>
            <EmptyText text="No data found" />
          </EmptyContainer>
        )
      }
    </SocialAnalyticsReportContainer>
  );
}

export default SocialAnalyticsReport;
