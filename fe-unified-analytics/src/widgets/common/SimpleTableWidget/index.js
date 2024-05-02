import React, { useMemo, useState } from "react";

import { SimpleTableWidgetContainer, Header, TableContainer } from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";

import { getColumns } from "./helpers";
import PerformanceFilters from "./PerformanceFilters";

const SimpleTableWidget = ({ config, data, uiConfig }) => {
  const [sortSelection, setSortSelection] = useState(null);

  const columns = useMemo(() => {
    return getColumns(data, config);
  }, [data, config]);

  return (
    <SimpleTableWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.sortSelection && (
          <PerformanceFilters
            options={config?.sortOptions}
            selected={sortSelection}
            onChange={setSortSelection}
          />
        )}
      </Header>
      {data?.length && (
        <TableContainer>
          <DataTable
            data={data}
            columns={columns}
            tableContainerStyle={{ maxHeight: "467px" }}
          />
        </TableContainer>
      )}
    </SimpleTableWidgetContainer>
  );
};

export default SimpleTableWidget;
