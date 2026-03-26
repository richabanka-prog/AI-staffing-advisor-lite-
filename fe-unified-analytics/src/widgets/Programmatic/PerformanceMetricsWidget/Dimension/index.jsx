import React, { useRef, useState } from "react";

import { DimensionContainer, Campaign } from "./styles";

import Bullet from "../../../../components/common/Bullet";
import OptionsList from "../../../../components/common/OptionsList";

import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import useOnClickOutside from "../../../../utils/useOnClickOutside";

const OPTIONS = [
  { id: 1, title: "View jobs", icon: "link" },
  { id: 2, title: "View job group insights", icon: "link" },
];

const Dimension = ({ data, filters, index, onFilterChange }) => {
  const [isDropdownOpen, toggleDropdown] = useState(false);
  const optionsRef = useRef(null);

  const handleSelect = (option) => {
    onFilterChange({
      [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: data.entityId,
      type: option.title,
    });
    toggleDropdown(false);
  };

  const onDimensionClick = () => {
    if (!!filters?.level?.toLocaleLowerCase().includes("jobgroup")) {
      toggleDropdown(!isDropdownOpen);
      return;
    }
    if (onFilterChange) {
      if (!!filters?.level?.toLocaleLowerCase().includes("client")) {
        onFilterChange({
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: data.entityId,
        });
      }
      if (!!filters?.level?.toLocaleLowerCase().includes("campaign")) {
        onFilterChange({
          [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: data.entityId,
        });
      }
    }
  };

  const isActive = (() => {
    if (
      filters?.level?.toLocaleLowerCase().includes("client") &&
      data.entityId === filters?.clientId
    )
      return false;
    if (
      filters?.level?.toLocaleLowerCase().includes("campaign") &&
      data.entityId === filters?.campaignId
    )
      return false;
    if (
      filters?.level?.toLocaleLowerCase().includes("jobgroup") &&
      data.entityId === filters?.jobgroupId
    )
      return false;
    return true;
  })();

  useOnClickOutside(optionsRef, () => {
    toggleDropdown(false);
  });

  if (!filters || !data) return null;

  return (
    <DimensionContainer>
      <Campaign active={isActive} onClick={onDimensionClick}>
        <Bullet type={data.status === "A" ? "success" : "info"} />
        {data.name}
      </Campaign>
      {isDropdownOpen && (
        <OptionsList
          options={OPTIONS}
          ref={optionsRef}
          className={`Options__position ${index >= 7 ? " Options__position_end" : ""}`}
          onSelect={handleSelect}
        />
      )}
    </DimensionContainer>
  );
};

export default Dimension;
