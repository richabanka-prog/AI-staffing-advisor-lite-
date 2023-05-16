import React, { useMemo, useState } from 'react';

import { TableWidgetContainer, PaginationContainer } from "./styles";

import Table from '../../components/common/Table';
import Pagination from '../../components/common/Pagination';

import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency } from '../../utils/helpers'

const formatValueWithUnits = (value, type) => {
  if (typeof value === "string") return value
  if (type === 'currency') {
    return formatNumberThousandSeparated(value)
  }
  if (type === 'percentage') {
    return `%${formatNumberThousandSeparatedWithoutCurrency(value)}`
  }
  return formatNumberThousandSeparatedWithoutCurrency(value);
}

const TableWidget = ({ data, metadata }) => {
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    if (data?.length) {
      return data.slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page, data]);

  const columns = useMemo(() => {
    if (!metadata?.length) {
      return []
    }
    return metadata.map((item) => item.title);
  }, [metadata]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!metadata?.length) {
      let tData = [];
      filteredData.forEach((item, index) => {
        tData.push({
          id: index,
          elements: metadata.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: formatValueWithUnits(item[md.dataTargetKey][md.dataValueKey], md.formatting)
          }))
        })
      })

      return tData;
    }
    return null
  }, [filteredData, metadata])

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
