import React, { useMemo, useState } from "react";

import { TableWidgetContainer, PaginationContainer, DownloadContainer } from "./styles";

import Table from "../../../../components/common/Table";
import Pagination from "../../../../components/common/Pagination";
import Icon from "../../../../components/common/Icon";
import Download from "../../../../components/common/WidgetDownload";

import {
  formatUAData,
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumberThousandSeparated,
  getCurrencyKey,
} from "../../../../utils/helpers";
import SearchBox from "../../../../components/common/SearchBox";
import {
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../../helpers/eventHandler";
import { JOB_COMPENSATION_CONFIG_HOME } from "../../../../configs/Programmatic/JobCompensation";

const RIGHT_ALIGN_TYPES = ["number", "percentage", "currency"];

const DifferenceFromMedian = ({ value }) => {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  };

  const valueStyle = {
    fontSize: "1rem",
    display: "inline-block",
    marginRight: "0.5rem",
    marginLeft: "0.5rem",
    wordBreak: "keep-all",
  };

  if (!value || value === "null") {
    return (
      <div
        className="Table__text"
        style={{ textAlign: "center", display: "block", width: "100%" }}
      >
        <div style={containerStyle}>
          <span style={valueStyle}>-</span>
        </div>
      </div>
    );
  }

  const numericValue = parseFloat(value);
  const isPositive = numericValue > 0;
  const width = Math.abs(numericValue) / 3 + "%";

  const coloredDivStyle = {
    height: "0.5rem",
    width,
    backgroundColor: isPositive ? "green" : "red",
  };

  const emptyDivStyle = {
    height: "0.5rem",
    width,
  };

  return (
    <div
      className="Table__text"
      style={{ textAlign: "center", display: "block", width: "100%" }}
    >
      <div style={containerStyle}>
        <span style={!isPositive ? coloredDivStyle : emptyDivStyle}></span>
        <span style={valueStyle}>{value || "-"}</span>
        <span style={isPositive ? coloredDivStyle : emptyDivStyle}></span>
      </div>
    </div>
  );
};

const getColumnHead = (filters, column) => {
  let title = column.title;
  if (title.includes("$$")) {
    for (let i = 1; i < 10; i++) {
      if (!title.includes("$$")) {
        break;
      }
      const count = title.charAt(title.indexOf("$$") + 2);
      title = title.replace(`$$${count}`, filters[Number(count) - 1]);
    }
  }
  return {
    title,
    dataTargetKey: column.dataTargetKey,
    dataValueKey: column.dataValueKey,
    type: column.type,
  };
};

const getColumnDetails = (column, config, data) => {
  if (config?.titleKey) {
    if (column?.type === "number") {
      const unit = config?.units?.find((unit) =>
        data[0][config.titleKey].value
          .toLocaleLowerCase()
          .startsWith(unit.name.toLocaleLowerCase())
      );
      if (!!unit) {
        return { type: unit.type, label: unit.name };
      }
      return { type: "number" };
    }
  }
  return { type: column?.type };
};

const getSortedData = (unsortedData, sortOrder) => {
  if (!sortOrder) {
    return unsortedData;
  }

  const sortedData = unsortedData.slice();

  const customSortOrder = sortOrder.split(",");

  sortedData.sort((a, b) => {
    const titleA = a?.["view_more_hiring_funnel.attribute"]?.value;
    const titleB = b?.["view_more_hiring_funnel.attribute"]?.value;
    const indexA = customSortOrder?.indexOf(titleA);
    const indexB = customSortOrder?.indexOf(titleB);
    return indexA - indexB;
  });

  return sortedData;
};

