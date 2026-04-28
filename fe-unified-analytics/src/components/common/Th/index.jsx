import React from "react";

import { ThContainer, OptionsContainer, ImageContainer, HeaderContainer } from "./styles";

import Icon from "../Icon";

const Th = ({
  header,
  align = "left",
  render,
  isPinned,
  onSort,
  isLastHeaderColumn,
  sortingEnabled = true,
  ...props
}) => {
  const headerContent = header.isPlaceholder
    ? null
    : render(header.column.columnDef.header, header.getContext());

  const hasMultiSortDimensions = header.column.columnDef.meta?.multiSortDimensions;
  const sortingIcon = sortingEnabled && !hasMultiSortDimensions && (
    <OptionsContainer
      className={isLastHeaderColumn && "lastColumnOption"}
      isActive={header.column.getIsSorted()}
    >
      <ImageContainer
        sort={header.column.getIsSorted()}
        onClick={header.column.getToggleSortingHandler()}
      >
        <Icon name="arrow-down" alt="sort" height={8} width={8} />
      </ImageContainer>
    </OptionsContainer>
  );

  return (
    <ThContainer isPinned={isPinned} align={align} {...props}>
      {align === "right" ? (
        <>
          {sortingIcon}
          {headerContent}
        </>
      ) : (
        <>
          {headerContent}
          {sortingIcon}
        </>
      )}
    </ThContainer>
  );
};

export default Th;
