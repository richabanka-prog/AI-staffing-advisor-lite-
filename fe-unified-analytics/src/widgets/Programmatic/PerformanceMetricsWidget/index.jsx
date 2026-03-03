import React, { useEffect, useMemo, useState } from "react";

import {
  PerformanceMetricsContainer,
  Header,
  TitleContainer,
  SubHeaderContainer,
  PaginationContainer,
  Body,
  TableContainer,
  Note,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import SearchBox from "../../../components/common/SearchBox";
import Dropdown from "../../../components/common/Dropdown";
import PerformanceFilters from "./PerformanceFilters";
import Modal from "../../../components/common/Modal";
import Icon from "../../../components/common/Icon";
import ColumnSelection from "../../../components/ColumnSelection";

import { parseMetricsData } from "./helpers";
import {
  getDataTableColumns,
  getVisibleColumnDefaults,
  PERF_METRICS_COLUMN_DEFAULTS,
  PERF_METRICS_DEFAULT_SELECTIONS,
  parseColumnOrderByColumns,
  parsePinnedColumns,
} from "./columnHelpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getCurrencyKey } from "../../../utils/helpers";
import Mixpanel from "../../../services/MixPanel";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import Button from "../../../components/common/Button";

const PerformanceMetrics = ({
  data,
  config,
  filters,
  onFilterChange,
  onGlobalFilterChange,
  onDownload,
}) => {
  const [level, setLevel] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);
  const [columnSelections, setColumnSelections] = useState(PERF_METRICS_DEFAULT_SELECTIONS);
  const [pinnedColumns, setPinnedColumns] = useState([]);

  const currencyKey = getCurrencyKey(data);

  const onSortFilterChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.sortFilterKey,
        value: option?.key,
      });
      Mixpanel.trackEvent("Performance Breakdown Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option,
        [MIXPANEL_ATTRIBUTES_KEY.LEVEL_SELECTED]: level?.display,
      });
    }
  };

  const handleLevelChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.levelFilterKey,
        value: option.key,
      });
      Mixpanel.trackEvent("Performance Breakdown Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: filters?.sort,
        [MIXPANEL_ATTRIBUTES_KEY.LEVEL_SELECTED]: option?.display,
      });
    }
  };

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const filteredData = useMemo(() => data ?? [], [data]);

  const tableData = useMemo(() => {
    if (!filteredData?.length || !config || !filters?.date || !level) return [];
    return parseMetricsData(filteredData, config, currencyKey);
  }, [filteredData, config, filters?.date, level, currencyKey]);

  const columnsSelected = useMemo(() => {
    const dimensions = columnSelections?.dimensions ?? PERF_METRICS_DEFAULT_SELECTIONS.dimensions;
    const metrics = columnSelections?.metrics ?? PERF_METRICS_DEFAULT_SELECTIONS.metrics;
    return {
      dimensions,
      metrics,
      order: parseColumnOrderByColumns({
        dimensions,
        metrics,
        order: columnSelections?.order,
      }),
    };
  }, [columnSelections]);

  const columns = useMemo(() => {
    return getDataTableColumns({
      config,
      filters,
      level,
      onGlobalFilterChange,
      onFilterChange,
      selections: columnSelections,
    });
  }, [config, filters, level, onGlobalFilterChange, onFilterChange, columnSelections]);

  const visibleColumnDefaults = useMemo(
    () => getVisibleColumnDefaults(config, filters, level),
    [config, filters, level]
  );

  useEffect(() => {
    if (!!filters?.level && !!config?.levelOptions)
      setLevel(config.levelOptions.find((item) => item.key === filters.level));
  }, [filters, config?.levelOptions]);

  return (
    <PerformanceMetricsContainer>
      <Header>
        <TitleContainer>
          <div style={{display: "flex", alignItems: "center", gap: "0.8rem"}}>
            <Title text="Performance breakdown" />
            <Dropdown
              options={config?.levelOptions}
              idKey="key"
              valueKey="display"
              selected={level}
              className="Table-dropdown"
              onChange={handleLevelChange}
              customOptionStyle={getCustomOptionStyle()}
              customOptionsContainerStyle={getCustomOptionsContainerStyle()}
            />
          </div>
          <PerformanceFilters
            options={config?.sortOptions}
            selected={filters?.sort}
            onChange={onSortFilterChange}
          />
        </TitleContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={`Search by ${level?.display?.toLowerCase() ?? "entity"}`}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "30%" }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Icon
              name="columns"
              onClick={() => toggleColumnSelection(true)}
              style={{ cursor: "pointer" }}
            />
            <Button
              icon="download-dark"
              onClick={onDownload}
              style={{ cursor: "pointer", border: "none", boxShadow: "none", padding: "0" }}
            />
          </div>
        </SubHeaderContainer>
      </Header>
      <Body>
        <TableContainer>
          <DataTable
            data={tableData ?? []}
            columns={columns}
            searchText={searchText}
            enableInfiniteScroll={true}
            enableResizing={true}
            sortingEnabled={true}
            tableAdditionalWidth={0}
            pinnedColumns={parsePinnedColumns(columnsSelected)}
            onPinnedColumnsChange={setPinnedColumns}
          />
        </TableContainer>
        {
          !!tableData?.length && (
            <PaginationContainer>
              {
                !!level && (
                  <Note>
                    <strong>Note : </strong>
                    {`Showing only ${level?.display?.toLocaleLowerCase()} with activity. ${tableData.length} rows shown`}
                  </Note>
                )
              }
            </PaginationContainer>
          )
        }
      </Body>
      {isColumnSelectionOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={() => toggleColumnSelection(false)}
          modalDialogStyle={{ height: "100vh" }}
        >
          <ColumnSelection
            dimensions={visibleColumnDefaults.dimensions}
            metrics={visibleColumnDefaults.metrics}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            onClose={() => toggleColumnSelection(false)}
          />
        </Modal>
      )}
    </PerformanceMetricsContainer>
  );
};

export default PerformanceMetrics;
