import React from "react";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";

const NUMBER_TYPES = ["number", "percentage", "currency"];

const RightAlign = ({ children }) => (
  <div style={{ textAlign: "right", flex: 1 }}>{children}</div>
);

const HighlightCell = ({ children, highlight }) => (
  <div style={{ 
    textAlign: "right", 
    flex: 1,
    color: highlight ? "#DC2626" : "inherit",
    fontWeight: highlight ? 500 : 400
  }}>
    {children}
  </div>
);

export const getColumns = (config, data) => {
  if (!data?.length) return [];

  const columnsConfig = config?.columns || [];

  return columnsConfig.map((col) => ({
    header: () => {
      if (NUMBER_TYPES.includes(col.type)) {
        return <RightAlign>{col.title}</RightAlign>;
      }
      return col.title;
    },
    accessorFn: (row) => row[col.key],
    id: JSON.stringify(col),
    backgroundColor: "#F9FAFB",
    size: col.size || 150,
    cell: (cell) => {
      const value = cell.getValue();
      const rowData = cell.row.original;
      
      if (value === null || value === undefined || value === "") {
        if (NUMBER_TYPES.includes(col.type)) {
          return <RightAlign>-</RightAlign>;
        }
        return "-";
      }

      // Check if this cell should be highlighted (low values)
      const shouldHighlight = col.highlight && 
        typeof value === "number" && 
        value < (col.highlightThreshold || 150);

      if (col.type === "percentage") {
        const displayValue = typeof value === "string" ? value : `${value}%`;
        return <RightAlign>{displayValue}</RightAlign>;
      }

      if (col.type === "number") {
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return <RightAlign>-</RightAlign>;
        
        if (shouldHighlight) {
          return (
            <HighlightCell highlight={true}>
              {formatNumberThousandSeparatedWithoutCurrency(numValue)}
            </HighlightCell>
          );
        }
        return <RightAlign>{formatNumberThousandSeparatedWithoutCurrency(numValue)}</RightAlign>;
      }

      return value || "-";
    },
    sortingFn: "alphanumeric",
  }));
};

export const getCountriesList = (data, countryKey) => {
  if (!data?.length || !countryKey) return [];
  
  const countries = [...new Set(data.map(item => item[countryKey]))].filter(Boolean);
  return countries.map(country => ({
    key: country,
    display: country
  }));
};

export const filterDataByCountry = (data, country, countryKey) => {
  if (!country || !countryKey) return data;
  return data.filter(item => item[countryKey] === country);
};