const TableWidget = ({
  data: unsortedData,
  config,
  filters,
  sortOrder,
  onClickJobCompareLink,
  onDownload
}) => {
  const [page, setPage] = useState(1);

  const [searchText, setSearchText] = useState("");

  const data = getSortedData(unsortedData, sortOrder);

  const filteredData = useMemo(() => {
    let finalData = [];
    if (data?.length) {
      if (config?.dynamicRows) {
        finalData = data.filter((item) =>
          !!filters
            ? filters.find(
              (i) =>
                item[config.columns[0].dataTargetKey][
                  config.columns[0].dataValueKey
                ].toLocaleLowerCase() === i.displayValue.toLocaleLowerCase()
            )
            : true
        );
      }
      if (config?.dynamicColumns) {
        finalData = [...data];
      }
      if (!config?.dynamicColumns && !config?.dynamicRows) {
        finalData = [...data];
      }
      if (config?.pagination) {
        finalData = finalData.slice((page - 1) * 10, (page - 1) * 10 + 10);
      }
      finalData =
        !!searchText && !!searchText.length
          ? finalData.filter((item) =>
            config.searchFields.some((searchField) => {
              const target =
                item?.[searchField.dataTargetKey]?.[searchField.dataValueKey];
              return target.toLowerCase().includes(searchText.toLowerCase());
            })
          )
          : finalData;
      return finalData;
    }
    return [];
  }, [page, data, filters, config, searchText]);

  const columns = useMemo(() => {
    if (!config?.dynamicColumns && !config?.dynamicRows) {
      return config?.columns.map((item) => ({
        title: item.title,
        dataTargetKey: item.dataTargetKey,
        dataValueKey: item.dataValueKey,
        applyPrefix: item.applyPrefix,
        ...getColumnDetails(item, config, data),
      }));
    }
    if (config?.dynamicRows && !config?.columns?.length) {
      return [];
    }
    if (config?.dynamicRows) {
      return config.columns.map((item) => ({
        title: item.title,
        dataTargetKey: item.dataTargetKey,
        dataValueKey: item.dataValueKey,
        type: item.type,
      }));
    }
    if (config?.dynamicColumns && !!filters) {
      if (!data.length) return [];
      const cols = [
        ...(config?.columns
          ? config.columns.map((col) => getColumnHead(filters, col))
          : []),
      ];

      return cols;
    }
    return [];
  }, [config, data, filters]);

  const columnHeaders = useMemo(() => {
    if (!!columns?.length) {
      return columns.map((col) =>
        RIGHT_ALIGN_TYPES.includes(col?.type) ? (
          <div className="Table__title right-aligned">{col?.title}</div>
        ) : (
          col?.title
        )
      );
    }
    return [];
  }, [columns, config]);

  const handleLinkClick = ({ row, value, currency }) => {
    onClickJobCompareLink({ row, value, currency });
    onTrackMixPanelEvent("Compensation Positioning Option Clicked", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]:
        JOB_COMPENSATION_CONFIG_HOME?.viewMorePageTitle,
      "Job Title": row?.["inbound_norm_jobs.job_title"]?.["value"],
    });
  };

  const formatValueWithUnits = (value, currency, column, unitsConfig, row) => {
    const title = column.title;
    const titleUnit = unitsConfig?.find(
      (item) =>
        title.toLocaleLowerCase().includes(item.name.toLocaleLowerCase()) &&
        !title.toLocaleLowerCase().includes("ratio")
    );
    const type = titleUnit?.type || column?.type;

    if (type === "link") {
      const medianCompensation =
        row["inbound_norm_jobs.avg_median_market_rate"]["value"];
      if (!medianCompensation) return null;
      return (
        <div className="Table__text link">
          <Icon
            name="link"
            alt="link"
            onClick={() => handleLinkClick({ row, value, currency })}
          />
        </div>
      );
    }

    if (type === "compensationDifference")
      return <DifferenceFromMedian value={value} />;

    if (!value && value !== 0) {
      if (RIGHT_ALIGN_TYPES.includes(column?.type))
        return <div className="Table__text right-aligned">-</div>;
      return "-";
    }

    if (typeof value === "number" && type === "annualCompensation")
      return (
        <div className="Table__text">
          <>
            <span style={{ textTransform: "capitalize", fontSize: "1rem" }}>
              {formatUAData({
                value,
                currency,
                placeholder: "-",
                column: type,
                maxDecimal: 1,
              })}
            </span>
            &nbsp;<span style={{ fontSize: "0.9rem" }}>/year</span>
          </>
        </div>
      );
    if (typeof value === "string" && type === "percentage")
      return <div className="Table__text right-aligned">{value}</div>;
    if (typeof value === "string") return value;
    let formatted;
    if (!!type) {
      switch (type) {
        case "currency": {
          if (
            title.toLocaleLowerCase() === "spend" ||
            column?.label?.toLocaleLowerCase() === "spend"
          ) {
            formatted = formatNumberThousandSeparated(
              value,
              currency,
              "standard",
              0,
              0
            );
          } else {
            formatted = formatNumberThousandSeparated(
              value,
              currency,
              "standard"
            );
          }
          break;
        }
        case "percentage": {
          formatted = `${formatNumberThousandSeparatedWithoutCurrency(value)}%`;
          break;
        }
        default: {
          formatted = formatNumberThousandSeparatedWithoutCurrency(value);
        }
      }
    }
    if (!formatted) {
      formatted = formatNumberThousandSeparatedWithoutCurrency(value);
    }
    return <div className="Table__text right-aligned">{formatted}</div>;
  };

  const getCellData = (row, cell, config, currency) => {
    return formatValueWithUnits(
      cell.applyPrefix
        ? row[config?.dataTargetColumn][cell.dataTargetKey]?.[cell.dataValueKey]
        : row[cell.dataTargetKey]?.[cell.dataValueKey],
      currency,
      cell,
      config?.units,
      row
    );
  };

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!columns?.length) {
      let tData = [];
      const currency = getCurrencyKey(filteredData);
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: columns.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: getCellData(item, md, config, currency),
          })),
        });
      });
      return tData;
    }
    return null;
  }, [filteredData, columns, config, searchText]);

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  const getPlaceHolderText = () => {
    return (
      config.searchPlaceholder +
      config.searchFields
        .map((searchField) => searchField.title.toLowerCase())
        .join(", ")
    );
  };

  const handleSearch = (updatedSearchText) => {
    setSearchText(updatedSearchText);
  };

  return (
    <TableWidgetContainer empty={!tableData?.length}>
      {config?.search && (
        <SearchBox
          placeholder={getPlaceHolderText()}
          value={searchText}
          onChange={handleSearch}
          searchBoxContainerStyle={{ padding: "0.5rem 1rem" }}
        />
      )}
      <Table
        columns={columnHeaders}
        data={tableData}
        fillEmptyRows
        maxRows={config?.maxRows || 10}
      />
      {config?.pagination && pageCount > 1 && (
        <PaginationContainer>
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        </PaginationContainer>
      )}
      {
        !!onDownload && (
          <DownloadContainer>
            <Download onDownload={onDownload} />
          </DownloadContainer>
        )
      }
    </TableWidgetContainer>
  );
};

export default TableWidget;
