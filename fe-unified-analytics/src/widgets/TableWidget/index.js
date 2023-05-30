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
        .filter(item => !!filters ? filters.find(i => item[config[0].dataTargetKey][config[0].dataValueKey].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()) : true)
        .slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page, data, filters]);

  const columns = useMemo(() => {
    if (!config?.length) {
      return []
    }
    return config.map((item) => item.title);
  }, [config]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!config?.length) {
      let tData = [];
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: config.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: formatValueWithUnits(item[md.dataTargetKey][md.dataValueKey], md.formatting)
          }))
        })
      })

      return tData;
    }
    return null
  }, [filteredData, config])

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  return (
    <TableWidgetContainer>
      <Table columns={columns} data={tableData} />
      {
        pageCount > 0 && (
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
