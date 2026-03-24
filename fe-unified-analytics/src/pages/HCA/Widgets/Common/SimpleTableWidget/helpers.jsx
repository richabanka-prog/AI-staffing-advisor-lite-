import React from "react";
import { ColumnHeader, Link, RightAlign, TextBold } from "./styles";
import { SIMPLE_TABLE_WIDGET_COLUMN_SIZE } from "../../../../../constants/AppConstants";
import Icon from "../../../../../components/common/Icon";
import TextWithTooltip from "../TextWithTooltip";
import { HCA_TABS } from "../../../constants";

export const getColumns = (data, setScrollToBottom, setSelectedTab) => {
  if (!data || !data?.columns) return [];

  return data.columns.map((col, index) => {
    return {
      header: <ColumnHeader>{col.key}</ColumnHeader>,
      accessorFn: (row) => row[index],
      id: `${JSON.stringify(col.key)}`,
      backgroundColor: "#F9FAFB",
      cell: (cell) => {
        const value = cell.getValue();

        switch (col.type) {
          case "textBold":
            return <TextBold>{value}</TextBold>;

          case "currencyWithTooltip":
            return <TextWithTooltip value={value} tooltipText={col.tooltipText} />;

          case "link":
            return (
              <Link
                onClick={() => {
                  setSelectedTab(HCA_TABS[3]);
                  setScrollToBottom(true);
                }}
              >
                <Icon name="globe" />
                {value}
              </Link>
            );

          case "textWithTooltip":
            return <TextWithTooltip value={value} />;

          case "progressBar":
            return (
              <div
                style={{
                  display: "flex",
                  alignItems: "start",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <span style={{ marginRight: "8px", fontWeight: "500" }}>{value}</span>
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    background: "#e0e0e0",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: value,
                      background: "#4350A5",
                      height: "100%",
                    }}
                  />
                </div>
              </div>
            );

          case "chip":
            let chipStyle = {
              display: "flex",
              padding: "2px 12px",
              alignItems: "center",
              gap: "2px",
              borderRadius: "100px",
              background: "#fff",
              color: "#fff",
              width: "max-content",
              fontSize: "12px",
              fontWeight: "500",
              lineHeight: "18px",
            };
            if (value === "On-Track")
              ((chipStyle.background = "#E8F5E9"), (chipStyle.color = "#388E3C"));
            else if (value === "Behind")
              ((chipStyle.background = "#FFF3E0"), (chipStyle.color = "#F57C00"));
            else if (value === "Critical")
              ((chipStyle.background = "#FFEBEE"), (chipStyle.color = "#D32F2F"));

            if (col.key === "Open")
              ((chipStyle.background = "#E4E8FF"), (chipStyle.color = "#3D5AFE"));
            else if (col.key === "In Progress")
              ((chipStyle.background = "#FFF3E0"), (chipStyle.color = "#F57C00"));
            else if (col.key === "Completed")
              ((chipStyle.background = "#E8F5E9"), (chipStyle.color = "#388E3C"));
            else if (col.key === "Overdue")
              ((chipStyle.background = "#FFEBEE"), (chipStyle.color = "#D32F2F"));

            return <div style={chipStyle}>{value}</div>;

          case "number":
            return <TextBold>{value}</TextBold>;

          default:
            return value;
        }
      },
      sortingFn: "alphanumeric",
      size: col.type === "number" ? "auto" : "auto",
    };
  });
};
