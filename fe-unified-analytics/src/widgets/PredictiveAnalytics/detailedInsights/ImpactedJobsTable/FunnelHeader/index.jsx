import React, { useState, useRef, useEffect } from "react";
import { HeaderContainer, HeaderTitle, HeaderTitleRow, Dropdown, DropdownItem } from "./styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const FUNNEL_OPTIONS = [
  { label: "Show original events", value: false },
  { label: "Show missed events", value: true },
];

const FunnelHeader = ({ onToggleBackfill, showBackfill, header }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onToggleBackfill(option.value);
    setIsOpen(false);
  };

  return (
    <HeaderContainer ref={dropdownRef}>
      <HeaderTitleRow onClick={() => setIsOpen(!isOpen)}>
        <HeaderTitle>{header}</HeaderTitle>
        <KeyboardArrowDownIcon
          sx={{
            fontSize: 16,
            color: "#374151",
            transform: isOpen ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s",
          }}
        />
      </HeaderTitleRow>
      {isOpen && (
        <Dropdown>
          {FUNNEL_OPTIONS.map((option) => (
            <DropdownItem
              key={option.label}
              $isSelected={showBackfill === option.value}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </DropdownItem>
          ))}
        </Dropdown>
      )}
    </HeaderContainer>
  );
};

export default FunnelHeader;
