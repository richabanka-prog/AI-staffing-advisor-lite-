import React from 'react';
import { ColumnTitleContainer, RightAlign } from "./styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import Tooltip from '../../../components/common/Tooltip';
import Icon from '../../../components/common/Icon';

const toSentenceCase = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const getColumns = (config, data) => {
  if (!config?.columns?.length || !data?.length) return [];

  return config.columns.map((col) => ({
    id: JSON.stringify(col),
    header: () =>
      col.type === "number" ? (
        <RightAlign>
          <ColumnTitleContainer>
          {toSentenceCase(col.title)}
          {!!col.infoText && (
            <Tooltip
              text={col.infoText}
              position="bottom"
              tooltipStyle={config?.tooltipStyle}
            >
              <Icon name="info" height={14} width={14} />
            </Tooltip>
          )}
          </ColumnTitleContainer>
        </RightAlign>
      ) : (
        <ColumnTitleContainer>
          {toSentenceCase(col.title)}
          {!!col.infoText && (
            <Tooltip
              text={col.infoText}
              position="bottom"
              tooltipStyle={config?.tooltipStyle}
            >
              <Icon name="info" height={14} width={14} />
            </Tooltip>
          )}
        </ColumnTitleContainer>
      ),
    accessorFn: (row) => row[col.key],
    size: col.size || 150,
    backgroundColor: "#F9FAFB",
    sortingFn: "alphanumeric",
    cell: (cell) => {
      const value = cell.getValue();

      if (value === null || value === undefined) {
        return col.type === "number" ? <RightAlign>-</RightAlign> : "-";
      }

      if (col.type === "number") {
        return (
          <RightAlign>
            {formatNumberThousandSeparatedWithoutCurrency(value)}
          </RightAlign>
        );
      }

      return value;
    },
  }));
};
