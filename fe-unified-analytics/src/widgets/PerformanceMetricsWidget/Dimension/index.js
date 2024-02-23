import React, { useRef, useState } from 'react';

import { DimensionContainer, Campaign } from "./styles"

import Bullet from "../../../components/common/Bullet";
import OptionsList from '../../../components/common/OptionsList';

import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import useOnClickOutside from '../../../utils/useOnClickOutside';

const OPTIONS = [
  { id: 1, title: "View jobs", icon: "link" },
  { id: 2, title: "View job group insights", icon: "link" }
]

const Dimension = ({
  data,
  filter,
  index,
  onFilterChange
}) => {
  const [isDropdownOpen, toggleDropdown] = useState(false)
  const optionsRef = useRef(null)

  const handleSelect = (option) => {
    onFilterChange({
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: data.entityId,
      type: option.title
    });
    toggleDropdown(false)
  }

  useOnClickOutside(optionsRef, () => {
    toggleDropdown(false)
  });

  if (!filter || !data) return null

  return (
    <DimensionContainer>
      <Campaign
        active={
          !!filter
            .toLocaleLowerCase()
            .includes("campaign") ||
          !!filter
            .toLocaleLowerCase()
            .includes("jobgroup")
        }
        onClick={() => {
          if (
            onFilterChange &&
            !!filter
              .toLocaleLowerCase()
              .includes("campaign")
          ) {
            onFilterChange({
              [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: data.entityId,
            });
            return;
          }
          if (
            onFilterChange &&
            !!filter
              .toLocaleLowerCase()
              .includes("jobgroup")
          ) {
            toggleDropdown(!isDropdownOpen)
          }
        }}
      >
        <Bullet type={data.status === "A" ? "success" : "info"} />
        {data.name}
      </Campaign>
      {
        isDropdownOpen && (
          <OptionsList
            options={OPTIONS}
            ref={optionsRef}
            className={`Options__position ${index >= 7 ? " Options__position_end" : ""}`}
            onSelect={handleSelect}
          />
        )
      }
    </DimensionContainer>
  );
}

export default Dimension;