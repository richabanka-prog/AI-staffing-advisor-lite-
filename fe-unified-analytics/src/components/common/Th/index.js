import React, { useMemo, useRef, useState } from 'react';

import {
  ThContainer,
  OptionsContainer,
  ImageContainer
} from './styles'

// import threeDots from '../../../assets/icons/three-dots.svg'
// import sort from '../../../assets/icons/up-down.svg'
// import sorting from '../../../assets/icons/sorting.svg'

import OptionsList from '../OptionsList';
import Icon from "../Icon"

import useOnClickOutside from '../../../utils/useOnClickOutside';

const OPTIONS = [
  { id: 1, title: "Freeze" },
  { id: 2, title: "Autosize column" }
]

const Th = ({
  header,
  render,
  isPinned,
  onSort,
  onOptionSelect,
  isLastHeaderColumn,
  ...props
}) => {
  const [isOptionsOpen, toggleOptions] = useState(false)
  const optionsRef = useRef(null)

  // const getSortSrc = (state) => {
  //   switch (state) {
  //     case "asc":
  //       return sorting
  //     case "desc":
  //       return sorting
  //     default:
  //       return sort
  //   }
  // }

  const handleOptionSelect = (opt) => {
    onOptionSelect(opt)
    toggleOptions(false)
  }

  useOnClickOutside(optionsRef, () => {
    toggleOptions(false)
  });

  return (
    <ThContainer isPinned={isPinned} {...props}>
      {
        header.isPlaceholder
          ? null
          : render(
            header.column.columnDef.header,
            header.getContext()
          )
      }
      <OptionsContainer className={isLastHeaderColumn && 'lastColumnOption'}>
        <ImageContainer active={isOptionsOpen} onClick={() => {
          toggleOptions(!isOptionsOpen)
        }}>
          {/* <img src={threeDots} alt="options" /> */}
          <Icon name="three-dots" />
        </ImageContainer>
        {/* <ImageContainer sort={header.column.getIsSorted()} onClick={header.column.getToggleSortingHandler()}>
          <img src={getSortSrc(header.column.getIsSorted())} alt="sort" />
        </ImageContainer> */}
      </OptionsContainer>
      <div
        {...{
          onMouseDown: header.getResizeHandler(),
          onTouchStart: header.getResizeHandler(),
          className: `resizer ${header.column.getIsResizing() ? "isResizing" : ""}`,
        }}
      />
      {
        isOptionsOpen && (
          <OptionsList
            ref={optionsRef}
            className={`OptionsPosition ${isLastHeaderColumn && 'lastHeaderColumn'}`}
            options={OPTIONS.map(item => (item.title === "Freeze" && isPinned) ? ({ ...item, title: "Unfreeze" }) : item)}
            onSelect={handleOptionSelect}
          />
        )
      }
    </ThContainer>
  );
}

export default Th;