import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HCBellcurve from "highcharts/modules/histogram-bellcurve";

import {
  TableWidgetContainer,
  PaginationContainer,
} from "./styles";

import Table from "../../components/common/Table";
import Pagination from "../../components/common/Pagination";

import {
  formatNumber,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";
import {
  CURRENCY_KEYS,
  CURRENCY_SIGNS,
} from "../../constants/AppConstants";
import Icon from "../../components/common/Icon";

HCBellcurve(Highcharts);

const RIGHT_ALIGN_TYPES = ["number", "percentage", "currency"];

const getCurrencyKey = (symbol) => {
  const sign = [...Object.entries(CURRENCY_SIGNS)].find(
    ([key, value]) => value === symbol
  );
  const key = CURRENCY_KEYS[sign[0]];
  return key;
};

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
  };

  if (!value || value === "null") {
    return (
      <div style={containerStyle}>
        <span style={valueStyle}>-</span>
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
    <div style={containerStyle}>
      <span style={!isPositive ? coloredDivStyle : emptyDivStyle}></span>
      <span style={valueStyle}>{value || "-"}</span>
      <span style={isPositive ? coloredDivStyle : emptyDivStyle}></span>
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

const getColumnHeadType = (column, config, data) => {
  if (config?.titleKey) {
    if (column?.type === "number") {
      const unit = config?.units?.find((unit) =>
        data[0][config.titleKey].value
          .toLocaleLowerCase()
          .startsWith(unit.name.toLocaleLowerCase())
      );
      if (!!unit) {
        return unit.type;
      }
      return "number";
    }
  }
  return column?.type;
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
  labels,
  sortOrder,
  onClickJobCompareLink
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState(null);
  const [modalSubText, setModalSubText] = useState(null);
  const [modalHighChartOptions, setModalHighChartOptions] = useState(null);

  const [page, setPage] = useState(1);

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
      return finalData;
    }
    return [];
  }, [page, data, filters, config]);

  const columns = useMemo(() => {
    if (!config?.dynamicColumns && !config?.dynamicRows) {
      return config?.columns.map((item) => ({
        title: item.title,
        dataTargetKey: item.dataTargetKey,
        dataValueKey: item.dataValueKey,
        applyPrefix: item.applyPrefix,
        type: getColumnHeadType(item, config, data),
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
    if (config?.dynamicColumns && !!labels) {
      if (!data.length) return [];
      const cols = [
        ...(config?.columns
          ? config.columns.map((col) => getColumnHead(labels, col))
          : []),
      ];

      return cols;
    }
    return [];
  }, [config, data, labels]);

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
    onClickJobCompareLink({ row, value, currency })
  };

  const formatValueWithUnits = (value, currency, column, unitsConfig, row) => {
    const title = column.title;
    const titleUnit = unitsConfig?.find((item) =>
      title.toLocaleLowerCase().startsWith(item.name.toLocaleLowerCase())
    );
    const type = titleUnit?.type || column?.type;

    if (type === "link") {
      const medianCompensation =
        row["inbound_norm_jobs.avg_median_market_rate"]["value"];
      if (!medianCompensation) return null;
      return (
        <div className="Table__text">
          <Icon
            name="link"
            alt="link"
            style={{ cursor: "pointer" }}
            onClick={() => handleLinkClick({ row, value, currency })}
          />
        </div>
      );
    }

    if (!value && value !== 0) {
      if (RIGHT_ALIGN_TYPES.includes(column?.type))
        return <div className="Table__text right-aligned">-</div>;
      return "-";
    }

    if (type === "compensationDifference")
      return (
        <div className="Table__text">
          <DifferenceFromMedian value={value} />
        </div>
      );
    if (typeof value === "number" && type === "annualCompensation")
      return (
        <div className="Table__text">
          <>
            <span style={{ textTransform: "lowercase", fontSize: "1rem" }}>
              {currency}
              {formatNumber(value)}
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
          formatted = formatNumberThousandSeparated(
            value,
            getCurrencyKey(currency)
          );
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

  const getCellData = (row, cell, config) => {
    return formatValueWithUnits(
      cell.applyPrefix
        ? row[config?.dataTargetColumn][cell.dataTargetKey]?.[cell.dataValueKey]
        : row[cell.dataTargetKey]?.[cell.dataValueKey],
      row[config?.currencyTargetKey]?.[config?.currencyValueKey],
      cell,
      config?.units,
      row
    );
  };

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!columns?.length) {
      let tData = [];
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: columns.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: getCellData(item, md, config),
          })),
        });
      });
      return tData;
    }
    return null;
  }, [filteredData, columns, config]);

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  return (
    <TableWidgetContainer>
      <Table
        columns={columnHeaders}
        data={tableData}
        fillEmptyRows
        maxRows={config?.maxRows || 10}
      />
      {config?.pagination && pageCount > 0 && (
        <PaginationContainer>
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        </PaginationContainer>
      )}
      
    </TableWidgetContainer>
  );
};

export default TableWidget;
