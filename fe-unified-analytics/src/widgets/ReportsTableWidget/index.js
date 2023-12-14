import React, { useEffect, useMemo, useState } from "react";

import { EmptyContainer, PaginationContainer, ReportsTableWidgetContainer, Text } from './styles'

import DataTable from "../../components/common/DataTable";
import SearchBox from "../../components/common/SearchBox";
import Pagination from "../../components/common/Pagination";

import { formatUAData } from '../../utils/helpers'
import EmptyText from "../../components/common/EmptyText";

const NOTE_TEXT = ["Note :", "Table showcases a subset of the data. To access the entire dataset, please download it."]

const ReportsTableWidget = ({
  data,
  dimensions,
  metrics,
  config,
  onPinnedColumnsChange,
}) => {
  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [pinnedColumns, setPinnedColumns] = useState([])

  const columns = useMemo(() => {
    if (!dimensions?.length || !metrics?.length || !config || !data?.length) return []

    const currency = (() => {
      for (let i = 0; i < data.length; i++) {
        if (!!data[i][config?.currencyKey]?.value) {
          return data[i][config?.currencyKey].value
        }
      }
    })()

    return [
      ...dimensions.map((item) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey]?.[item.dataValueKey] || "",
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
        accessorFn: (row) => row[config.metricsDataTargetKey]?.[item.dataTargetKey]?.[item.dataValueKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: metrics[index].label, placeholder: "-", type: "standard" })}`
          return <div style={{ textAlign: "right" }}>{formatted}</div>
        },
        sortingFn: "alphanumeric"
      }))
    ]
  }, [dimensions, metrics, config, data])

  useEffect(() => {
    if (!!data?.length) {
      const referrer = document.getElementsByTagName("table")[0].ownerDocument.referrer
      if (referrer) {
        const url = new URL(referrer)
        const params = Object.fromEntries([...url.searchParams]);
        if (params.pinnedColumns) {
          setPinnedColumns(JSON.parse(params.pinnedColumns))
        }
      }
    }
  }, [data])

  useEffect(() => {
    if (!!dimensions?.length && !!metrics?.length && !!config) {
      onLoad()
    }
  }, [dimensions, metrics, config])

  return (
    <ReportsTableWidgetContainer>
      {
        (!!config?.search && !!data?.length) && (
          <SearchBox placeholder="Search" value={searchText} onChange={setSearchText} />
        )
      }
      {
        (!data || !data?.length) && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!data?.length && (
          <>
            <DataTable
              data={data}
              columns={columns}
              searchText={searchText}
              page={page}
              pinnedColumns={pinnedColumns}
              onPinnedColumnsChange={onPinnedColumnsChange}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
            {
              (!!config?.pagination && pageCount > 0) && (
                <PaginationContainer>
                  <Text><strong>{NOTE_TEXT[0]}</strong>{NOTE_TEXT[1]}</Text>
                  <Pagination
                    pageCount={pageCount}
                    currentPage={page}
                    onPageChange={setPage}
                  />
                </PaginationContainer>
              )
            }
          </>
        )
      }
    </ReportsTableWidgetContainer>
  );
}

export default ReportsTableWidget;