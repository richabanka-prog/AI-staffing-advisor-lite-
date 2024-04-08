import React, { useMemo, useState } from 'react';

import {
  TableWidgetContainer,
  Header,
  TableContainer
} from './styles';

import Title from '../../../components/common/Title';
import DataTable from '../../../components/common/DataTable';

import { getColumns } from "./helpers"
import PerformanceFilters from './PerformanceFilters';

const TableWidget = ({
  config,
  data,
}) => {
  const [sortSelection, setSortSelection] = useState(null)

  const columns = useMemo(() => {
    return getColumns(data, config)
  }, [data, config])

  return (
    <TableWidgetContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          !!config?.sortSelection && (
            <PerformanceFilters
              options={config?.sortOptions}
              selected={sortSelection}
              onChange={setSortSelection}
            />
          )
        }
      </Header>
      <TableContainer>
        <DataTable
          data={data}
          columns={columns}
        />
      </TableContainer>
    </TableWidgetContainer>
  );
}

export default TableWidget;