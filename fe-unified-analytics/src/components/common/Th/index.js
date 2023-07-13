import React, { useState } from 'react';

import {
  ThContainer,
  OptionsContainer,
  ImageContainer
} from './styles'

import threeDots from '../../../assets/icons/three-dots.svg'
import sort from '../../../assets/icons/up-down.svg'

import OptionsList from '../OptionsList';

const OPTIONS = [
  { id: 1, title: "Freeze" },
  { id: 2, title: "Autosize column" }
]

const Th = ({
  header,
  render,
  onSort,
  onOptionSelect,
  ...props
}) => {
  const [isOptionsOpen, toggleOptions] = useState(false)

  return (
    <ThContainer {...props}>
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
        <ImageContainer>
          <img src={sort} alt="sort" />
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
            onSelect={() => toggleOptions(false)}
          />
        )
      }
    </ThContainer>
  );
}

export default Th;