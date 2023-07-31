import React, { useEffect, useRef, useState } from 'react';

import {
  AutocompleteContainer,
  Header,
  Title,
  Body,
  Footer,
  Submit,
  FilterName
} from './styles'

import Icon from '../Icon'
import MultiselectArea from '../MultiselectArea';

import useOnClickOutside from '../../../utils/useOnClickOutside';
import Tooltip from '../Tooltip';

const AUTOMCOMPLETE_FILTERS = ["is"]

const AutocompleteSearch = ({
  title,
  suggestions,
  filters,
  selected,
  className,
  isLoading,
  onClose,
  onSubmit,
  onTextChange,
  ...props
}) => {
  const [expandedFilter, setExpandedFilter] = useState("")
  const [selections, setSelections] = useState([])
  const wrapperRef = useRef(null);

  const handleSubmit = () => {
    onSubmit({
      key: title,
      matcher: expandedFilter,
      value: selections.join(",")
    })
  }

  const handleSelect = (option) => {
    if (!selections.includes(option.toLocaleLowerCase())) {
      setSelections(s => [...s, option.toLocaleLowerCase()])
    }
  }

  useEffect(() => {
    if (!!selected) {
      setExpandedFilter(selected.matcher)
      setSelections(selected.value.split(","))
    } else if (!!filters?.length) {
      setExpandedFilter(filters[0].title)
    }
  }, [filters, selected]);

  useOnClickOutside(wrapperRef, () => {
    onClose()
  });

  return (
    <AutocompleteContainer className={className} ref={wrapperRef} {...props}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" className="Close_Icon" onClick={onClose} />
      </Header>
      <Body>
        {
          !!filters?.length && filters.map(item => (
            <div key={JSON.stringify(item)} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <FilterName
                selected={expandedFilter === item.title}
                onClick={() => {
                  setExpandedFilter(item.title)
                  if (selected?.matcher !== item.title) {
                    setSelections([])
                  } else {
                    setSelections(selected.value.split(","))
                  }
                }}>
                {item.title}
              </FilterName>
              {
                expandedFilter === item.title && (
                  <MultiselectArea
                    suggestions={suggestions}
                    type={AUTOMCOMPLETE_FILTERS.includes(item.title) ? "autocomplete" : "input"}
                    selections={selections}
                    isLoading={isLoading}
                    onSelect={handleSelect}
                    onRemove={(opt) => setSelections(s => s.filter(item => item !== opt))}
                    onTextChange={onTextChange}
                  />
                )
              }
            </div>
          ))
        }
      </Body>
      <Footer onClick={!!selections.length ? handleSubmit : null} disabled={!selections.length}>
        <Tooltip text={!selections.length ? "Select atleast 1 option" : ""}>
          <Submit>DONE</Submit>
        </Tooltip>
      </Footer>
    </AutocompleteContainer>
  );
}

export default AutocompleteSearch;