import React, { useMemo, useState, useEffect } from "react";

import {
  TopCompetitorWidgetContainer,
  Header,
  FiltersContainer,
  TableContainer,
  PaginationContainer,
  Footer,
  Note
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import PerformanceFilters from "../../common/TableWidget/Filters";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { getColumns, NOTE } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const TopCompetitorWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload,
}) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config, data);
  }, [config, data]);

  const onSortFilterChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.sortFilterKey,
        value: option?.key,
      });
      Mixpanel.trackEvent("Table widget sort Option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.key,
      });
    }
  };

  useEffect(() => {
    if (!!filters?.sort && !!config?.sortOptions?.length)
      setSortSelection(config.sortOptions.find((item) => item.key === filters.sort));
  }, [filters, config?.sortOptions]);

  return (
    <TopCompetitorWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        <FiltersContainer>
          {
            (!!config?.sortSelection) && (
              <PerformanceFilters
                options={config?.sortOptions}
                selected={sortSelection}
                onChange={onSortFilterChange}
              />
            )
          }
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </FiltersContainer>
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
