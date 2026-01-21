import React, { useMemo, useState, useEffect } from "react";

import {
  TableWidgetContainer,
  Header,
  TitleContainer,
  Body,
  TableContainer,
  PaginationContainer,
  FiltersContainer
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import Filters from "./Filters";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Dropdown from "../../../components/common/Dropdown";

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
  const [selectedFilter, setSelectedFilter] = useState(null)
  const [sortSelection, setSortSelection] = useState(null);
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns({ data, config, filter: selectedFilter });
  }, [data, config, selectedFilter]);

  const options = useMemo(() => {
    if (!config?.filters?.length) return []
    const entityFilter = config?.filters?.find(f => f?.name === "entity")
    if (!!entityFilter) {
      return [
        entityFilter?.defaultOption,
        ...filters?.[entityFilter?.optionsKey]
      ]
    }
    return []
  }, [config, filters])

  const handleFilterChange = (opt, filter) => {
    onFilterChange([{

      field: filter?.updateKey,
      value: opt[filter.optionIdKey],
    },
    {
      field: filter?.segmentUpdateKey,
      value: opt[filter.optionValueKey],
    }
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
    if (!!config && !!filters) {
      const entityFilter = config?.filters?.find(f => f?.name === "entity")
      const entityFilterOptions = options ? options : !!entityFilter?.getOptionsFromFilters ? filters?.[entityFilter?.optionsKey] : entityFilter?.options
      const selected = entityFilterOptions?.find(o => o?.key === filters[entityFilter?.name])
      if (!selected) return;
      setSelectedFilter({
        [entityFilter?.name]: selected
      })
    }
  }, [filters, config])

  return (
    <TableWidgetContainer showAllEntries={!!config?.showAllEntries}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!config?.optionSelection && (
              !!config?.filters?.length && config.filters.map(filter => (
                <Dropdown
                  key={filter.name}
                  options={options}
                  idKey={filter?.optionIdKey || "display"}
                  valueKey={filter?.optionValueKey || "display"}
                  selected={selectedFilter?.[filter?.name]}
                  onChange={(opt) => handleFilterChange(opt, filter)}
                  customOptionsContainerStyle={{ width: "100%", maxHeight: "25vh" }}
                />
              )
              ))
          }
        </TitleContainer>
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
      <Body showAllEntries={!!config?.showAllEntries}>
        {
          !!columns?.length && (
            <TableContainer showAllEntries={!!config?.showAllEntries}>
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
      </Body>
    </TableWidgetContainer>
  );
};

export default TableWidget;
