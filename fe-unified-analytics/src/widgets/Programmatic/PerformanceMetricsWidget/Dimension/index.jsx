import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";

import { DimensionContainer, Campaign } from "./styles";

import OptionsList from "../../../../components/common/OptionsList";

import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import useOnClickOutside from "../../../../utils/useOnClickOutside";

const OPTIONS = [
  { id: 1, title: "View jobs", icon: "link" },
  { id: 2, title: "View job group insights", icon: "link" },
];

const Dimension = ({ data, filters, onFilterChange }) => {
  const [isDropdownOpen, toggleDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const optionsRef = useRef(null);
  const campaignRef = useRef(null);

  const handleSelect = (option) => {
    onFilterChange({
      [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: data.entityId,
      type: option.title,
    });
    toggleDropdown(false);
  };

  const openDropdown = () => {
    if (!campaignRef.current) return;
    const rect = campaignRef.current.getBoundingClientRect();
    const openUp = rect.bottom + 100 > window.innerHeight;
    setDropdownPosition({
      top: openUp ? Math.max(8, rect.top - 100 - 8) : rect.bottom + 8,
      left: rect.left,
    });
    toggleDropdown(true);
  };

  const onDimensionClick = () => {
    if (!!filters?.level?.toLocaleLowerCase().includes("jobgroup")) {
      if (isDropdownOpen) toggleDropdown(false);
      else openDropdown();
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
      <Campaign ref={campaignRef} active={isActive} onClick={onDimensionClick}>
        {data.name}
      </Campaign>
      {isDropdownOpen &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              zIndex: 10000,
            }}
          >
            <OptionsList options={OPTIONS} ref={optionsRef} onSelect={handleSelect} />
          </div>,
          document.body
        )}
    </DimensionContainer>
  );
};

export default Dimension;
