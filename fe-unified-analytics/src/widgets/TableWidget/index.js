import React, { useMemo, useState } from 'react';

import { TableWidgetContainer, PaginationContainer } from "./styles";

import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';

import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency } from '../../utils/helpers'

const formatValueWithUnits = (value, type) => {
  if (!value && value !== 0) return "--"
  if (typeof value === "string") return value
  if (type === 'currency') {
    return formatNumberThousandSeparated(value)
  }
  if (type === 'percentage') {
    return `%${formatNumberThousandSeparatedWithoutCurrency(value)}`
  }
  return formatNumberThousandSeparatedWithoutCurrency(value);
}

const TableWidget = ({ data, config, filters }) => {
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    let finalData = []
    if (data?.length) {
      if (config?.dynamicRows) {
        finalData = data
          .filter(item => !!filters ? filters.find(i => item[config.columns[0].dataTargetKey][config.columns[0].dataValueKey].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()) : true)
      }
      if (config?.dynamicColumns) {
        finalData = [...data]
      }
      if (!config?.dynamicColumns && !config?.dynamicRows) {
        finalData = [...data]
      }
      if (config?.pagination) {
        finalData = finalData.slice((page - 1) * 10, (page - 1) * 10 + 10);
      }
      return finalData;
    }
    return [];
  }, [page, data, filters, config]);

  const columns = useMemo(() => {
    if (!config?.dynamicColumns && !config?.dynamicRows) {
      return config?.columns.map((item) => ({ title: item.title, dataTargetKey: item.dataTargetKey, applyPrefix: item.applyPrefix }));
    }
    if (config?.dynamicRows && !config?.columns?.length) {
      return []
    }
    if (config?.dynamicRows) {
      return config.columns.map((item) => ({ title: item.title, dataTargetKey: item.dataTargetKey }));
    }
    if (config?.dynamicColumns) {
      if (!data.length) return []
      const colHeads = Object.keys(data[0])
        .filter(col => !config?.columns.find(i => i.dataTargetKey === col))
        .map(col => ({ title: col.includes(".") ? col.split(".")[1].replaceAll("_", " ") : col.replaceAll("_", " "), dataTargetKey: col }))
      const cols = [
        ...config?.columns ? config.columns.map(col => ({ title: col.title, dataTargetKey: col.dataTargetKey })) : [],
        ...colHeads
      ];
      return cols;
    }
    return [];
  }, [config, data]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!columns?.length) {
      let tData = [];
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: columns.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: formatValueWithUnits(md.applyPrefix ? item[config?.dataTargetColumn][md.dataTargetKey]?.value : item[md.dataTargetKey]?.value)
          }))
        })
      })
      console.log({ tData })
      return tData;
    }
    return null
  }, [filteredData, columns])

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  return (
    <TableWidgetContainer>
      <Table columns={columns?.map(col => col.title) || []} data={tableData} fillEmptyRows />
      {
        (config?.pagination && pageCount > 0) && (
          <PaginationContainer>
            <Pagination
              pageCount={pageCount}
              currentPage={page}
              onPageChange={setPage}
            />
          </PaginationContainer>
        )
      }
    </TableWidgetContainer>
  );
}

export default TableWidget;
