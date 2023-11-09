import React, { useEffect, useMemo } from 'react';

import { CampaignPerformanceContainer } from "./styles"

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';

import { CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchCampaignPerformanceData } from '../../../api/reports';
import { formatUAData } from '../../../utils/helpers'
import { buildPayload, parseLookerFilters } from "../apiHelpers"

const CURRENCY_KEY = "entity_performance.currency"

const CampaignPerformanceReport = ({
  lookFilters,
  advancedFilters,
  columnSelections,
  pinnedColumns,
  isDownloading,
  onPinnedColumnsChange,
  onLoad,
  onDownload
}) => {
  const {
    data: { data = [] } = {},
    isLoading,
  } = useFetchCampaignPerformanceData(
    buildPayload(lookFilters, columnSelections, advancedFilters),
    parseLookerFilters(lookFilters, columnSelections, advancedFilters)
  );

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return []

    const currency = (() => {
      for (let i = 0; i < data.length; i++) {
        if (!!data[i]?.[CURRENCY_KEY]) {
          return data[i][CURRENCY_KEY]
        }
      }
    })()
    const dimensions = columnSelections.dimensions.flatMap(item => item.options.map(opt => ({ label: opt.name, dataTargetKey: opt.key })))
    const metrics = columnSelections.metrics.map(item => ({ label: item.name, dataTargetKey: item.key }))

    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return formatted
        },
        sortingFn: "alphanumeric"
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
    window.dataLayer.push({ event: 'pageview', page: `reports/${CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

  useEffect(() => {
    onLoad(isLoading)
  }, [isLoading, onLoad])

  return (
    <CampaignPerformanceContainer>
      {
        (isLoading) && (
          <ReportsLoader
            isDownloading={isDownloading}
            isLoading={isLoading}
            onDownload={onDownload}
          />
        )
      }
      {
        (!isLoading && !!columns?.length) && (
          <DataTable
            data={data}
            columns={columns}
            pinnedColumns={pinnedColumns}
            className="CampaignPerformanceTable"
            onPinnedColumnsChange={onPinnedColumnsChange}
          />
        )
      }
    </CampaignPerformanceContainer>
  );
}

export default CampaignPerformanceReport;
