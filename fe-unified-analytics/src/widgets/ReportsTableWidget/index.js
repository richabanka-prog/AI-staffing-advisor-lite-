import React, { useEffect, useMemo, useState } from "react";

import { EmptyContainer, PaginationContainer, ReportsTableWidgetContainer } from './styles'

import DataTable from "../../components/common/DataTable";
import SearchBox from "../../components/common/SearchBox";
import Pagination from "../../components/common/Pagination";

import { formatTableData } from '../../utils/helpers'
import EmptyText from "../../components/common/EmptyText";

const ReportsTableWidget = ({
  data,
  dimensions,
  metrics,
  config,
  onLoad
}) => {
  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)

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
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey]?.[item.dataValueKey] || "",
        id: `${JSON.stringify(item)} - ${index}`,
        backgroundColor: "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatTableData(cell.getValue(), currency, cell.column.columnDef.header)}`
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
        id: `${JSON.stringify(item)} - ${index}`,
        backgroundColor: "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatTableData(cell.getValue(), currency, metrics[index].label)}`
          return <div style={{ textAlign: "right" }}>{formatted}</div>
        },
        sortingFn: "alphanumeric"
      }))
    ]
  }, [dimensions, metrics, config, data])

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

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
            <DataTable data={data} columns={columns} searchText={searchText} page={page} onPageChange={(page) => console.log({ page })} />
            {
              (!!config?.pagination && pageCount > 0) && (
                <PaginationContainer>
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