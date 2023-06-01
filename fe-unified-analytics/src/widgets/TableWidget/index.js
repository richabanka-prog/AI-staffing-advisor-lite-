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
    if (data?.length) {
      return data
        .filter(item => !!filters ? filters.find(i => item[config.columns[0].dataTargetKey][config.columns[0].dataValueKey].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()) : true)
        .slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page, data, filters, config.columns]);

  const columns = useMemo(() => {
    if (!config?.columns?.length) {
      return []
    }
    return config.columns.map((item) => item.title);
  }, [config.columns]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!config?.columns?.length) {
      let tData = [];
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: config.columns.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: formatValueWithUnits(item[md.dataTargetKey][md.dataValueKey], md.formatting)
          }))
        })
      })

      return tData;
    }
    return null
  }, [filteredData, config.columns])

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  return (
    <TableWidgetContainer>
      <Table columns={columns} data={tableData} fillEmptyRows />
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
