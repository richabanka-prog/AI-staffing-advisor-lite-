import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  AutocompleteContainer,
  Header,
  Title,
  Body,
  Footer,
  Submit,
  Banner,
  ControlsRow,
  SearchWrap,
  OptionsList,
  OptionRow,
  EmptyState,
} from './styles'

import Icon from '../Icon'
import Dropdown from '../Dropdown';
import SearchBox from '../SearchBox';
import Loader from '../Loader';
import Tooltip from '../Tooltip';

import useOnClickOutside from '../../../utils/useOnClickOutside';
import useDebounce from '../../../utils/useDebounce.jsx';

import { PUBLISHER_FILTERS, STRING_SEPARATOR } from "../../../constants/AppConstants";

const AUTOCOMPLETE_FILTERS = ["is", "is not"];

const AutocompleteSearch = ({
  title,
  suggestions,
  filters,
  selected,
  className,
  suggestionsEnabled = true,
  isLoading,
  onClose,
  onSubmit,
  onTextChange,
  onSelect,
  ...props
}) => {
  const [expandedFilter, setExpandedFilter] = useState("")
  const [selections, setSelections] = useState([])
  const [searchText, setSearchText] = useState("")
  const wrapperRef = useRef(null);
  const debouncedSearchText = useDebounce(searchText, 600);

  const handleSubmit = () => {
    onSubmit({
      key: title,
      matcher: expandedFilter,
      value: selections.join(STRING_SEPARATOR),
    });
  };

  const handleToggleOption = (option) => {
    const doesExist = selections.find(item => item.toLocaleLowerCase() === option.toLocaleLowerCase())
    if (!doesExist) {
      setSelections(s => [...s, option])
      onSelect()
      return
    }
    setSelections(s => s.filter(item => item.toLocaleLowerCase() !== option.toLocaleLowerCase()))
  }

  const normalizedSuggestions = useMemo(() => {
    if (!Array.isArray(suggestions)) return []
    return suggestions.map((item) => String(item))
  }, [suggestions])

  const displayedOptions = useMemo(() => {
    if (normalizedSuggestions.length) return normalizedSuggestions
    // if (selections.length) return selections
    return []
  }, [normalizedSuggestions, selections])

  useEffect(() => {
    if (!!selected) {
      setExpandedFilter(selected.matcher);
      setSelections(selected.value.split(STRING_SEPARATOR));
    } else if (!!filters?.length) {
      setExpandedFilter(filters[0].title);
    }
  }, [filters, selected]);

  useEffect(() => {
    if (AUTOCOMPLETE_FILTERS.includes(expandedFilter)) {
      onTextChange(debouncedSearchText)
    }
  }, [debouncedSearchText, expandedFilter, onTextChange])

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <AutocompleteContainer className={className} ref={wrapperRef} {...props}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" className="Close_Icon" onClick={onClose} height="10" width="10"/>
      </Header>
      <Body isPublisher={PUBLISHER_FILTERS.includes(title)}>
        <ControlsRow>
          <Dropdown
            options={filters?.map((item) => ({ id: item.title, value: item.title })) || []}
            selected={{ id: expandedFilter, value: expandedFilter }}
            placeholder="is"
            onChange={(option) => {
              setExpandedFilter(option.value)
              setSearchText("")
              if (selected?.matcher !== option.value) {
                setSelections([])
              } else {
                setSelections(selected.value.split(STRING_SEPARATOR))
              }
            }}
            dropdownButtonStyle={{ minWidth: "5.5rem", padding: "0.5rem 0.75rem" }}
            customOptionsContainerStyle={{ minWidth: "8rem" }}
          />
          <SearchWrap>
            <SearchBox
              placeholder="Search"
              value={searchText}
              onChange={setSearchText}
              autoFocus={false}
            />
          </SearchWrap>
        </ControlsRow>
        <OptionsList>
          {isLoading && (
            <EmptyState>
              <Loader size="small" />
            </EmptyState>
          )}
          {!isLoading && !displayedOptions.length && (
            <EmptyState>
              {searchText?.trim() ? "No results found" : "Type to search or select from list"}
            </EmptyState>
          )}
          {!isLoading && displayedOptions.map((option) => {
            const isSelected = selections.some((item) => item.toLocaleLowerCase() === option.toLocaleLowerCase())
            return (
              <OptionRow
                key={option}
                selected={isSelected}
                onClick={() => handleToggleOption(option)}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => handleToggleOption(option)}
                />
                <span>{option}</span>
              </OptionRow>
            )
          })}
        </OptionsList>
      </Body>
      {PUBLISHER_FILTERS.includes(title) && (
        <Banner>
          <strong>Note</strong> : Sponsored job count will not be impacted with this filter
        </Banner>
      )}
      <Footer onClick={!!selections.length ? handleSubmit : null} disabled={!selections.length}>
        <Tooltip text={!selections.length ? "Select atleast 1 option" : ""}>
          <Submit>DONE</Submit>
        </Tooltip>
      </Footer>
    </AutocompleteContainer>
  );
};

export default AutocompleteSearch;
