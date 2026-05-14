import React from "react";
import {
  calculateColumnSize,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../utils/helpers";
import { RightAlign } from "./styles";
import {
  SIMPLE_TABLE_WIDGET_COLUMN_SIZE,
  TOTAL_CELL_TOOLTIP_TEXT,
} from "../../../constants/AppConstants";
import TableTooltip from "../../../components/common/TableTooltip";
import Icon from "../../../components/common/Icon";

const NUMBER_TYPES = ["number", "percentage", "currency", "ratio"];
const RIGHT_ALIGN_TYPES = [...NUMBER_TYPES, "time"];

const getColumnAlign = (col) => {
  if (col.align && ["left", "right", "center"].includes(col.align)) return col.align;
  if (RIGHT_ALIGN_TYPES.includes(col?.type) || col.alignRight) return "right";
  return "left";
};

export const getOptionsFromFilters = ({ filters, filter }) => {
  const optionsString = filters?.[filter?.optionsKey] || "";
  if (!optionsString) return [];
  const parsed =
    typeof optionsString === "string"
      ? JSON.parse(optionsString)
      : !!optionsString?.length
        ? optionsString
        : [];
  if (!parsed || !parsed?.length) return [filter?.defaultOption];
  const options = [
    ...(filter?.defaultOption ? [filter?.defaultOption] : []),
    ...parsed.map((item) => ({
      [filter?.optionIdKey || "key"]: typeof item === "string" ? item : item?.key,
      [filter?.optionValueKey || "display"]: typeof item === "string" ? item : item?.value,
    })),
  ];
  return options;
};

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`;
};

export const getColumns = ({ data, config, filter }) => {
  if (!config || !config?.columns) return [];
  if (!!config?.filters?.length && !filter) return [];
  const currency = getCurrencyKey(data);
  return config.columns.map((col) => {
    const align = getColumnAlign(col);
    return {
      header: () => {
        if (col.title.includes("$$")) {
          return (
            filter?.entity?.value ||
            config?.filters?.find((f) => f?.name === "entity")?.defaultOption?.value
          );
        }
        if (NUMBER_TYPES.includes(col.type) || col.alignRight) {
          return <RightAlign>{col.title}</RightAlign>;
        }
        return col.title;
      },
      accessorFn: (row) => {
        if (col.key.includes("$$")) {
          return row[filter?.entity?.value];
        }
        return row[col.key];
      },
      id: `${JSON.stringify(col)}`,
      backgroundColor: "#F7FAFC",
      align,
      cell: (cell) => {
        const rightAlign = col.alignRight || NUMBER_TYPES.includes(col?.type);
        if (!cell.getValue() && cell.getValue() !== 0) {
          if (NUMBER_TYPES.includes(col?.type) || col.alignRight) {
            return <RightAlign>-</RightAlign>;
          }
          return "-";
        }
        if (col.type === "time") {
          const parsedValue = parseSeconds(cell.getValue(), col);
          return rightAlign ? <RightAlign>{parsedValue}</RightAlign> : parsedValue;
        }
        if (col.type === "ratio") {
          const ratioValue = Number(cell.getValue());
          const percantageValue = Number.isFinite(ratioValue)
            ? `${formatNumberThousandSeparatedWithoutCurrency(ratioValue * 100, "standard", 0, 2)}%`
            : "-";
          return rightAlign ? <RightAlign>{percantageValue}</RightAlign> : percantageValue;
        }
        if (!NUMBER_TYPES.includes(col?.type)) {
          return col.alignRight ? <RightAlign>{cell.getValue()}</RightAlign> : cell.getValue();
        }
        let formatted = `${formatNumberThousandSeparatedWithoutCurrency(cell.getValue())}`;
        if (col.type === "currency") {
          formatted = formatNumberThousandSeparated(
            cell.getValue(),
            currency,
            "standard",
            2,
            2,
            "-"
          );
        }
        if (col.type === "percentage") {
          formatted += "%";
        }
        return <RightAlign>{formatted}</RightAlign>;
      },
      totalCell: ({ value }) => {
        const isTotalLabelMetric = !!col?.isTotalLabelMetric;
        const rightAlign = col.alignRight || NUMBER_TYPES.includes(col?.type);
        if (isTotalLabelMetric) {
          if (rightAlign) {
            return (
              <RightAlign
                style={{
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                Total
                <TableTooltip
                  text={TOTAL_CELL_TOOLTIP_TEXT}
                  tooltipStyle={{
                    backgroundColor: "#fff",
                    color: "#718096",
                    fontSize: "12px",
                    fontWeight: "400",
                    arrowColor: "#fff",
                  }}
                >
                  <Icon name="info" />
                </TableTooltip>
              </RightAlign>
            );
          }
          return (
            <div
              style={{
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              Total
              <TableTooltip
                text={TOTAL_CELL_TOOLTIP_TEXT}
                tooltipStyle={{
                  backgroundColor: "#fff",
                  color: "#718096",
                  fontSize: "12px",
                  fontWeight: "400",
                  arrowColor: "#fff",
                }}
              >
                <Icon name="info" />
              </TableTooltip>
            </div>
          );
        }

        if (!value && value !== 0) {
          if (rightAlign) {
            return <RightAlign style={{ fontWeight: 600 }}>-</RightAlign>;
          }
          return <div style={{ fontWeight: 600 }}>-</div>;
        }

        if (col.type === "time") {
          const parsedValue = parseSeconds(value, col);
          return rightAlign ? (
            <RightAlign style={{ fontWeight: 600 }}>{parsedValue}</RightAlign>
          ) : (
            <div style={{ fontWeight: 600 }}>{parsedValue}</div>
          );
        }

        if (!NUMBER_TYPES.includes(col?.type)) {
          return rightAlign ? (
            <RightAlign style={{ fontWeight: 600 }}>{value}</RightAlign>
          ) : (
            <div style={{ fontWeight: 600 }}>{value}</div>
          );
        }

        if (col.type === "ratio") {
          const ratioValue = Number(value);
          const formattedString = Number.isFinite(ratioValue)
            ? `${formatNumberThousandSeparatedWithoutCurrency(ratioValue * 100, "standard", 0, 2)}%`
            : "-";
          return rightAlign ? (
            <RightAlign style={{ fontWeight: 600 }}>{formattedString}</RightAlign>
          ) : (
            <div style={{ fontWeight: 600 }}>{formattedString}</div>
          );
        }

        let formatted = `${formatNumberThousandSeparatedWithoutCurrency(value)}`;
        if (col.type === "currency") {
          formatted = formatNumberThousandSeparated(value, currency, "standard", 2, 2, "-");
        }
        if (col.type === "percentage") {
          formatted += "%";
        }
        return <RightAlign style={{ fontWeight: 600 }}>{formatted}</RightAlign>;
      },
      sortingFn: col.sortingFn || "alphanumeric",
      size: !!col?.size
        ? col.size
        : col.type === "number"
          ? SIMPLE_TABLE_WIDGET_COLUMN_SIZE.NUMBER
          : calculateColumnSize(col.title),
      minSize: !!col?.size ? col.size : calculateColumnSize(col.title),
      infoText: col?.infoText || "",
    };
  });
};
