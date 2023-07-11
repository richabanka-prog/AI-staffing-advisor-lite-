import React, { useState } from 'react';

import { ThContainer } from './styles'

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
}) => {
  const [isOptionsOpen, toggleOptions] = useState(false)

  return (
    <ThContainer>
      {
        header.isPlaceholder
          ? null
          : render(
            header.column.columnDef.header,
            header.getContext()
          )
      }
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <img src={threeDots} alt="options" style={{ cursor: "pointer" }} onClick={() => {
          toggleOptions(!isOptionsOpen)
        }}
        />
        <img src={sort} alt="sort" style={{ cursor: "pointer" }} />
      </div>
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