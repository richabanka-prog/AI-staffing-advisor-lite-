import React from "react";
import Icon from "../Icon";
import { OptionsContainer, ImageContainer } from "../Th/styles";
import { TableHeaderTitle, TableHeaderTitleText, TableHeaderSubText } from "./styles";

const MultiDimensionTableHeader = ({
   table,
   parentColumnId,
   dimensions,
   align,
   mainLabel,
   subLabel,
}) => {
   const sorting = table.getState().sorting;

   const handleDimensionSort = (dimensionId) => (e) => {
      e?.stopPropagation?.();
      const columnId = `${parentColumnId}__${dimensionId}`;
      const column = table.getColumn(columnId);
      if (column) {
         column.toggleSorting();
      }
   };

   const getSortState = (dimensionId) => {
      const columnId = `${parentColumnId}__${dimensionId}`;
      const sortEntry = sorting.find((s) => s.id === columnId);
      return sortEntry ? (sortEntry.desc ? "desc" : "asc") : false;
   };

   return (
      <TableHeaderTitle align={align}>
         <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", justifyContent:align === "left" ? "flex-start" : "flex-end" }}>
               <OptionsContainer isActive={!!getSortState(dimensions[0]?.id)}>
                  <ImageContainer
                     sort={getSortState(dimensions[0]?.id)}
                     onClick={handleDimensionSort(dimensions[0]?.id)}
                  >
                     <Icon name="arrow-down" alt="sort" height={8} width={8} />
                  </ImageContainer>
               </OptionsContainer>
               <TableHeaderTitleText>{mainLabel}</TableHeaderTitleText>
            </div>
            {dimensions[1] && (
               <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", justifyContent:align === "left" ? "flex-start" : "flex-end" }}>
                  <OptionsContainer isActive={!!getSortState(dimensions[1]?.id)}>
                     <ImageContainer
                        sort={getSortState(dimensions[1]?.id)}
                        onClick={handleDimensionSort(dimensions[1]?.id)}
                     >
                        <Icon name="arrow-down" alt="sort" height={8} width={8} />
                     </ImageContainer>
                  </OptionsContainer>
                  <TableHeaderSubText>{subLabel}</TableHeaderSubText>
               </div>
            )}
         </div>
      </TableHeaderTitle>
   );
};

export default MultiDimensionTableHeader;
