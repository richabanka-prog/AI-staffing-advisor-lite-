import React, { useMemo, useState, useEffect, useCallback } from "react";

import {
  BreakdownTableContainer,
  ButtonsContainer,
  Header,
  TitleContainer,
  SubHeaderContainer,
  TableContainer,
  InfoText,
  ActionButton,
  PaginationWrapper,
  PageSizeSelector,
  PageInfo,
  PageButton,
} from "./styles";
import { useShallow } from "zustand/react/shallow";
import { Box, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DataTable from "../../../../pages/PredictiveAnalytics/UAComponents/SADataTable";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";
import ColumnSelection from "../../../../pages/PredictiveAnalytics/UAComponents/SAColumnSelection";
import Icon from "../../../../components/common/Icon";
import Modal from "../../../../components/common/Modal";
import DownloadReport from "./DownloadReport";
import IssuesFilter from "./IssuesFilter";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

import {
  BREAKDOWN_TABLE_COLUMN_DEFAULTS,
  BREAKDOWN_TABLE_DEFAULT_SELECTIONS,
  getColumnsFromSelections,
  getUniqueIssuesFromData,
  parseColumnOrderByColumns,
  parsePinnedColumns,
  buildPayload,
  SORTABLE_COLUMNS,
  getFieldsFromSelections,
} from "./helpers";
import Mixpanel from "../../../../services/MixPanel";
import { useFetchWidgetData } from "../../../../api/common";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { useGlobalDataStore } from "../../../../stores/global";

const DEFAULT_PAGE_SIZE = 10;
const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const BreakdownTable = ({
  data,
  config,
  filters,
  combinedFilters,
  advancedFilters,
  advancedFiltersOptions,
  widgetId,
  reportsWidgetId,
  onOrderClick,
}) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false);
  const [columnSelections, setColumnSelections] = useState(BREAKDOWN_TABLE_DEFAULT_SELECTIONS);
  const [showBackfill, setShowBackfill] = useState(false);
  const [pinnedColumns, setPinnedColumns] = useState([]);
  const [selectedIssues, setSelectedIssues] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("DESC");

  const handleSortingChange = useCallback((sortingState) => {
    if (sortingState.length > 0) {
      const { id, desc } = sortingState[0];
      try {
        const col = JSON.parse(id);
        const apiSortKey = SORTABLE_COLUMNS[col.name];
        if (apiSortKey) {
          setSortBy(apiSortKey);
          setSortOrder(desc ? "DESC" : "ASC");
          setPage(1);
        }
      } catch {
        /* ignore parse errors */
      }
    } else {
      setSortBy("");
      setSortOrder("DESC");
      setPage(1);
    }
  }, []);

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  // Debounce search text — 400ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchText]);

  const {
    data: { data: { data: table = [] } = {} } = {},
    isPending: isTableLoading,
    isFetching: isTableFetching,
  } = useFetchWidgetData(
    buildPayload({
      widgetId,
      advancedFilterOptions: advancedFiltersOptions,
      filters: combinedFilters,
      enabled: true,
      searchText: debouncedSearchText,
      issuesFilter: selectedIssues,
      pageNumber: page,
      pageSize,
      sortBy,
      sortOrder,
    })
  );

  const tableData = table || [];

  const totalCount = table?.[0]?.["Total Count"] ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize) || 1;

  const displayData = tableData;

  // Derive issue filter options from table data + parent data
  const issueOptions = useMemo(() => {
    const combined = [...(tableData || []), ...(data || [])];
    return getUniqueIssuesFromData(combined);
  }, [tableData, data]);

  const columns = useMemo(() => {
    if (!config) return [];
    return getColumnsFromSelections({
      data: displayData,
      config,
      source: filters?.source,
      selections: columnSelections,
      showBackfill,
      toggleBackfill: setShowBackfill,
      onOrderClick,
    });
  }, [displayData, config, filters?.source, columnSelections, showBackfill, onOrderClick]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions;
      let defaultMetrics = BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics.map((item) => ({
        ...item,
        options: item.options.map((opt) => ({
          ...opt,
          id: JSON.stringify(opt),
        })),
      }));

      return {
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order: parseColumnOrderByColumns({
          dimensions: defaultDimensions,
          metrics: defaultMetrics,
          order: columnSelections?.order,
        }),
      };
    }
    const selectedDimensions =
      columnSelections.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions;
    let selectedMetrics = columnSelections.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics;
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({
        dimensions: selectedDimensions,
        metrics: selectedMetrics,
        order: columnSelections?.order,
      }),
    };
  }, [columnSelections]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearchText, pageSize, selectedIssues]);

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
  };

  const rangeStart = totalCount > 0 ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(page * pageSize, totalCount);

  return (
    <BreakdownTableContainer>
      <Header>
        <TitleContainer>
          <Title text={config?.title || "Orders Breakdown"} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              backgroundColor: "info.lighter",
              p: 1,
              borderRadius: "8px",
            }}
          >
            {/* <Icon name="info" /> */}
            <InfoOutlinedIcon sx={{ fontSize: "16px", color: "info.main" }} />
            <Typography variant="body1Regular" color="info.main">
              Table shows the latest order data and is not affected by date filters
            </Typography>
          </Box>
        </TitleContainer>
        <SubHeaderContainer>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flex: 1,
            }}
          >
            <IssuesFilter
              selectedIssues={selectedIssues}
              onApply={setSelectedIssues}
              issueOptions={issueOptions}
            />
            <SearchBox
              placeholder={"Search by order title, order id, category, etc"}
              value={searchText}
              autoFocus={false}
              clearIcon={true}
              onChange={setSearchText}
              searchBoxContainerStyle={{
                borderRadius: "8px",
              }}
            />
          </div>
          <ButtonsContainer>
            <ActionButton
              onClick={() => {
                Mixpanel.trackEvent("PA Managed Columns Accessed");
                toggleColumnSelection(true);
              }}
            >
              <Icon name="columns" height="16" width="16" />
              Manage columns
            </ActionButton>
            <ActionButton onClick={() => toggleDownloadReport(true)}>
              <Icon name="download-dark" height="16" width="16" />
              Download table
            </ActionButton>
          </ButtonsContainer>
        </SubHeaderContainer>
      </Header>
      {!!columns?.length && (
        <TableContainer>
          {!isTableLoading && !isTableFetching && !displayData?.length ? (
            <EmptyStateWithSVG
              text="No orders found"
              subtext="Try adjusting your search or filters to find what you're looking for."
            />
          ) : (
            <DataTable
              data={isTableFetching ? [] : displayData || []}
              columns={columns}
              headerOptionsEnabled={false}
              isLoading={isTableLoading || isTableFetching}
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
              onSortingChange={handleSortingChange}
            />
          )}
        </TableContainer>
      )}
      <PaginationWrapper>
        <PageSizeSelector>
          Items per page:
          <select value={pageSize} onChange={handlePageSizeChange}>
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </PageSizeSelector>
        <PageInfo>{`${rangeStart}-${rangeEnd} of ${totalCount}`}</PageInfo>
        <div style={{ display: "flex", gap: "4px" }}>
          <PageButton disabled={page === 1} onClick={() => setPage(page - 1)}>
            <Icon name="arrow-left" height="18" width="18" />
          </PageButton>
          <PageButton disabled={page === pageCount} onClick={() => setPage(page + 1)}>
            <Icon name="arrow-right" height="18" width="18" />
          </PageButton>
        </div>
      </PaginationWrapper>
      {isDownloadReportOpen && (
        <Modal
          position="center"
          className="DownloadReportModal"
          onClose={toggleDownloadReport}
          modalDialogStyle={{ height: "100vh" }}
        >
          <DownloadReport
            onClose={() => toggleDownloadReport(false)}
            filters={combinedFilters}
            advancedFilters={advancedFilters}
            advancedFiltersOptions={advancedFiltersOptions}
            widgetId={reportsWidgetId}
            fields={getFieldsFromSelections(columnSelections)}
          />
        </Modal>
      )}
      {isColumnSelectionOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={toggleColumnSelection}
          modalDialogStyle={{ height: "100vh" }}
        >
          <ColumnSelection
            dimensions={BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions}
            metrics={BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            maxPinnedColumns={2}
            onClose={() => {
              toggleColumnSelection(false);
            }}
          />
        </Modal>
      )}
    </BreakdownTableContainer>
  );
};

export default BreakdownTable;
