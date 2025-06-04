import React, { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { CareerSiteContainer } from "./styles"

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';

import { CAREER_SITE_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchCareerSiteData } from '../../../api/reports';
import { formatUAData, getCurrencySign } from '../../../utils/helpers'
import { CAREER_SITE_REPORT_TITLE, REPORTS_CONFIG_MAP } from '../../../constants/ReportsConstants';
import { useGlobalDataStore } from '../../../stores/global';
import { buildCareerSiteReportPayload, parsePinnedColumns, parseColumnsForTable, parseLookerFilters, getFormattedData, formatDataToType } from './helper';

const CareerSiteReport = ({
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
    status
  } = useFetchCareerSiteData(
    buildCareerSiteReportPayload(lookFilters, columnSelections, CAREER_SITE_REPORT_TITLE, models),
    parseLookerFilters(lookFilters, columnSelections, advancedFilters)
  );

  const formattedData = useMemo(() => {
    if (!data?.length || !columnSelections?.dimensions || !columnSelections?.metrics) return []
    return getFormattedData(data, columnSelections);
  }, [data, columnSelections])

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return []

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[CAREER_SITE_REPORT_TITLE].CURRENCY_KEY)

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })

    if (!dimensions?.length && !metrics?.length) return []
    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => formatDataToType(row[item.dataTargetKey], item.type),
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
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => formatDataToType(row[item.dataTargetKey], item.type),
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
    window.dataLayer.push({ event: 'pageview', page: `reports/${CAREER_SITE_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

  useEffect(() => {
    onLoad(status !== "success")
  }, [onLoad, status])

  return (
    <CareerSiteContainer>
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
            data={formattedData}
            columns={columns}
            pinnedColumns={parsePinnedColumns(columnSelections)}
            className="CareerSiteTable"
            onPinnedColumnsChange={onPinnedColumnsChange}
            page={page}
            pageSize={25}
            onPageCountChange={onPageCountChange}
          />
        )
      }
    </CareerSiteContainer>
  );
}

export default CareerSiteReport;
