import React, { useMemo, useState, useEffect } from "react";

import {
  TableContainer,
  ButtonsContainer,
  Header,
  TitleContainer,
  PaginationContainer,
  SubHeaderContainer,
  TableWrapper,
  Note,
  Subtitle,
  HeaderContainer,
} from "./styles";

import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";
import SearchBox from "../../../components/common/SearchBox";
import Title from "../../../components/common/Title";
import ColumnSelection from "../../../components/ColumnSelection";
import Icon from "../../../components/common/Icon";
import Modal from "../../../components/common/Modal";
import WidgetDownload from "../../../components/common/WidgetDownload";

import {
  JOB_CATEGORY_TABLE_COLUMN_DEFAULTS,
  JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS,
  getColumnsFromSelections,
  parseColumnOrderByColumns,
  parsePinnedColumns,
  buildPayload,
} from "./helpers";
import { useFetchChatbotAnalyticsWidgetData } from "../../../api/chatbot";
import Mixpanel from "../../../services/MixPanel";

const JobCategoryPerformanceTable = ({
  data,
  config,
  filters,
  widgetId,
  onDownload,
}) => {
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);
  const [columnSelections, setColumnSelections] = useState(
    JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS
  );
  const [pinnedColumns, setPinnedColumns] = useState([]);
  const [searchApiEnabled, toggleSearchApi] = useState(false);

  const {
    data: { data: { data: table = [] } = {} } = {},
    isLoading: isJobCategoryTableLoading,
  } = useFetchChatbotAnalyticsWidgetData(
    buildPayload({
      widgetId,
      filters,
      enabled: searchApiEnabled,
      searchText,
    })
  );

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const localResults = data.filter((item) =>
      item?.["Job Category"]?.toLowerCase().includes(searchText.toLowerCase())
    );
    if (!localResults?.length) return table;
    return localResults;
  }, [JSON.stringify(data), searchText, JSON.stringify(table)]);

  const columns = useMemo(() => {
    if (!config) return [];
    return getColumnsFromSelections({
      data,
      config,
      source: filters?.source,
      selections: columnSelections,
    });
  }, [data, config, filters?.source, columnSelections]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = JOB_CATEGORY_TABLE_COLUMN_DEFAULTS.dimensions;
      let defaultMetrics = JOB_CATEGORY_TABLE_COLUMN_DEFAULTS.metrics.map(
        (item) => ({
          ...item,
          options: item.options.map((opt) => ({
            ...opt,
            id: JSON.stringify(opt),
          })),
        })
      );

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
    // Use the actual columnSelections instead of defaults
    const selectedDimensions =
      columnSelections.dimensions ||
      JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS.dimensions;
    let selectedMetrics =
      columnSelections.metrics || JOB_CATEGORY_TABLE_DEFAULT_SELECTIONS.metrics;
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
    if (!!searchText && !filteredData?.length) {
      toggleSearchApi(true);
    } else {
      toggleSearchApi(false);
    }
  }, [searchText, JSON.stringify(filteredData)]);

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const totalRows = data?.[0]?.["Row Count"] || data?.length || 0;

  return (
    <TableContainer>
      <Header>
        <HeaderContainer>
          <TitleContainer>
            <Title text={config?.title || "Performance by job category"} />
            {!!onDownload && <WidgetDownload onDownload={onDownload} />}
          </TitleContainer>
          <Subtitle>{config?.subtitle}</Subtitle>
        </HeaderContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={"Search by job category"}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
          <ButtonsContainer>
            <Icon
              name="columns"
              onClick={() => {
                Mixpanel.trackEvent("Chatbot Analytics Columns Accessed");
                toggleColumnSelection(true);
              }}
              style={{ cursor: "pointer" }}
            />
            <Icon
              name="download-dark"
              onClick={() => {
                // TODO: Implement download functionality if needed
                Mixpanel.trackEvent("Chatbot Analytics Download Accessed");
              }}
              style={{ cursor: "pointer" }}
            />
          </ButtonsContainer>
        </SubHeaderContainer>
      </Header>
      {!!columns?.length && (
        <TableWrapper>
          <DataTable
            data={filteredData || []}
            columns={columns}
            headerOptionsEnabled={false}
            page={page}
            isLoading={isJobCategoryTableLoading}
            onPageCountChange={(count) => {
              setPageCount(count);
              setPage(1);
            }}
            pinnedColumns={parsePinnedColumns(columnsSelected)}
            onPinnedColumnsChange={setPinnedColumns}
          />
        </TableWrapper>
      )}
      {pageCount > 1 && !!data?.length && (
        <PaginationContainer>
          <Note>
            <strong>Note : </strong>
            {`Showing the first ${
              totalRows > 500 ? 500 : totalRows
            } out of ${totalRows} records.`}
          </Note>
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        </PaginationContainer>
      )}
      {isColumnSelectionOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={toggleColumnSelection}
          modalDialogStyle={{ height: "100vh" }}
        >
          <ColumnSelection
            dimensions={JOB_CATEGORY_TABLE_COLUMN_DEFAULTS.dimensions}
            metrics={JOB_CATEGORY_TABLE_COLUMN_DEFAULTS.metrics}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            onClose={() => {
              toggleColumnSelection(false);
            }}
          />
        </Modal>
      )}
    </TableContainer>
  );
};

export default JobCategoryPerformanceTable;
