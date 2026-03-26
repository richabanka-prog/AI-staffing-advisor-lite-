import React, { useState, useRef } from "react";

import {
  GlobalFiltersContainer,
  SearchContainer,
  SearchInput,
  FilterList,
  FilterItem,
  RadioList,
} from "./styles";

import Icon from "../../../components/common/Icon";
import Radio from "../../../components/common/RadioButton";
import useOnClickOutside from "../../../utils/useOnClickOutside";

const GlobalFilters = ({ filters, onClose, onSubmit }) => {
  const [selectedFilter, setSelectedFilter] = useState(null);
  const ref = useRef(null);

  const options = selectedFilter?.options || filters;

  useOnClickOutside(ref, () => {
    onClose();
  });

  return (
    <GlobalFiltersContainer ref={ref}>
      <SearchContainer>
        {selectedFilter ? (
          <>
            <Icon
              name="arrow-full-left"
              height={16}
              width={16}
              onClick={() => setSelectedFilter(null)}
              style={{ cursor: "pointer" }}
            />
            <span
              style={{
                cursor: "pointer",
                color: "#3D4759",
                fontSize: "14px",
                fontWeight: "600",
                marginLeft: "0.5rem",
              }}
              onClick={() => setSelectedFilter(null)}
            >
              {selectedFilter.title}
            </span>
          </>
        ) : (
          <>
            <Icon name="search" />
            <SearchInput placeholder="Search filters" />
          </>
        )}
      </SearchContainer>
      {selectedFilter?.title !== "Sourcer performance" && (
        <FilterList>
          {options.map((option) => (
            <FilterItem
              key={option.title}
              onClick={() => {
                setSelectedFilter(option);
                if (!!selectedFilter) {
                  onSubmit(selectedFilter);
                }
              }}
            >
              {option.title}
            </FilterItem>
          ))}
        </FilterList>
      )}
      {selectedFilter?.title === "Sourcer performance" && (
        <>
          <RadioList>
            {selectedFilter.radioOptions.map((option) => (
              <Radio key={option} label={option} id={option} />
            ))}
          </RadioList>
          <FilterList>
            {options.map((option) => (
              <FilterItem
                key={option.title}
                onClick={() => {
                  setSelectedFilter(option);
                  if (!!selectedFilter) {
                    onSubmit(selectedFilter);
                  }
                }}
              >
                {option.title}
              </FilterItem>
            ))}
          </FilterList>
        </>
      )}
    </GlobalFiltersContainer>
  );
};

export default GlobalFilters;
