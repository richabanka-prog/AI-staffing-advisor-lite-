import React, { useMemo, useState, useEffect } from "react";

import {
  TableWidgetContainer,
  Header,
  TitleContainer,
  TitleSubtitleContainer,
  Body,
  Subtitle,
  TableContainer,
  PaginationContainer,
  FiltersContainer,
  Note,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import { default as SortFilters } from "./Filters";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Dropdown from "../../../components/common/Dropdown";
import InfoPopup from "../../../components/common/InfoPopup";
import SearchBox from "../../../components/common/SearchBox";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { getColumns, getOptionsFromFilters } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const TableWidget = ({ config, data, filters, onFilterChange, onDownload }) => {
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [searchText, setSearchText] = useState("");

  const options = useMemo(() => {
    if (!config?.filters?.length) return [];
    const entityFilter = config?.filters?.find((f) => f?.name === "entity");
    if (!!entityFilter) {
      const opts = getOptionsFromFilters({ filters, filter: entityFilter });
      return opts;
    }
    return [];
  }, [config, JSON.stringify(filters)]);

  const selectedFilter = useMemo(() => {
    if (!config || !filters) return null;
    const entityFilter = config?.filters?.find((f) => f?.name === "entity");
    if (!entityFilter) return null;

    const idKey = entityFilter?.optionIdKey || "key";
    const entityFilterOptions = options?.length
      ? options
      : entityFilter?.getOptionsFromFilters
        ? getOptionsFromFilters({ filters, filter: entityFilter })
        : entityFilter?.options;

    const selected = entityFilterOptions?.find((o) => o?.[idKey] === filters[entityFilter?.name]);
    if (!selected) return null;
    return { [entityFilter.name]: selected };
  }, [config, filters, options]);

  const columns = useMemo(() => {
    return getColumns({ data, config, filter: selectedFilter });
  }, [JSON.stringify(data), JSON.stringify(config), JSON.stringify(selectedFilter)]);

  const handleFilterChange = (opt, filter) => {
    onFilterChange([
      {
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      },
      {
        field: filter?.segmentUpdateKey,
        value: opt[filter.optionValueKey],
      },
    ]);
  };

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

  useEffect(() => {
    if (!config?.enableInfiniteScroll) setPage(1);
  }, [data, config?.enableInfiniteScroll]);

  useEffect(() => {
    if (!!config && !!filters) {
      const entityFilter = config?.filters?.find(f => f?.name === "entity")
      const entityFilterOptions = options ? options : !!entityFilter?.getOptionsFromFilters ? filters?.[entityFilter?.optionsKey] : entityFilter?.options
      const selected = entityFilterOptions?.find(o => o?.key === filters[entityFilter?.name])
      if (!selected) return;
      setSelectedFilter({
        [entityFilter?.name]: selected
      })
    }
  }, [filters, config, options])

  const totalRows = data?.[0]?.["Row Count"] || data?.length || 0;

  const useInfiniteScrollMode = !!config?.enableInfiniteScroll;

  return (
    <TableWidgetContainer useInfiniteScrollMode={useInfiniteScrollMode}>
      <Header>
        <TitleSubtitleContainer>
          <TitleContainer>
            {!!config?.showTitle && <Title text={config?.title || ""} />}
            {!!config?.infoText && <InfoPopup text={config?.infoText} />}
            {!!config?.optionSelection &&
              !!config?.filters?.length &&
              config.filters.map((filter) => (
                <Dropdown
                  key={filter.name}
                  options={options}
                  idKey={filter?.optionIdKey || "display"}
                  valueKey={filter?.optionValueKey || "display"}
                  selected={selectedFilter?.[filter?.name]}
                  onChange={(opt) => handleFilterChange(opt, filter)}
                  customOptionsContainerStyle={{ width: "100%", maxHeight: "25vh" }}
                />
              ))}
          </TitleContainer>
          <Subtitle>{config?.subtitle}</Subtitle>
        </TitleSubtitleContainer>
        <FiltersContainer>
          {!!config?.sortSelection && (
            <SortFilters
              options={config?.sortOptions}
              selected={sortSelection}
              onChange={onSortFilterChange}
            />
          )}
          {!!onDownload && <WidgetDownload onDownload={onDownload} />}
        </FiltersContainer>
      </Header>
      <Body showAllEntries={!!config?.showAllEntries}>
        {config?.searchEnabled && (
          <SearchBox
            placeholder={config?.searchPlaceholder}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
        )}
        {!!columns?.length && (
          <TableContainer showAllEntries={!!config?.showAllEntries}>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              searchText={searchText}
              onPageCountChange={(count) => {
                setPageCount(count);
                setPage(1);
              }}
            />
          </TableContainer>
        )}
        {pageCount > 1 && !!data?.length && (
          <PaginationContainer>
            <Note>
              <strong>Note : </strong>
              {(() => {
                const pageSize = 10;
                const displayedTotal = totalRows > 500 ? 500 : totalRows;
                const startRecord = (page - 1) * pageSize + 1;
                const endRecord = Math.min(page * pageSize, displayedTotal);

                if (totalRows > 500) {
                  return `Showing ${startRecord}-${endRecord} of first 500 records (${totalRows} total).`;
                }
                return `Showing ${startRecord}-${endRecord} of ${totalRows} records.`;
              })()}
            </Note>
            <Pagination pageCount={pageCount} currentPage={page} onPageChange={setPage} />
          </PaginationContainer>
        )}
        {!data?.length && !columns?.length && <WidgetEmptyState />}
      </Body>
    </TableWidgetContainer>
  );
};

export default TableWidget;
