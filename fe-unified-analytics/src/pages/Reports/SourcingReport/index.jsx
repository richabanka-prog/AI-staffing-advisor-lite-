import React, { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { SourcingReportContainer } from "./styles"

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';

import { CAMPAIGN_PERFORMANCE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchCampaignPerformanceData } from '../../../api/reports';
import { formatUAData, getCurrencySign } from '../../../utils/helpers'
import { buildPayload, parseColumnsForTable, parseLookerFilters, parsePinnedColumns } from "../apiHelpers"
import { CAMPAIGN_REPORT_TITLE, REPORTS_CONFIG_MAP } from '../../../constants/ReportsConstants';
import { useGlobalDataStore } from '../../../stores/global';
import sampleData from "../hca_sample_data.json"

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
  onDownload
}) => {

  // const { models } = useGlobalDataStore(useShallow((state) => ({
  //   models: state.models,
  // })))
  const data = sampleData

  // const {
  //   data: { data = [] } = {},
  //   status
  // } = useFetchCampaignPerformanceData(
  //   buildPayload(lookFilters, columnSelections, advancedFilters, CAMPAIGN_REPORT_TITLE, models),
  //   parseLookerFilters(lookFilters, columnSelections, advancedFilters)
  // );

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return []

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[CAMPAIGN_REPORT_TITLE].CURRENCY_KEY)

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })

    console.log({ columnSelections, dimensions, metrics })

    if (!dimensions?.length && !metrics?.length) return []

    return [
      ...dimensions.map((item) => ({
        header: item.name,
        accessorFn: (row) => row[item.key],
        id: JSON.stringify(item),
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return formatted
        },
        sortingFn: item.sortingFn || "alphanumeric"
      })),
      ...metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.name}</div>,
        accessorFn: (row) => row[item.key] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: metrics[index].name, placeholder: "-", type: "standard" })}`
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
    onLoad(false)
  }, [onLoad])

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
      {
        (!!columns?.length) && (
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
        )
      }
    </SourcingReportContainer>
  );
}

export default SourcingReport;
