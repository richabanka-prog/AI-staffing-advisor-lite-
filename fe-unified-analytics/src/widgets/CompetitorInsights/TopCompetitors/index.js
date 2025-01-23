import React, { useMemo, useState, useEffect } from "react";

import {
  TopCompetitorWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer,
  Footer,
  Note
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import PerformanceFilters from "../../common/SimpleTableWidget/PerformanceFilters";

import { getColumns, NOTE } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const TopCompetitorWidget = ({
  config,
  data,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config, data);
  }, [config, data]);

  const onSortFilterChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.sortFilterKey,
        value: option?.key,
      });
      onTrackMixPanelEvent(
        "Table widget sort Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": config?.screenName || "Career Analytics",
          "Option Selected": option.key
        }
      );
    }
  };

  useEffect(() => {
    if (!!filters?.sort && !!config?.sortOptions?.length)
      setSortSelection(config.sortOptions.find((item) => item.key === filters.sort));
  }, [filters, config?.sortOptions]);

  return (
    <TopCompetitorWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!config?.sortSelection && !!data?.length) && (
            <PerformanceFilters
              options={config?.sortOptions}
              selected={sortSelection}
              onChange={onSortFilterChange}
            />
          )}
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
              sortingEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
          </TableContainer>
        )
      }
      <Footer>
        <Note><strong>Note: </strong>{NOTE}</Note>
        {
          (pageCount > 1 && !!data?.length) && (
            <PaginationContainer>
              <Pagination
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage}
              />
            </PaginationContainer>
          )
        }
      </Footer>
    </TopCompetitorWidgetContainer>
  );
};

export default TopCompetitorWidget;
