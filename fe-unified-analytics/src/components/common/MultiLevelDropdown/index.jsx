import React, { useMemo, useRef, useState } from "react";

import {
  DisableAllText,
  DisableAllTextContainer,
  EmptyContainer,
  Line,
  MultiLevelDropdownContainer,
  Option,
  OptionContainer,
  OptionHoverContainer,
  OptionsContainer,
  Sections,
  SectionsContainer,
  Title,
  TitleContainer,
} from "./styles";

import EmptyText from "../EmptyText";
import SearchBox from "../SearchBox";

import useOnClickOutside from "../../../utils/useOnClickOutside";

const MultiLevelDropdown = ({
  placeholder,
  emptyPlaceholder,
  sections = [],
  selectedSection,
  selected,
  className,
  onSelect,
  onClose,
  searchBoxContainerStyle = {},
  multiLevelDropdownContainerStyle = {},
  sectionsContainerStyle = {},
  disableAll = false,
  disableAllHeadingText = "",
  disableAllHoverText = "",
  searchBoxAutoFocus = false,
  fetchSuggestionsFromParent = false,
  onSearch,
}) => {
  const [searchText, setSearchText] = useState("");
  const [isOptionHover, toggleOptionHoverId] = useState(null);
  const wrapperRef = useRef(null);
  const [position, setPosition] = useState("bottom");

  const filteredSections = useMemo(() => {
    if (!searchText || !!fetchSuggestionsFromParent) return sections;
    const filtered = sections
      ?.filter(
        (section) =>
          section?.title?.toLocaleLowerCase()?.includes(searchText.toLocaleLowerCase()) ||
          section?.options?.some((option) =>
            option?.display?.toLocaleLowerCase()?.includes(searchText.toLocaleLowerCase())
          )
      )
      ?.map((section) => ({
        ...section,
        options: section?.options?.filter((option) =>
          option?.display?.toLocaleLowerCase()?.includes(searchText.toLocaleLowerCase())
        ),
      }));
    return filtered;
  }, [sections, searchText, fetchSuggestionsFromParent]);

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <MultiLevelDropdownContainer
      className={className}
      ref={wrapperRef}
      style={multiLevelDropdownContainerStyle}
    >
      <SearchBox
        placeholder={placeholder}
        clearIcon={false}
        onChange={(text) => {
          setSearchText(text);
          if (!!fetchSuggestionsFromParent && !!onSearch) {
            onSearch(text);
          }
        }}
        searchBoxContainerStyle={searchBoxContainerStyle}
        autoFocus={searchBoxAutoFocus}
      />
      {disableAll && filteredSections?.length > 0 && (
        <DisableAllTextContainer>
          <DisableAllText>{disableAllHeadingText}</DisableAllText>
        </DisableAllTextContainer>
      )}
      <Sections>
        {!!filteredSections?.length &&
          filteredSections.map((section) => (
            <SectionsContainer key={section?.id || section?.title} style={sectionsContainerStyle}>
              <TitleContainer>
                <Title>{section?.title || ""}</Title>
                <Line />
              </TitleContainer>
              {!!section?.options?.length && (
                <OptionsContainer>
                  {section.options?.map((option, index) => (
                    <OptionContainer key={option.id}>
                      <Option
                        active={
                          option.id === selected?.id && selectedSection?.name === section?.title
                        }
                        onClick={() => !option.disabled && !disableAll && onSelect(option)}
                        disabled={option.disabled || disableAll || false}
                        onMouseEnter={(e) => {
                          toggleOptionHoverId(option.id);
                          const childRect = e.currentTarget.getBoundingClientRect();
                          const parentRect = wrapperRef.current.getBoundingClientRect();

                          const spaceBelow = parentRect.bottom - childRect.bottom;
                          if (spaceBelow < childRect.height) {
                            setPosition("top");
                          } else {
                            setPosition("bottom");
                          }
                        }}
                        onMouseLeave={() => toggleOptionHoverId(null)}
                      >
                        {option.display}
                      </Option>
                      {(option.disabled || disableAll) && isOptionHover === option.id && (
                        <OptionHoverContainer position={position}>
                          {disableAll ? disableAllHoverText : option.disabledText}
                        </OptionHoverContainer>
                      )}
                    </OptionContainer>
                  ))}
                </OptionsContainer>
              )}
            </SectionsContainer>
          ))}
      </Sections>
      {!filteredSections?.length && (
        <EmptyContainer>
          <EmptyText text={emptyPlaceholder} />
        </EmptyContainer>
      )}
    </MultiLevelDropdownContainer>
  );
};

export default MultiLevelDropdown;
