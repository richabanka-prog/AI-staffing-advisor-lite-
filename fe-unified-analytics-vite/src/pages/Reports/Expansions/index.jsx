import React, { useEffect, useMemo } from 'react';

import { ExpansionsReportContainer } from './styles';

import DataTable from '../../../components/common/DataTable';
import ReportsLoader from '../../../components/common/ReportsLoader';

import { EXPANSIONS_REPORT_ROUTE_IDENTIFIER } from '../../../constants/AppRoutes';
import { useFetchExpansionsData } from '../../../api/reports';
import { formatNumberThousandSeparated, formatUAData, parseCurrency } from '../../../utils/helpers'
import { buildPayload, parseLookerFilters } from '../apiHelpers';
import { EXPANSIONS_REPORT_TITLE } from '../../../constants/ReportsConstants';

const CURRENCY_KEY = "expansion_report.currency"

const ExpansionsReport = ({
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
  } = useFetchExpansionsData(
    buildPayload(lookFilters, columnSelections, advancedFilters, EXPANSIONS_REPORT_TITLE),
    parseLookerFilters(lookFilters, columnSelections, advancedFilters, EXPANSIONS_REPORT_TITLE)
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
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return [0, 1, 2, 3].includes(index) ? <div style={{ minWidth: "16rem", wordBreak: "break-word" }}>{formatted}</div> : formatted
        },
        sortingFn: "alphanumeric"
      })),
      ...metrics.map(item => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          let formatted = ""
          if (item.label.toLocaleLowerCase() === "spend") {
            formatted = formatNumberThousandSeparated(cell.getValue() ? cell.getValue() : 0, parseCurrency(currency), "standard")
          } else {
            formatted = `${formatUAData({ value: cell.getValue(), currency, column: item.label, placeholder: "-", type: "standard" })}`
          }
          return <div style={{ textAlign: "right" }}>{formatted}</div>
        },
        sortingFn: "alphanumeric"
      }))
    ]
  }, [data, columnSelections])



  useEffect(() => {
    // Push a page view event to the data layer
    window.dataLayer.push({ event: 'pageview', page: `reports/${EXPANSIONS_REPORT_ROUTE_IDENTIFIER}` });
  }, []);

  useEffect(() => {
    onLoad(isLoading)
  }, [isLoading, onLoad])

  return (
    <ExpansionsReportContainer>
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
            className="ExpansionsTable"
            onPinnedColumnsChange={onPinnedColumnsChange}
          />
        )
      }
    </ExpansionsReportContainer>
  );
}

export default ExpansionsReport;