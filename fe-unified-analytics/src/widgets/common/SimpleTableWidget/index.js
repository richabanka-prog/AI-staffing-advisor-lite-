import React, { useMemo, useState } from "react";

import { SimpleTableWidgetContainer, Header, TableContainer } from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";

import { getColumns } from "./helpers";
import PerformanceFilters from "./PerformanceFilters";
import EmptyText from "../../../components/common/EmptyText";

const SimpleTableWidget = ({ config, data, uiConfig }) => {
  const [sortSelection, setSortSelection] = useState(null);

  const columns = useMemo(() => {
    return getColumns(data, config);
  }, [data, config]);

  return (
    <SimpleTableWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.sortSelection && data?.length && (
          <PerformanceFilters
            options={config?.sortOptions}
            selected={sortSelection}
            onChange={setSortSelection}
          />
        )}
      </Header>
      {!!data?.length ? (
        <TableContainer>
          <DataTable
            data={data}
            columns={columns}
            tableContainerStyle={{ maxHeight: "467px" }}
            headerOptionsEnabled={false}
          />
        </TableContainer>
      ) : (
        <EmptyText
          text="No data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </SimpleTableWidgetContainer>
  );
};

export default SimpleTableWidget;
