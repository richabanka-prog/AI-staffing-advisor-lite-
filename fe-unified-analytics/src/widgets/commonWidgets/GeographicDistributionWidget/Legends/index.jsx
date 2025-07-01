import React from "react";

import { LegendsContainer, Header, Title, Body, Footer } from "./styles";
import {
  getTitle,
  getTotalData,
  parseLegendData,
} from "./helpers";
import ProgressiveDataGrid from "../../../../components/common/ProgressiveDataGrid";
import EmptyText from "../../../../components/common/EmptyText";
import { EmptyContainer } from "../styles";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

const Legends = ({ data, config, metricFilter, countryFilter }) => {
  const legendData = parseLegendData({
    data,
    config,
    metricFilter,
    countryFilter,
  });

  const totalData = getTotalData(data, config, metricFilter, countryFilter);

  console.log({legendData});

  return (
    <LegendsContainer>
      <Header>
        {config?.legendsTableColumns.map((column) => (
          <Title
            key={column.display}
            style={{ width: column.columnWidth, textAlign: column.textAlign }}
          >
            {getTitle(column, metricFilter)}
          </Title>
        ))}
      </Header>
      <Body>
        {!!legendData?.length && <ProgressiveDataGrid data={legendData} color={config?.progressBarColor} />}
      </Body>
      <Footer>
        {(!!totalData?.length && !!legendData?.length) ?
          <ProgressiveDataGrid data={totalData} color={config?.progressBarColor} />
          :
          <WidgetEmptyState />
        }
      </Footer>
    </LegendsContainer>
  );
};

export default Legends;