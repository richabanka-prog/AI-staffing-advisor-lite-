import React, { useEffect, useMemo, useState } from "react";

import { TableWidgetContainer, PaginationContainer } from "./styles";

import Table from "../../components/common/Table";
import Pagination from "../../components/common/Pagination";

import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";
import { CURRENCY_KEYS, CURRENCY_SIGNS } from "../../constants/AppConstants";

const getCurrencyKey = (symbol) => {
  const sign = [...Object.entries(CURRENCY_SIGNS)].find(
    ([key, value]) => value === symbol
  );
  const key = CURRENCY_KEYS[sign[0]];
  return key;
};

const formatValueWithUnits = (value, currency, column, unitsConfig) => {
  if (!value && value !== 0) return "-";
  if (typeof value === "string") return value;
  const title = column.title;
  const titleUnit = unitsConfig?.find(
    (item) => item.name.toLocaleLowerCase() === title.toLocaleLowerCase()
  );
  const type = column?.type || titleUnit?.type;
  if (!!type) {
    switch (type) {
      case "currency": {
        return (
          <div className="right-aligned Table__text">
            {formatNumberThousandSeparated(value, getCurrencyKey(currency))}
          </div>
        );
      }
      case "percentage": {
        return (
          <div className="right-aligned Table__text">
            {`${formatNumberThousandSeparatedWithoutCurrency(value)}%`}
          </div>
        );
      }
      default: {
        return (
          <div className="right-aligned Table__text">
            {formatNumberThousandSeparatedWithoutCurrency(value)}
          </div>
        );
      }
    }
  }
  return (
    <div className="right-aligned Table__text">
      {formatNumberThousandSeparatedWithoutCurrency(value)}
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

const TableWidget = ({ data, config, filters, labels }) => {
  const [page, setPage] = useState(1);

  console.log("data, config, filters, labels", data, config, filters, labels);

  useEffect(() => {
    console.time("perf::table-start");
  }, []);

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
        type: item.type,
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

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!columns?.length) {
      let tData = [];
      filteredData.forEach((item) => {
        tData.push({
          id: JSON.stringify(item),
          elements: columns.map((md, mdi) => ({
            id: mdi + filteredData.length,
            element: formatValueWithUnits(
              md.applyPrefix
                ? item[config?.dataTargetColumn][md.dataTargetKey]?.[
                md.dataValueKey
                ]
                : item[md.dataTargetKey]?.[md.dataValueKey],
              item[config?.currencyTargetKey]?.[config?.currencyValueKey],
              md,
              config?.units
            ),
          })),
        });
      });
      console.timeEnd("perf::table-start");
      return tData;
    }
    return null;
  }, [filteredData, columns]);

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  return (
    <TableWidgetContainer>
      <Table
        columns={columns?.map((col) => col.title) || []}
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
