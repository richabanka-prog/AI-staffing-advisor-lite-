import React, { useMemo, useState } from 'react';

import {
  ThContainer,
  OptionsContainer,
  ImageContainer
} from './styles'

import threeDots from '../../../assets/icons/three-dots.svg'
import sort from '../../../assets/icons/up-down.svg'
import sorting from '../../../assets/icons/sorting.svg'

import OptionsList from '../OptionsList';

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
  ...props
}) => {
  const [isOptionsOpen, toggleOptions] = useState(false)

  const getSortSrc = (state) => {
    switch (state) {
      case "asc":
        return sorting
      case "desc":
        return sorting
      default:
        return sort
    }
  }

  const handleOptionSelect = (opt) => {
    onOptionSelect(opt)
    toggleOptions(false)
  }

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
      <OptionsContainer>
        <ImageContainer active={isOptionsOpen} onClick={() => {
          toggleOptions(!isOptionsOpen)
        }}>
          <img src={threeDots} alt="options" />
        </ImageContainer>
        <ImageContainer sort={header.column.getIsSorted()} onClick={header.column.getToggleSortingHandler()}>
          <img src={getSortSrc(header.column.getIsSorted())} alt="sort" />
        </ImageContainer>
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
            className="OptionsPosition"
            options={OPTIONS}
            onSelect={handleOptionSelect}
          />
        )
      }
    </ThContainer>
  );
}

export default Th;