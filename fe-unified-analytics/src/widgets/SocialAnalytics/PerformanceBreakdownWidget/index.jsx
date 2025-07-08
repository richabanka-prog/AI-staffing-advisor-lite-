import React, { useMemo, useState, useEffect } from "react";

import {
  PerformanceBreakdownWidgetContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
  Footer,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import Dropdown from "../../../components/common/Dropdown";

import { getColumns } from "./helpers";
import Download from "../../../components/common/WidgetDownload";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const PerformanceBreakdown = ({
  config,
  data,
  filters,
  uiConfig,
  onFilterChange,
  onDownload
}) => {
  const [selectedFilter, setSelectedFilter] = useState(null)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config, data, selectedFilter);
  }, [config, data, selectedFilter]);

  const options = useMemo(() => {
    if(!!filters?.campaigns?.length) {
      return [
        {
          value : "Campaign",
          key : "campaign"
        },
        ...filters?.campaigns
      ]
    }
    return filters?.campaigns
  }, [filters])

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

  useEffect(() => {
    if (!!config && !!filters) {
      const entityFilter = config?.filters?.find(f => f?.name === "entity")
      const entityFilterOptions = options ? options : !!entityFilter?.getOptionsFromFilters ? filters?.[entityFilter?.optionsKey] : entityFilter?.options
      const selected = entityFilterOptions?.find(o => o?.key === filters[entityFilter?.name])
      if (!selected) return;
      setSelectedFilter({
        ...selected,
        [entityFilter?.name]: selected
      })
    }
  }, [filters, config])

  return (
    <PerformanceBreakdownWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.optionSelection && (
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
            ))}
        </TitleContainer>
        {
          !!onDownload && <Download onDownload={onDownload} />
        }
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
              sortingEnabled={config?.sorting}
            />
          </TableContainer>
        )
      }
      {
        (!data?.length || !columns?.length) && (
          <WidgetEmptyState />
        )
      }
      <Footer>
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
    </PerformanceBreakdownWidgetContainer>
  );
};

export default PerformanceBreakdown;
