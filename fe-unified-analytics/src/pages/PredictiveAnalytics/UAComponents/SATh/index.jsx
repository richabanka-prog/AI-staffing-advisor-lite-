import React, { useRef, useState } from "react";

import { ThContainer, OptionsContainer, ImageContainer, HeaderContainer } from "./styles";

import OptionsList from "../../../../components/common/OptionsList";
import Icon from "../../../../components/common/Icon";
import InfoPopup from "../../../../components/common/InfoPopup";

import useOnClickOutside from "../../../../utils/useOnClickOutside";

const OPTIONS = [
  { id: 1, title: "Freeze" },
  { id: 2, title: "Autosize column" },
];

const SATh = ({
  header,
  infoText,
  render,
  isPinned,
  onSort,
  onOptionSelect,
  isLastHeaderColumn,
  optionsEnabled = true,
  sortingEnabled = true,
  ...props
}) => {
  const [isOptionsOpen, toggleOptions] = useState(false);
  const optionsRef = useRef(null);

  const handleOptionSelect = (opt) => {
    onOptionSelect(opt);
    toggleOptions(false);
  };

  useOnClickOutside(optionsRef, () => {
    toggleOptions(false);
  });

  return (
    <ThContainer isPinned={isPinned} {...props}>
      {header.isPlaceholder ? null : (
        <HeaderContainer>
          {render(header.column.columnDef.header, header.getContext())}
          {!!infoText && <InfoPopup text={infoText} />}
        </HeaderContainer>
      )}
      {(optionsEnabled || sortingEnabled) && (
        <OptionsContainer
          className={isLastHeaderColumn && "lastColumnOption"}
          isSortActive={!!header.column.getIsSorted()}
        >
          {optionsEnabled && (
            <ImageContainer
              active={isOptionsOpen}
              onClick={() => {
                toggleOptions(!isOptionsOpen);
              }}
            >
              <Icon name="three-dots" />
            </ImageContainer>
          )}
          {sortingEnabled && header.column.getCanSort() && (
            <ImageContainer
              sort={header.column.getIsSorted()}
              onClick={header.column.getToggleSortingHandler()}
            >
              <Icon name="arrow-down-solid" alt="sort" height="6" width="10" />
            </ImageContainer>
          )}
        </OptionsContainer>
      )}
      {optionsEnabled && (
        <div
          {...{
            onMouseDown: header.getResizeHandler(),
            onTouchStart: header.getResizeHandler(),
            className: `resizer ${header.column.getIsResizing() ? "isResizing" : ""}`,
          }}
        />
      )}
      {isOptionsOpen && (
        <OptionsList
          ref={optionsRef}
          className={`OptionsPosition ${isLastHeaderColumn && "lastHeaderColumn"}`}
          options={OPTIONS.map((item) =>
            item.title === "Freeze" && isPinned ? { ...item, title: "Unfreeze" } : item
          )}
          onSelect={handleOptionSelect}
        />
      )}
    </ThContainer>
  );
};

export default SATh;
