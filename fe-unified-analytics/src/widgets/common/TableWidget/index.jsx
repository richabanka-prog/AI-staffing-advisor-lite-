import React, { useMemo, useState, useEffect } from "react";

import {
  TableWidgetContainer,
  Header,
  TableContainer,
  PaginationContainer,
  FiltersContainer
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import Filters from "./Filters";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { getColumns } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const TableWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config);
  }, [config]);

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
    <TableWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        <FiltersContainer>
          {
            (!!config?.sortSelection) && (
              <Filters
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
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
          </TableContainer>
        )
      }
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
    </TableWidgetContainer>
  );
};

export default TableWidget;
